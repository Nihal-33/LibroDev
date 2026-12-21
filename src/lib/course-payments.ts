import { ADMIN_USER_ID, getAdminSession } from './admin-auth';

export const UPI_MERCHANT_VPA = process.env.NEXT_PUBLIC_UPI_ID || '7301939227@ibl';
export const UPI_MERCHANT_NAME = 'Virelith Institute';
export const PAYMENTS_STORAGE_KEY = 'virelith_course_payments';

export const PAID_COURSE_PRICES: Record<string, number> = {
  blockchain: 50,
};

export type CoursePaymentStatus = 'pending' | 'verified' | 'rejected';

export interface CoursePaymentRecord {
  id: string;
  orderRef: string;
  userId: string;
  userEmail: string;
  userName: string;
  courseSlug: string;
  courseTitle: string;
  amountInr: number;
  upiId: string;
  customerUpiId?: string;
  utrNumber: string;
  status: CoursePaymentStatus;
  paidAt: string;
  verificationSig?: string;
}

export function validateCustomerUpiInput(
  upi: string
): { ok: true; cleanUpi: string } | { ok: false; error: string } {
  const clean = upi.trim().toLowerCase();
  if (!clean) {
    return {
      ok: false,
      error: 'Please enter the Customer UPI ID you used to send the payment (e.g. name@okaxis).',
    };
  }
  if (!/^[a-z0-9._-]{2,64}@[a-z0-9]{2,32}$/i.test(clean)) {
    return {
      ok: false,
      error: 'Please enter a valid UPI ID format like yourname@okaxis, 9876543210@ybl, or name@oksbi.',
    };
  }
  return { ok: true, cleanUpi: clean };
}

export function getCoursePriceInr(courseSlug: string): number {
  return PAID_COURSE_PRICES[courseSlug] || 0;
}

export function isPaidCourse(courseSlug: string): boolean {
  return getCoursePriceInr(courseSlug) > 0;
}

export function validateUtrInput(
  utr: string
): { ok: true; cleanUtr: string } | { ok: false; error: string } {
  const clean = utr.trim();
  if (!/^\d{12}$/.test(clean)) {
    return {
      ok: false,
      error: 'Please enter a valid 12-digit numeric UPI UTR / Reference number.',
    };
  }
  if (/^(\d)\1{11}$/.test(clean)) {
    return {
      ok: false,
      error: 'Invalid UTR: 12 identical digits cannot be a valid UPI transaction ID.',
    };
  }
  if (
    '01234567890123456789'.includes(clean) ||
    '98765432109876543210'.includes(clean)
  ) {
    return {
      ok: false,
      error: 'Invalid UTR: Sequential numbers are not valid UPI transaction IDs.',
    };
  }
  if (/^((\d{2})\2{5}|(\d{3})\3{3}|(\d{4})\4{2})$/.test(clean)) {
    return {
      ok: false,
      error: 'Invalid UTR: Repeating patterns are not valid bank UTR references.',
    };
  }
  if (/^(0{6,}|.*0{6,})$/.test(clean)) {
    return {
      ok: false,
      error: 'Invalid UTR: Please enter the real 12-digit UTR from your payment receipt.',
    };
  }
  return { ok: true, cleanUtr: clean };
}

export function isValidUtr(utr: string): boolean {
  return validateUtrInput(utr).ok;
}

export function buildUpiPaymentUri(params: {
  courseSlug: string;
  courseTitle: string;
  amountInr: number;
  orderRef: string;
}): string {
  const note = `Virelith ${params.courseTitle} (${params.orderRef})`;
  const query = new URLSearchParams({
    pa: UPI_MERCHANT_VPA,
    pn: UPI_MERCHANT_NAME,
    tr: params.orderRef,
    tn: note.slice(0, 60),
    am: String(params.amountInr),
    cu: 'INR',
  });
  return `upi://pay?${query.toString()}`;
}

function normalizePaymentRecord(raw: CoursePaymentRecord): CoursePaymentRecord {
  // Only records backed by a server-issued verification signature may remain verified
  if (raw.status === 'verified' && !raw.verificationSig) {
    return {
      ...raw,
      status: 'pending',
    };
  }
  if (raw.status !== 'pending' && raw.status !== 'verified' && raw.status !== 'rejected') {
    return {
      ...raw,
      status: 'pending',
    };
  }
  return raw;
}

export function getAllCoursePayments(): CoursePaymentRecord[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(PAYMENTS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return (parsed as CoursePaymentRecord[]).map(normalizePaymentRecord);
  } catch {
    return [];
  }
}

export function upsertLocalPaymentRecord(record: CoursePaymentRecord): void {
  if (typeof window === 'undefined') return;
  const normalized = normalizePaymentRecord(record);
  const all = getAllCoursePayments().filter(
    (p) => !(p.userId === normalized.userId && p.courseSlug === normalized.courseSlug)
  );
  localStorage.setItem(PAYMENTS_STORAGE_KEY, JSON.stringify([normalized, ...all]));
}

