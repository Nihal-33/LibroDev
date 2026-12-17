import type { CourseSummary } from './courses-summary';
import { logPlatformActivity } from './activity-logger';

export const PROGRESS_SYNC_EVENT = 'virelith-progress-change';

export interface LocalLessonProgressRow {
  user_id: string;
  lesson_id: string;
  completed: boolean;
  completed_at?: string;
}

export interface LocalEnrollmentRow {
  user_id: string;
  course_id: string;
  progress: number;
  completed: boolean;
  enrolled_at?: string;
}

export function readLocalProgressIds(userId: string | null | undefined): Set<string> {
  const ids = new Set<string>();
  if (typeof window === 'undefined' || !userId) return ids;
  try {
    const raw = JSON.parse(localStorage.getItem('mock_lesson_progress') || '[]') as LocalLessonProgressRow[];
    if (Array.isArray(raw)) {
      raw.forEach((row) => {
        if (row?.user_id === userId && row?.completed && row?.lesson_id) {
          ids.add(row.lesson_id);
        }
      });
    }
  } catch {
    // Ignore malformed localStorage
  }
  return ids;
}

export function writeLocalLessonComplete(userId: string, lessonId: string): void {
  if (typeof window === 'undefined' || !userId || !lessonId) return;
  try {
    const raw = JSON.parse(localStorage.getItem('mock_lesson_progress') || '[]') as LocalLessonProgressRow[];
    const list = Array.isArray(raw) ? raw : [];
    const exists = list.some((lp) => lp.user_id === userId && lp.lesson_id === lessonId && lp.completed);
    if (!exists) {
      list.push({
        user_id: userId,
        lesson_id: lessonId,
        completed: true,
        completed_at: new Date().toISOString(),
      });
      localStorage.setItem('mock_lesson_progress', JSON.stringify(list));
    }
  } catch {
    // Ignore localStorage quota/parse issues
  }
}

export function readLocalEnrollments(userId: string | null | undefined): LocalEnrollmentRow[] {
  if (typeof window === 'undefined' || !userId) return [];
  try {
    const raw = JSON.parse(localStorage.getItem('mock_enrollments') || '[]') as LocalEnrollmentRow[];
    return Array.isArray(raw) ? raw.filter((e) => e?.user_id === userId) : [];
  } catch {
    return [];
  }
}

export function writeLocalEnrollmentProgress(
  userId: string,
  courseIds: string[],
  progress: number,
  completed: boolean
): void {
  if (typeof window === 'undefined' || !userId || courseIds.length === 0) return;
  try {
    const raw = JSON.parse(localStorage.getItem('mock_enrollments') || '[]') as LocalEnrollmentRow[];
    const list = Array.isArray(raw) ? raw : [];
    const primaryCourseId = courseIds[0];
    const idx = list.findIndex(
      (e) => e.user_id === userId && courseIds.includes(e.course_id)
    );
    if (idx !== -1) {
      list[idx].progress = Math.max(Number(list[idx].progress || 0), progress);
      list[idx].completed = Boolean(list[idx].completed) || completed || list[idx].progress >= 100;
    } else {
      list.push({
        user_id: userId,
        course_id: primaryCourseId,
        progress,
        completed,
        enrolled_at: new Date().toISOString(),
      });
    }
    localStorage.setItem('mock_enrollments', JSON.stringify(list));
  } catch {
    // Ignore localStorage quota/parse issues
  }
}

export function computeCourseProgress(
  course: Pick<CourseSummary, 'modules'>,
  completedLessonIds: Set<string>
): { completedCount: number; totalCount: number; percentage: number } {
  let totalCount = 0;
  let completedCount = 0;
  course.modules.forEach((mod) => {
    mod.lessons.forEach((les) => {
      totalCount += 1;
      if (completedLessonIds.has(les.id)) {
        completedCount += 1;
      }
    });
  });
  const percentage = totalCount > 0 ? Math.min(100, Math.round((completedCount / totalCount) * 100)) : 0;
  return { completedCount, totalCount, percentage };
}

export async function syncLessonCompletion(params: {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  supabase: any;
  userId: string;
  course: Pick<CourseSummary, 'id' | 'slug' | 'modules'> & { title?: string };
  lessonId: string;
  lessonTitle?: string;
  completedIds: Set<string>;
}): Promise<{ percentage: number; completed: boolean }> {
  const { supabase, userId, course, lessonId, lessonTitle, completedIds } = params;
  const mergedIds = new Set(completedIds);
  mergedIds.add(lessonId);

  // 1. Instant local persistence so Dashboard, Courses, and Exam reflect completion immediately
  writeLocalLessonComplete(userId, lessonId);
  const { percentage } = computeCourseProgress(course, mergedIds);
  const isCourseCompleted = percentage >= 100;
  writeLocalEnrollmentProgress(userId, [course.id, course.slug], percentage, isCourseCompleted);

  if (typeof window !== 'undefined') {
    window.dispatchEvent(
      new CustomEvent(PROGRESS_SYNC_EVENT, {
        detail: { courseId: course.id, courseSlug: course.slug, percentage, completed: isCourseCompleted },
      })
    );
  }

  // 2. Persist lesson_progress and enrollment progress to Supabase in parallel
  try {
    const dbCourseLookup = supabase
      .from('courses')
      .select('id')
      .eq('slug', course.slug)
      .maybeSingle();

    const lessonProgressUpsert = supabase
      .from('lesson_progress')
      .upsert(
        {
          user_id: userId,
          lesson_id: lessonId,
          completed: true,
          completed_at: new Date().toISOString(),
        },
        { onConflict: 'user_id,lesson_id' }
      );

    const [courseLookupRes] = await Promise.allSettled([dbCourseLookup, lessonProgressUpsert]);
    const dbCourseId =
      courseLookupRes.status === 'fulfilled' && courseLookupRes.value?.data?.id
        ? String(courseLookupRes.value.data.id)
        : course.id;

    // Update enrollments explicitly in case public.lessons FK didn't trigger DB auto-recalculation
    await supabase.from('enrollments').upsert(
      {
        user_id: userId,
        course_id: dbCourseId,
        progress: percentage,
        completed: isCourseCompleted,
      },
      { onConflict: 'user_id,course_id' }
    );

    await logPlatformActivity(supabase, {
      userId,
      eventType: 'lesson_complete',
      courseId: dbCourseId,
      courseTitle: course.title || course.slug,
      lessonId,
      lessonTitle: lessonTitle || lessonId,
      details: `Completed module (${percentage}% total course progress)`,
      metadata: { percentage, courseCompleted: isCourseCompleted },
    });
  } catch {
    // Local fallback already persisted cleanly
  }

  return { percentage, completed: isCourseCompleted };
}
