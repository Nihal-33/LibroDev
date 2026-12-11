import { ADMIN_USER_ID, getAdminSession } from './admin-auth';

export const UPI_MERCHANT_VPA = process.env.NEXT_PUBLIC_UPI_ID || '7301939227@ibl';
export const UPI_MERCHANT_NAME = 'Virelith Institute';
export const PAYMENTS_STORAGE_KEY = 'virelith_course_payments';

export const PAID_COURSE_PRICES: Record<string, number> = {
  blockchain: 50,
};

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
  utrNumber: string;
  status: 'verified';
  paidAt: string;
}

export function getCoursePriceInr(courseSlug: string): number {
  return PAID_COURSE_PRICES[courseSlug] || 0;
}

export function isPaidCourse(courseSlug: string): boolean {
  return getCoursePriceInr(courseSlug) > 0;
}

export function isValidUtr(utr: string): boolean {
  return /^\d{12}$/.test(utr.trim());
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

export function getAllCoursePayments(): CoursePaymentRecord[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(PAYMENTS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as CoursePaymentRecord[]) : [];
  } catch {
    return [];
  }
}

export function getCoursePaymentRecord(
  userId: string | null | undefined,
  courseSlug: string
): CoursePaymentRecord | null {
  if (!userId || !courseSlug) return null;
  const list = getAllCoursePayments();
  return (
    list.find(
      (p) => p.userId === userId && p.courseSlug === courseSlug && p.status === 'verified'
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

export function recordCoursePayment(
  input: Omit<CoursePaymentRecord, 'id' | 'status' | 'paidAt'>
): { ok: true; record: CoursePaymentRecord } | { ok: false; error: string } {
  const cleanUtr = input.utrNumber.trim();
  if (!isValidUtr(cleanUtr)) {
    return {
      ok: false,
      error: 'Please enter a valid 12-digit numeric UPI UTR / Reference number.',
    };
  }

  const all = getAllCoursePayments();

  const alreadyOwned = all.find(
    (p) => p.userId === input.userId && p.courseSlug === input.courseSlug && p.status === 'verified'
  );
  if (alreadyOwned) {
    return { ok: true, record: alreadyOwned };
  }

  const duplicateUtr = all.find((p) => p.utrNumber === cleanUtr);
  if (duplicateUtr) {
    return {
      ok: false,
      error: 'This 12-digit UTR number has already been redeemed for a transaction.',
    };
  }

  const record: CoursePaymentRecord = {
    ...input,
    utrNumber: cleanUtr,
    id: `pay-${Date.now()}`,
    status: 'verified',
    paidAt: new Date().toISOString(),
  };

  if (typeof window !== 'undefined') {
    localStorage.setItem(PAYMENTS_STORAGE_KEY, JSON.stringify([record, ...all]));
  }

  return { ok: true, record };
}

export function clearAllCoursePayments(): void {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(PAYMENTS_STORAGE_KEY);
}

const UPI_META_REGEX = /\[UPI\|([^|\]]+)\|(\d+)\|(\d{12})\|([^|\]]+)\|([^\]]+)\]/g;

export function stripPaymentMetaFromGoal(goal?: string | null): string {
  if (!goal) return '';
  return goal.replace(UPI_META_REGEX, '').trim();
}

export function extractRawPaymentTokens(goal?: string | null): string {
  if (!goal) return '';
  const matches = goal.match(new RegExp(UPI_META_REGEX.source, 'g'));
  return matches ? matches.join(' ') : '';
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
    const [, slug, amountStr, utr, paidAt, upiId] = match;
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
      utrNumber: utr,
      status: 'verified',
      paidAt: paidAt || new Date().toISOString(),
    });
  }
  return results;
}

export async function syncPaymentToSupabase(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  supabase: any,
  record: CoursePaymentRecord
): Promise<void> {
  // 1. Resolve real Supabase course UUID and enroll student
  let dbCourseId: string | null = null;
  try {
    const { data: dbCourse } = await supabase
      .from('courses')
      .select('id')
      .eq('slug', record.courseSlug)
      .maybeSingle();
    if (dbCourse?.id) {
      dbCourseId = dbCourse.id;
      await supabase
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
    }
  } catch {
    // Fallback handled via localStorage mock
  }

  // 2. Store structured UPI receipt metadata in public.profiles (readable by Admin via public SELECT policy)
  try {
    const { data: prof } = await supabase
      .from('profiles')
      .select('learning_goal')
      .eq('user_id', record.userId)
      .maybeSingle();

    const cleanGoal = stripPaymentMetaFromGoal(prof?.learning_goal) || 'Master Software Engineering';
    const existingTokens = parsePaymentsFromGoalString(prof?.learning_goal, {
      userId: record.userId,
      userEmail: record.userEmail,
      userName: record.userName,
    });
    const mergedTokens = [
      ...existingTokens.filter((t) => t.courseSlug !== record.courseSlug),
      record,
    ];
    const serializedTokens = mergedTokens
      .map(
        (t) =>
          `[UPI|${t.courseSlug}|${t.amountInr}|${t.utrNumber}|${t.paidAt}|${t.upiId}]`
      )
      .join(' ');
    const nextGoal = `${cleanGoal} ${serializedTokens}`.trim();

    await supabase
      .from('profiles')
      .update({
        learning_goal: nextGoal,
        updated_at: new Date().toISOString(),
      })
      .eq('user_id', record.userId);
  } catch {
    // Ignore if profile row is local-only (e.g. developer-admin-id)
  }

  // 3. Optional dedicated course_payments table if deployed
  try {
    await supabase.from('course_payments').insert({
      user_id: record.userId,
      course_id: dbCourseId || record.courseSlug,
      course_slug: record.courseSlug,
      amount_inr: record.amountInr,
      upi_id: record.upiId,
      utr_number: record.utrNumber,
      paid_at: record.paidAt,
    });
  } catch {
    // Optional table may not exist in schema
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
  if (hasPaidForCourse(userId, courseSlug)) return true;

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
    const matched = parsed.find((p) => p.courseSlug === courseSlug);
    if (matched) {
      // Cache locally for instant subsequent checks
      const all = getAllCoursePayments();
      if (!all.some((a) => a.userId === userId && a.courseSlug === courseSlug)) {
        if (typeof window !== 'undefined') {
          localStorage.setItem(PAYMENTS_STORAGE_KEY, JSON.stringify([matched, ...all]));
        }
      }
      return true;
    }
  } catch {
    // Ignore network/mock lookup error
  }
  return false;
}