export function getLatestCoursePaymentRecord(
  userId: string | null | undefined,
  courseSlug: string
): CoursePaymentRecord | null {
  if (!userId || !courseSlug) return null;
  const list = getAllCoursePayments();
  return (
    list.find((p) => p.userId === userId && p.courseSlug === courseSlug) || null
  );
}

export function getCoursePaymentRecord(
  userId: string | null | undefined,
  courseSlug: string
): CoursePaymentRecord | null {
  if (!userId || !courseSlug) return null;
  const list = getAllCoursePayments();
  return (
    list.find(
      (p) =>
        p.userId === userId &&
        p.courseSlug === courseSlug &&
        p.status === 'verified' &&
        Boolean(p.verificationSig)
    ) || null
  );
}

export function isAdminCourseAccess(userId?: string | null): boolean {
  if (userId === ADMIN_USER_ID) return true;
  const adminSess = getAdminSession();
  return Boolean(adminSess?.user && adminSess.user.user_metadata?.role === 'admin');
}

export function hasPaidForCourse(
  userId: string | null | undefined,
  courseSlug: string
): boolean {
  if (!isPaidCourse(courseSlug)) return true;
  if (isAdminCourseAccess(userId)) return true;
  return Boolean(getCoursePaymentRecord(userId, courseSlug));
}

export function submitCoursePayment(
  input: Omit<CoursePaymentRecord, 'id' | 'status' | 'paidAt' | 'verificationSig'>
): { ok: true; record: CoursePaymentRecord } | { ok: false; error: string } {
  const check = validateUtrInput(input.utrNumber);
  if (!check.ok) {
    return { ok: false, error: check.error };
  }
  const cleanUtr = check.cleanUtr;

  const all = getAllCoursePayments();

  const alreadyVerified = all.find(
    (p) =>
      p.userId === input.userId &&
      p.courseSlug === input.courseSlug &&
      p.status === 'verified' &&
      Boolean(p.verificationSig)
  );
  if (alreadyVerified) {
    return { ok: true, record: alreadyVerified };
  }

  const duplicateUtr = all.find(
    (p) =>
      p.utrNumber === cleanUtr &&
      !(p.userId === input.userId && p.courseSlug === input.courseSlug)
  );
  if (duplicateUtr) {
    return {
      ok: false,
      error: 'This 12-digit UTR number has already been submitted for another transaction.',
    };
  }

  const record: CoursePaymentRecord = {
    ...input,
    utrNumber: cleanUtr,
    id: `pay-${Date.now()}`,
    status: 'pending',
    paidAt: new Date().toISOString(),
  };

  upsertLocalPaymentRecord(record);
  return { ok: true, record };
}

export function clearAllCoursePayments(): void {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(PAYMENTS_STORAGE_KEY);
}

const UPI_META_REGEX =
  /\[UPI\|([^|\]]+)\|(\d+)\|(\d{12})\|([^|\]]+)\|([^|\]]+)(?:\|(pending|verified|rejected)(?:\|([^|\]]*)(?:\|([^|\]]*))?)?)?\]/g;

export function stripPaymentMetaFromGoal(goal?: string | null): string {
  if (!goal) return '';
  return goal.replace(UPI_META_REGEX, '').trim();
}

export function extractRawPaymentTokens(goal?: string | null): string {
  if (!goal) return '';
  const matches = goal.match(new RegExp(UPI_META_REGEX.source, 'g'));
  return matches ? matches.join(' ') : '';
}

export function serializePaymentToken(t: CoursePaymentRecord): string {
  const status = t.status || 'pending';
  const sig = t.verificationSig || '';
  const cust = (t.customerUpiId || '').replace(/[|\]]/g, '').trim();
  const base = `[UPI|${t.courseSlug}|${t.amountInr}|${t.utrNumber}|${t.paidAt}|${t.upiId}|${status}`;
  if (cust) {
    return `${base}|${sig}|${cust}]`;
  }
  return sig ? `${base}|${sig}]` : `${base}]`;
}

export function parsePaymentsFromGoalString(
  goal: string | null | undefined,
  meta: { userId: string; userEmail: string; userName: string; courseTitleMap?: Record<string, string> }
): CoursePaymentRecord[] {
  if (!goal) return [];
  const results: CoursePaymentRecord[] = [];
  const regex = new RegExp(UPI_META_REGEX.source, 'g');
  let match: RegExpExecArray | null;
  while ((match = regex.exec(goal)) !== null) {
    const [, slug, amountStr, utr, paidAt, upiId, rawStatus, rawSig, rawCustUpi] = match;
    const status: CoursePaymentStatus =
      rawStatus === 'verified' && rawSig
        ? 'verified'
        : rawStatus === 'rejected'
          ? 'rejected'
          : 'pending';

    results.push({
      id: `remote-${meta.userId}-${slug}-${utr}`,
      orderRef: `VR-${slug.toUpperCase().slice(0, 4)}-${amountStr}INR`,
      userId: meta.userId,
      userEmail: meta.userEmail,
      userName: meta.userName,
      courseSlug: slug,
      courseTitle:
        meta.courseTitleMap?.[slug] ||
        (slug === 'blockchain' ? 'Blockchain Technology' : slug),
      amountInr: Number(amountStr) || 50,
      upiId: upiId || UPI_MERCHANT_VPA,
      customerUpiId: rawCustUpi || undefined,
      utrNumber: utr,
      status,
      paidAt: paidAt || new Date().toISOString(),
      verificationSig: rawSig || undefined,
    });
  }
  return results;
}

