import { NextRequest, NextResponse } from 'next/server';
import { answerAssistantQuery, PlaygroundClientContext } from '@/lib/assistant-engine';
import { isFinalExamPathname } from '@/lib/exam-storage';

const rateMap = new Map<string, { count: number; resetAt: number }>();

function checkAssistantRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = rateMap.get(ip);
  if (!entry || entry.resetAt <= now) {
    rateMap.set(ip, { count: 1, resetAt: now + 60_000 });
    return true;
  }
  if (entry.count >= 30) {
    return false;
  }
  entry.count += 1;
  return true;
}

export async function POST(request: NextRequest) {
  const ip =
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    request.headers.get('x-real-ip') ||
    'unknown';

  if (!checkAssistantRateLimit(ip)) {
    return NextResponse.json(
      { error: 'Too many assistant requests. Please wait a minute and try again.' },
      { status: 429, headers: { 'Cache-Control': 'no-store' } }
    );
  }

  try {
    const body = (await request.json()) as {
      question?: unknown;
      history?: Array<{ role?: string; content?: unknown }>;
      pathname?: unknown;
      courseSlug?: unknown;
      lessonSlug?: unknown;
      playgroundContext?: PlaygroundClientContext;
    };

    const rawPathname = typeof body?.pathname === 'string' ? body.pathname : undefined;
    const referer = request.headers.get('referer');
    if (isFinalExamPathname(rawPathname) || isFinalExamPathname(referer)) {
      return NextResponse.json(
        { error: 'Virelith AI Assistant is disabled during final examinations for all courses.' },
        { status: 403, headers: { 'Cache-Control': 'no-store' } }
      );
    }

    const question = typeof body?.question === 'string' ? body.question.trim() : '';
    if (!question || question.length > 2500) {
      return NextResponse.json(
        { error: 'Please enter a valid question (up to 2500 characters).' },
        { status: 400, headers: { 'Cache-Control': 'no-store' } }
      );
    }

    const sanitizedHistory = Array.isArray(body?.history)
      ? body.history
          .slice(-6)
          .filter(
            (h): h is { role: 'user' | 'assistant'; content: string } =>
              (h?.role === 'user' || h?.role === 'assistant') &&
              typeof h?.content === 'string' &&
              h.content.length <= 2500
          )
      : [];

    const payload = await answerAssistantQuery({
      question,
      history: sanitizedHistory,
      pathname: typeof body?.pathname === 'string' ? body.pathname : undefined,
      courseSlug: typeof body?.courseSlug === 'string' ? body.courseSlug : undefined,
      lessonSlug: typeof body?.lessonSlug === 'string' ? body.lessonSlug : undefined,
      playgroundContext:
        body?.playgroundContext && typeof body.playgroundContext === 'object'
          ? {
              language:
                typeof body.playgroundContext.language === 'string'
                  ? body.playgroundContext.language.slice(0, 32)
                  : undefined,
              challengeId:
                typeof body.playgroundContext.challengeId === 'string'
                  ? body.playgroundContext.challengeId.slice(0, 40)
                  : undefined,
              challengeTitle:
                typeof body.playgroundContext.challengeTitle === 'string'
                  ? body.playgroundContext.challengeTitle.slice(0, 120)
                  : undefined,
              code:
                typeof body.playgroundContext.code === 'string'
                  ? body.playgroundContext.code.slice(0, 3000)
                  : undefined,
              output:
                typeof body.playgroundContext.output === 'string'
                  ? body.playgroundContext.output.slice(0, 800)
                  : undefined,
              outputIsError: Boolean(body.playgroundContext.outputIsError),
            }
          : undefined,
    });

    return NextResponse.json(payload, {
      status: 200,
      headers: { 'Cache-Control': 'no-store' },
    });
  } catch {
    return NextResponse.json(
      { error: 'Unable to process assistant request right now.' },
      { status: 500, headers: { 'Cache-Control': 'no-store' } }
    );
  }
}
