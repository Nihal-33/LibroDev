import { createClient as createSupabaseClient } from '@supabase/supabase-js';
import {
  CoursePaymentRecord,
  UPI_MERCHANT_VPA,
  getCoursePriceInr,
  parsePaymentsFromGoalString,
  serializePaymentToken,
  stripPaymentMetaFromGoal,
} from './course-payments';
import { findMatchingBankEmailInGmail, getGmailVerifierConfig } from './gmail-imap-verifier';
import { getNtfyConfig } from './ntfy-notifier';
import { createPaymentApprovalSig } from './server-admin-auth';

export interface ObservedBankCredit {
  utrNumber: string;
  amountInr: number;
  sender: string;
  source: 'gmail_imap' | 'sms_webhook';
  observedAt: string;
  rawSnippet: string;
  claimedByUserId?: string;
}

// In-memory store for recent webhook/IMAP observations and instant ntfy rejections
const memoryCredits = new Map<string, ObservedBankCredit>();
const memoryDeclines = new Map<string, CoursePaymentRecord>();

export function recordMemoryDecline(record: CoursePaymentRecord): void {
  memoryDeclines.set(`${record.userId}:${record.courseSlug}:${record.utrNumber}`, record);
}

export function getMemoryDecline(
  userId: string,
  courseSlug: string,
  utrNumber: string
): CoursePaymentRecord | null {
  return memoryDeclines.get(`${userId}:${courseSlug}:${utrNumber.trim()}`) || null;
}

export async function getRemoteRejectedRecord(
  userId: string,
  courseSlug: string,
  utrNumber: string
): Promise<CoursePaymentRecord | null> {
  const mem = getMemoryDecline(userId, courseSlug, utrNumber);
  if (mem) return mem;

  const adminClient = getAdminSupabaseClient();
  if (!adminClient) return null;
  try {
    const { data: prof } = await adminClient
      .from('profiles')
      .select('learning_goal')
      .eq('user_id', userId)
      .maybeSingle();
    const parsed = parsePaymentsFromGoalString(prof?.learning_goal, {
      userId,
      userEmail: '',
      userName: 'Student',
    });
    const rej = parsed.find(
      (p) =>
        p.courseSlug === courseSlug &&
        p.utrNumber === utrNumber.trim() &&
        p.status === 'rejected'
    );
    return rej || null;
  } catch {
    return null;
  }
}

export function getAutoVerifyCapabilities() {
  const gmailCfg = getGmailVerifierConfig();
  const ntfyCfg = getNtfyConfig();
  const webhookSecretConfigured = Boolean(process.env.BANK_ALERT_SECRET?.trim());
  const maskedUser = gmailCfg.user
    ? gmailCfg.user.replace(/(^[^@]{2})[^@]*(@.+)$/, '$1***$2')
    : undefined;
  return {
    gmailConfigured: gmailCfg.configured,
    gmailUserMasked: maskedUser,
    webhookConfigured: webhookSecretConfigured,
    ntfyConfigured: ntfyCfg.configured,
    ntfyTopicMasked: ntfyCfg.topicMasked,
  };
}

export function getAdminSupabaseClient() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!supabaseUrl || !serviceRoleKey || serviceRoleKey.includes('placeholder')) {
    return null;
  }
  return createSupabaseClient(supabaseUrl, serviceRoleKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
}

export async function recordObservedBankCredit(credit: ObservedBankCredit): Promise<void> {
  memoryCredits.set(credit.utrNumber, credit);

  const adminClient = getAdminSupabaseClient();
  if (!adminClient) return;

  try {
    await adminClient.from('bank_credit_alerts').upsert(
      {
        utr_number: credit.utrNumber,
        amount_inr: credit.amountInr,
        sender: credit.sender,
        source: credit.source,
        raw_snippet: credit.rawSnippet,
        observed_at: credit.observedAt,
      },
      { onConflict: 'utr_number' }
    );
  } catch {
    // Optional table may not be migrated yet; memory store + profile scan still work
  }
}

