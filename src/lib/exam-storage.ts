export interface FinalExamResult {
  courseSlug: string;
  score: number;
  totalMarks: number;
  percentage: number;
  passed: boolean;
  completedAt: string;
  answers?: Record<string, number>;
}

export const FINAL_EXAM_PASS_PERCENTAGE = 70;
export const FINAL_EXAM_TOTAL_MARKS = 20;

/**
 * Returns true if a URL or pathname targets any course's Final Certification Exam route
 * (`/courses/<courseSlug>/exam`), where AI assistance must be strictly disabled.
 */
export function isFinalExamPathname(value?: string | null): boolean {
  if (!value || typeof value !== 'string') return false;
  let path = value.trim();
  if (!path) return false;
  if (/^https?:\/\//i.test(path)) {
    try {
      path = new URL(path).pathname;
    } catch {
      return false;
    }
  }
  const cleanPath = path.split(/[?#]/)[0];
  return /^\/courses\/[^/]+\/exam(?:\/|$)/i.test(cleanPath);
}

const EXAM_STORAGE_PREFIX = 'librodev_final_exams_';

export function getSavedExamResult(
  userId: string | null | undefined,
  courseSlug: string
): FinalExamResult | null {
  if (typeof window === 'undefined' || !userId) return null;
  try {
    const raw = localStorage.getItem(`${EXAM_STORAGE_PREFIX}${userId}`);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Record<string, FinalExamResult>;
    return parsed[courseSlug] || null;
  } catch {
    return null;
  }
}

export function saveExamResult(
  userId: string,
  courseSlug: string,
  result: FinalExamResult
): void {
  if (typeof window === 'undefined' || !userId) return;
  try {
    const raw = localStorage.getItem(`${EXAM_STORAGE_PREFIX}${userId}`);
    const parsed: Record<string, FinalExamResult> = raw ? JSON.parse(raw) : {};
    const existing = parsed[courseSlug];
    if (existing?.passed && !result.passed) {
      return;
    }
    parsed[courseSlug] = result;
    localStorage.setItem(`${EXAM_STORAGE_PREFIX}${userId}`, JSON.stringify(parsed));
  } catch {
    // Ignore storage quota errors
  }
}
