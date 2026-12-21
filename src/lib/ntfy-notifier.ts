import { UPI_MERCHANT_VPA } from './course-payments';
import { createNtfyActionSig } from './server-admin-auth';

export interface NtfyConfigStatus {
  configured: boolean;
  serverUrl: string;
  topicMasked?: string;
}

export function getNtfyConfig(): NtfyConfigStatus {
  const topic = process.env.NTFY_TOPIC?.trim();
  const serverUrl = (process.env.NTFY_SERVER_URL?.trim() || 'https://ntfy.sh').replace(/\/+$/, '');
  const masked = topic
    ? topic.length > 6
      ? `${topic.slice(0, 3)}***${topic.slice(-3)}`
      : '***'
    : undefined;

  return {
    configured: Boolean(topic),
    serverUrl,
    topicMasked: masked,
  };
}

export function resolvePublicOrigin(requestOrigin?: string): string {
  const explicit =
    process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
    process.env.SITE_URL?.trim();
  if (explicit && /^https?:\/\//i.test(explicit)) {
    return explicit.replace(/\/+$/, '');
  }
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL.replace(/^https?:\/\//i, '').replace(/\/+$/, '')}`;
  }
  if (requestOrigin && /^https?:\/\//i.test(requestOrigin) && !requestOrigin.includes('localhost')) {
    return requestOrigin.replace(/\/+$/, '');
  }
  return 'https://virelith-edu.vercel.app';
}

async function publishNtfyPayload(payload: Record<string, unknown>): Promise<{ ok: boolean; error?: string }> {
  const topic = process.env.NTFY_TOPIC?.trim();
  if (!topic) {
    return { ok: false, error: 'NTFY_TOPIC is not configured on the server.' };
  }

  const serverUrl = (process.env.NTFY_SERVER_URL?.trim() || 'https://ntfy.sh').replace(/\/+$/, '');
  const token = process.env.NTFY_TOKEN?.trim();

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  try {
    const res = await fetch(serverUrl, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        topic,
        ...payload,
      }),
    });
    if (!res.ok) {
      const txt = await res.text().catch(() => '');
      return { ok: false, error: `ntfy HTTP ${res.status}: ${txt.slice(0, 120)}` };
    }
    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : 'Failed to send ntfy push notification',
    };
  }
}

/**
 * Sends an SMS-style payment verification alert to the Admin's phone via ntfy,
 * complete with 1-tap HMAC-signed Approve & Decline HTTP action buttons.
 */
export async function sendNtfyPaymentApprovalAlert(params: {
  origin: string;
  userId: string;
  userName: string;
  userEmail: string;
  courseSlug: string;
  courseTitle: string;
  amountInr: number;
  utrNumber: string;
  customerUpiId?: string;
}): Promise<{ sent: boolean; error?: string }> {
  const cfg = getNtfyConfig();
  if (!cfg.configured) {
    return { sent: false };
  }

  // Action links stay valid for 24 hours
  const exp = Math.floor(Date.now() / 1000) + 60 * 60 * 24;

  const [approveSig, rejectSig] = await Promise.all([
    createNtfyActionSig({
      action: 'approve',
      userId: params.userId,
      courseSlug: params.courseSlug,
      utrNumber: params.utrNumber,
      amountInr: params.amountInr,
      exp,
    }),
    createNtfyActionSig({
      action: 'reject',
      userId: params.userId,
      courseSlug: params.courseSlug,
      utrNumber: params.utrNumber,
      amountInr: params.amountInr,
      exp,
    }),
  ]);

  if (!approveSig || !rejectSig) {
    return { sent: false, error: 'ADMIN_SESSION_SECRET is missing for ntfy action signing.' };
  }

  const buildActionUrl = (action: 'approve' | 'reject', sig: string) => {
    const qs = new URLSearchParams({
      action,
      userId: params.userId,
      courseSlug: params.courseSlug,
      utr: params.utrNumber,
      amt: String(params.amountInr),
      exp: String(exp),
      sig,
      name: params.userName.slice(0, 40),
      email: params.userEmail.slice(0, 60),
    });
    return `${params.origin}/api/payments/ntfy-action?${qs.toString()}`;
  };

  const smsMessage = [
    `UPI Payment Alert (Pending Approval)`,
    `Course: ${params.courseTitle}`,
    `Amount: Rs.${params.amountInr}.00 INR`,
    `UTR: ${params.utrNumber}`,
    ...(params.customerUpiId ? [`Customer UPI: ${params.customerUpiId}`] : []),
    `To: ${UPI_MERCHANT_VPA}`,
    `Student: ${params.userName} (${params.userEmail || params.userId.slice(0, 8)})`,
    `Tap Approve below to unlock course or Decline if payment not received.`,
  ].join('\n');

  const res = await publishNtfyPayload({
    title: `Rs.${params.amountInr} UPI Request • UTR ${params.utrNumber}`,
    message: smsMessage,
    priority: 4,
    tags: ['incoming_envelope', 'moneybag'],
    actions: [
      {
        action: 'http',
        label: 'Approve & Unlock',
        url: buildActionUrl('approve', approveSig),
        method: 'POST',
        clear: true,
      },
      {
        action: 'http',
        label: 'Decline UTR',
        url: buildActionUrl('reject', rejectSig),
        method: 'POST',
        clear: true,
      },
      {
        action: 'view',
        label: 'Open Admin',
        url: `${params.origin}/admin`,
      },
    ],
  });

  return { sent: res.ok, error: res.error };
}

export async function sendNtfyTestNotification(origin: string): Promise<{ ok: boolean; error?: string }> {
  return publishNtfyPayload({
    title: 'Virelith ntfy Connected!',
    message: [
      'Your Virelith Admin payment alert channel is working.',
      'Whenever a student submits a 12-digit UPI UTR, you will receive an SMS-style alert here with 1-tap Approve & Decline buttons.',
    ].join('\n'),
    priority: 3,
    tags: ['white_check_mark', 'bell'],
    actions: [
      {
        action: 'view',
        label: 'Open Virelith Admin',
        url: `${origin}/admin`,
      },
    ],
  });
}
