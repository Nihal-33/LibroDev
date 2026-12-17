import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { getAdminSupabaseClient } from '@/lib/auto-payment-verifier';
import { logPlatformActivity } from '@/lib/activity-logger';

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json().catch(() => ({}))) as {
      eventType?: 'signup' | 'login';
      userId?: string;
      email?: string;
      fullName?: string;
    };

    const eventType = body.eventType === 'signup' ? 'signup' : 'login';
    const supabase = await createClient();
    const {
      data: { user: sessionUser },
    } = await supabase.auth.getUser();

    const adminClient = getAdminSupabaseClient();

    let targetUserId = sessionUser?.id || '';
    let resolvedEmail = sessionUser?.email || '';
    let resolvedName =
      (typeof sessionUser?.user_metadata?.full_name === 'string' &&
        sessionUser.user_metadata.full_name.trim()) ||
      '';

    // Handle newly created users before email confirmation using verified Auth lookup
    if (!targetUserId && adminClient && typeof body.userId === 'string' && body.userId.trim()) {
      const { data: authLookup } = await adminClient.auth.admin.getUserById(body.userId.trim());
      if (authLookup?.user) {
        const authEmail = (authLookup.user.email || '').toLowerCase();
        const bodyEmail = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
        if (!bodyEmail || authEmail === bodyEmail) {
          targetUserId = authLookup.user.id;
          resolvedEmail = authLookup.user.email || bodyEmail;
          resolvedName =
            (typeof authLookup.user.user_metadata?.full_name === 'string' &&
              authLookup.user.user_metadata.full_name.trim()) ||
            (typeof body.fullName === 'string' ? body.fullName.trim() : '');
        }
      }
    }

    if (!targetUserId) {
      return NextResponse.json({
        ok: true,
        synced: false,
        note: 'Pending email confirmation or auth trigger sync.',
      });
    }

    const finalEmail =
      resolvedEmail || (typeof body.email === 'string' ? body.email.trim().toLowerCase() : '');
    const finalName =
      resolvedName ||
      (typeof body.fullName === 'string' && body.fullName.trim()) ||
      finalEmail.split('@')[0] ||
      'Student';

    const db = adminClient || supabase;

    // Preserve existing admin role if already assigned in DB
    const { data: existingRow } = await db
      .from('users')
      .select('role')
      .eq('id', targetUserId)
      .maybeSingle();

    await db.from('users').upsert(
      {
        id: targetUserId,
        email: finalEmail,
        full_name: finalName,
        role: existingRow?.role === 'admin' ? 'admin' : 'student',
      },
      { onConflict: 'id' }
    );

    await db.from('profiles').upsert(
      {
        user_id: targetUserId,
      },
      { onConflict: 'user_id' }
    );

    await logPlatformActivity(db, {
      userId: targetUserId,
      userEmail: finalEmail,
      userName: finalName,
      eventType,
      details:
        eventType === 'signup'
          ? `New student account created (${finalEmail})`
          : `Student signed in (${finalEmail})`,
      metadata: {
        via: sessionUser ? 'authenticated_session' : 'verified_signup',
      },
    });

    return NextResponse.json({
      ok: true,
      synced: true,
      userId: targetUserId,
    });
  } catch (error) {
    return NextResponse.json(
      {
        ok: false,
        error: error instanceof Error ? error.message : 'Failed to sync user',
      },
      { status: 500 }
    );
  }
}