export async function syncPaymentToSupabase(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  supabase: any,
  record: CoursePaymentRecord
): Promise<void> {
  const normalized = normalizePaymentRecord(record);

  // Only enroll & unlock remotely if server-verified by Admin
  if (normalized.status === 'verified' && normalized.verificationSig) {
    try {
      const { data: dbCourse } = await supabase
        .from('courses')
        .select('id')
        .eq('slug', normalized.courseSlug)
        .maybeSingle();
      if (dbCourse?.id) {
        await supabase
          .from('enrollments')
          .upsert(
            {
              user_id: normalized.userId,
              course_id: dbCourse.id,
              progress: 0.0,
              completed: false,
            },
            { onConflict: 'user_id,course_id' }
          );
      }
    } catch {
      // Fallback handled via localStorage mock
    }
  }

  // Persist structured UPI submission / verification token in public.profiles
  try {
    const { data: prof } = await supabase
      .from('profiles')
      .select('learning_goal')
      .eq('user_id', normalized.userId)
      .maybeSingle();

    const cleanGoal = stripPaymentMetaFromGoal(prof?.learning_goal) || 'Master Software Engineering';
    const existingTokens = parsePaymentsFromGoalString(prof?.learning_goal, {
      userId: normalized.userId,
      userEmail: normalized.userEmail,
      userName: normalized.userName,
    });
    const mergedTokens = [
      ...existingTokens.filter((t) => t.courseSlug !== normalized.courseSlug),
      normalized,
    ];
    const serializedTokens = mergedTokens.map(serializePaymentToken).join(' ');
    const nextGoal = `${cleanGoal} ${serializedTokens}`.trim();

    await supabase
      .from('profiles')
      .update({
        learning_goal: nextGoal,
        updated_at: new Date().toISOString(),
      })
      .eq('user_id', normalized.userId);
  } catch {
    // Ignore if profile row is local-only (e.g. developer-admin-id)
  }

  // Optional dedicated course_payments table if deployed
  try {
    await supabase.from('course_payments').upsert(
      {
        user_id: normalized.userId,
        course_id: normalized.courseSlug,
        course_slug: normalized.courseSlug,
        amount_inr: normalized.amountInr,
        upi_id: normalized.upiId,
        payer_upi_id: normalized.customerUpiId || '',
        user_email: normalized.userEmail || '',
        user_name: normalized.userName || '',
        utr_number: normalized.utrNumber,
        status: normalized.status,
        paid_at: normalized.paidAt,
      },
      { onConflict: 'utr_number' }
    );
  } catch {
    // Optional table may not exist in schema
  }
}

export async function verifySignatureWithServer(
  record: CoursePaymentRecord
): Promise<boolean> {
  if (record.status !== 'verified' || !record.verificationSig) return false;
  if (typeof window === 'undefined') return false;
  try {
    const res = await fetch('/api/payments/verify', {
      method: 'POST',
      credentials: 'same-origin',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        userId: record.userId,
        courseSlug: record.courseSlug,
        utrNumber: record.utrNumber,
        verificationSig: record.verificationSig,
      }),
    });
    if (!res.ok) return false;
    const data = (await res.json()) as { verified?: boolean };
    return Boolean(data.verified);
  } catch {
    // Network unreachable: rely on local verified signature presence temporarily
    return false;
  }
}

export async function hasRemotePaidForCourse(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  supabase: any,
  userId: string | null | undefined,
  courseSlug: string
): Promise<boolean> {
  if (!isPaidCourse(courseSlug)) return true;
  if (isAdminCourseAccess(userId)) return true;
  if (!userId) return false;

  let candidate: CoursePaymentRecord | null = getLatestCoursePaymentRecord(userId, courseSlug);

  try {
    const { data: prof } = await supabase
      .from('profiles')
      .select('learning_goal')
      .eq('user_id', userId)
      .maybeSingle();
    const parsed = parsePaymentsFromGoalString(prof?.learning_goal, {
      userId,
      userEmail: '',
      userName: '',
    });
    const remoteMatch = parsed.find((p) => p.courseSlug === courseSlug);
    if (remoteMatch) {
      upsertLocalPaymentRecord(remoteMatch);
      candidate = remoteMatch;
    }
  } catch {
    // Ignore network/mock lookup error
  }

  if (!candidate || candidate.status !== 'verified' || !candidate.verificationSig) {
    return false;
  }

  const sigValid = await verifySignatureWithServer(candidate);
  if (!sigValid) {
    upsertLocalPaymentRecord({
      ...candidate,
      status: 'pending',
      verificationSig: undefined,
    });
    return false;
  }

  return true;
}
