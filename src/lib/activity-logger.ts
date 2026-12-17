export type ActivityEventType =
  | 'signup'
  | 'login'
  | 'enroll'
  | 'lesson_complete'
  | 'payment_submit'
  | 'payment_verified'
  | 'certificate_issued'
  | 'admin_action';

export interface ActivityLogInput {
  userId?: string | null;
  userEmail?: string;
  userName?: string;
  eventType: ActivityEventType;
  courseId?: string;
  courseTitle?: string;
  lessonId?: string;
  lessonTitle?: string;
  details?: string;
  metadata?: Record<string, unknown>;
}

export function isSupabaseEnvConfigured(): boolean {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';
  return Boolean(
    url &&
      key &&
      !url.includes('placeholder') &&
      key !== 'placeholder-key'
  );
}

/**
 * Best-effort activity logger into `public.activity_logs`.
 * Never throws so missing SQL migrations never break student UX.
 */
export async function logPlatformActivity(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  supabase: any,
  input: ActivityLogInput
): Promise<void> {
  if (!supabase || !input.eventType) return;
  try {
    await supabase.from('activity_logs').insert({
      user_id: input.userId || null,
      user_email: (input.userEmail || '').slice(0, 200),
      user_name: (input.userName || '').slice(0, 120),
      event_type: input.eventType,
      course_id: (input.courseId || '').slice(0, 120),
      course_title: (input.courseTitle || '').slice(0, 200),
      lesson_id: (input.lessonId || '').slice(0, 120),
      lesson_title: (input.lessonTitle || '').slice(0, 200),
      details: (input.details || '').slice(0, 500),
      metadata: input.metadata || {},
    });
  } catch {
    // Non-fatal if activity_logs migration hasn't been applied yet
  }
}