export async function grantVerifiedPaymentInDb(
  record: CoursePaymentRecord
): Promise<boolean> {
  const adminClient = getAdminSupabaseClient();
  if (!adminClient) return false;

  try {
    const { data: ownProf } = await adminClient
      .from('profiles')
      .select('learning_goal')
      .eq('user_id', record.userId)
      .maybeSingle();

    const existingOwn = parsePaymentsFromGoalString(ownProf?.learning_goal, {
      userId: record.userId,
      userEmail: record.userEmail,
      userName: record.userName,
    });
    const cleanGoal =
      stripPaymentMetaFromGoal(ownProf?.learning_goal) || 'Master Software Engineering';
    const nextTokens = [
      ...existingOwn.filter((t) => t.courseSlug !== record.courseSlug),
      record,
    ];
    const serialized = nextTokens.map(serializePaymentToken).join(' ');
    const nextGoal = `${cleanGoal} ${serialized}`.trim();

    await adminClient
      .from('profiles')
      .upsert(
        {
          user_id: record.userId,
          learning_goal: nextGoal,
          updated_at: record.paidAt,
        },
        { onConflict: 'user_id' }
      );

    const { data: dbCourse } = await adminClient
      .from('courses')
      .select('id')
      .eq('slug', record.courseSlug)
      .maybeSingle();

    if (dbCourse?.id) {
      if (record.status === 'verified' && record.verificationSig) {
        await adminClient
          .from('enrollments')
          .upsert(
            {
              user_id: record.userId,
              course_id: dbCourse.id,
              progress: 0.0,
              completed: false,
            },
            { onConflict: 'user_id,course_id' }
          );
      } else if (record.status === 'rejected') {
        await adminClient
          .from('enrollments')
          .delete()
          .eq('user_id', record.userId)
          .eq('course_id', dbCourse.id);
      }
    }

    return true;
  } catch {
    return false;
  }
}

export async function createDeclinedPaymentRecord(params: {
  userId: string;
  userEmail: string;
  userName: string;
  courseSlug: string;
  courseTitle: string;
  orderRef: string;
  utrNumber: string;
}): Promise<{ record: CoursePaymentRecord; serviceRoleSaved: boolean }> {
  const amountInr = getCoursePriceInr(params.courseSlug) || 50;
  const rejectedRecord: CoursePaymentRecord = {
    id: `declined-${Date.now()}`,
    orderRef:
      params.orderRef || `VR-${params.courseSlug.toUpperCase().slice(0, 4)}-${amountInr}INR`,
    userId: params.userId,
    userEmail: params.userEmail,
    userName: params.userName,
    courseSlug: params.courseSlug,
    courseTitle:
      params.courseTitle ||
      (params.courseSlug === 'blockchain' ? 'Blockchain Technology' : params.courseSlug),
    amountInr,
    upiId: UPI_MERCHANT_VPA,
    utrNumber: params.utrNumber.trim(),
    status: 'rejected',
    paidAt: new Date().toISOString(),
  };

  const serviceRoleSaved = await grantVerifiedPaymentInDb(rejectedRecord);
  return { record: rejectedRecord, serviceRoleSaved };
}

/**
 * Checks recorded SMS/notification bank alerts and Gmail IMAP bank emails.
 * Only verifies and issues an HMAC-signed approval when an authentic bank credit
 * matches BOTH the 12-digit UTR and minimum course fee.
 */
