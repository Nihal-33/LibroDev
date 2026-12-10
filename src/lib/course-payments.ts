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

export function hasPaidForCourse(
  userId: string | null | undefined,
  courseSlug: string
): boolean {
  if (!isPaidCourse(courseSlug)) return true;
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

  // Check if this user already unlocked this course
  const alreadyOwned = all.find(
    (p) => p.userId === input.userId && p.courseSlug === input.courseSlug && p.status === 'verified'
  );
  if (alreadyOwned) {
    return { ok: true, record: alreadyOwned };
  }

  // Reject duplicate UTR reuse across different transactions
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