export async function attemptAutomaticBankVerification(params: {
  userId: string;
  userEmail: string;
  userName: string;
  courseSlug: string;
  courseTitle: string;
  orderRef: string;
  utrNumber: string;
}): Promise<{
  verified: boolean;
  source?: 'gmail_imap' | 'sms_webhook';
  record?: CoursePaymentRecord;
  serviceRoleSaved: boolean;
}> {
  const cleanUtr = params.utrNumber.trim();
  const minAmountInr = getCoursePriceInr(params.courseSlug);
  if (!cleanUtr || minAmountInr <= 0) {
    return { verified: false, serviceRoleSaved: false };
  }

  let matchedCredit: ObservedBankCredit | null = null;

  // 1. Check in-memory observed webhook/IMAP alerts
  const memHit = memoryCredits.get(cleanUtr);
  if (
    memHit &&
    memHit.amountInr >= minAmountInr &&
    (!memHit.claimedByUserId || memHit.claimedByUserId === params.userId)
  ) {
    matchedCredit = memHit;
  }

  // 2. Check persisted bank_credit_alerts table in Supabase (when configured)
  const adminClient = getAdminSupabaseClient();
  if (!matchedCredit && adminClient) {
    try {
      const { data: row } = await adminClient
        .from('bank_credit_alerts')
        .select('*')
        .eq('utr_number', cleanUtr)
        .maybeSingle();
      if (
        row &&
        Number(row.amount_inr || 0) >= minAmountInr &&
        (!row.claimed_by || row.claimed_by === params.userId)
      ) {
        matchedCredit = {
          utrNumber: cleanUtr,
          amountInr: Number(row.amount_inr),
          sender: row.sender || 'Bank Alert',
          source: (row.source === 'gmail_imap' ? 'gmail_imap' : 'sms_webhook'),
          observedAt: row.observed_at || new Date().toISOString(),
          rawSnippet: row.raw_snippet || '',
          claimedByUserId: row.claimed_by || undefined,
        };
      }
    } catch {
      // Optional table may not exist
    }
  }

  // 3. Check official bank credit alert emails in Gmail via IMAP
  if (!matchedCredit) {
    const gmailRes = await findMatchingBankEmailInGmail({
      utrNumber: cleanUtr,
      minAmountInr,
    });
    if (gmailRes.matched && gmailRes.alert) {
      matchedCredit = {
        utrNumber: cleanUtr,
        amountInr: gmailRes.alert.amountInr,
        sender: 'Official Bank Email',
        source: 'gmail_imap',
        observedAt: gmailRes.alert.observedAt,
        rawSnippet: gmailRes.alert.rawSnippet,
      };
      await recordObservedBankCredit(matchedCredit);
    }
  }

  if (!matchedCredit) {
    return { verified: false, serviceRoleSaved: false };
  }

  const verificationSig = await createPaymentApprovalSig({
    userId: params.userId,
    courseSlug: params.courseSlug,
    utrNumber: cleanUtr,
  });

  if (!verificationSig) {
    return { verified: false, serviceRoleSaved: false };
  }

  // Claim credit to this user so the same UTR cannot be replayed
  memoryCredits.set(cleanUtr, {
    ...matchedCredit,
    claimedByUserId: params.userId,
  });

  if (adminClient) {
    try {
      await adminClient
        .from('bank_credit_alerts')
        .update({ claimed_by: params.userId })
        .eq('utr_number', cleanUtr);
    } catch {
      // Optional table
    }
  }

  const verifiedRecord: CoursePaymentRecord = {
    id: `auto-${matchedCredit.source}-${Date.now()}`,
    orderRef:
      params.orderRef || `VR-${params.courseSlug.toUpperCase().slice(0, 4)}-${minAmountInr}INR`,
    userId: params.userId,
    userEmail: params.userEmail,
    userName: params.userName,
    courseSlug: params.courseSlug,
    courseTitle:
      params.courseTitle ||
      (params.courseSlug === 'blockchain' ? 'Blockchain Technology' : params.courseSlug),
    amountInr: minAmountInr,
    upiId: UPI_MERCHANT_VPA,
    utrNumber: cleanUtr,
    status: 'verified',
    paidAt: matchedCredit.observedAt || new Date().toISOString(),
    verificationSig,
  };

  const serviceRoleSaved = await grantVerifiedPaymentInDb(verifiedRecord);

  return {
    verified: true,
    source: matchedCredit.source,
    record: verifiedRecord,
    serviceRoleSaved,
  };
}
