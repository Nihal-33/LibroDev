import { coursesData, Course, Lesson } from './courses-data';
import { playgroundChallenges, CodingChallenge } from './playground-challenges';
import { getCoursePriceInr, isPaidCourse } from './course-payments';
import { checkDelimiterBalance } from './code-runner';
import { isFinalExamPathname } from './exam-storage';

export interface PlaygroundClientContext {
  language?: string;
  challengeId?: string;
  challengeTitle?: string;
  code?: string;
  output?: string;
  outputIsError?: boolean;
}

export interface AssistantQueryInput {
  question: string;
  history?: Array<{ role: 'user' | 'assistant'; content: string }>;
  pathname?: string;
  courseSlug?: string;
  lessonSlug?: string;
  playgroundContext?: PlaygroundClientContext;
}

export interface AssistantReference {
  label: string;
  href: string;
}

export interface AssistantResponsePayload {
  reply: string;
  references: AssistantReference[];
  suggestedPrompts: string[];
  mode: 'llm-grounded' | 'curriculum-engine';
}

interface IndexedLesson {
  course: Course;
  moduleTitle: string;
  lesson: Lesson;
  plainSummary: string;
  searchBlob: string;
}

const STOP_WORDS = new Set([
  'the', 'is', 'a', 'an', 'of', 'in', 'to', 'for', 'on', 'and', 'or', 'what', 'how',
  'why', 'when', 'where', 'can', 'i', 'me', 'my', 'you', 'your', 'about', 'this',
  'that', 'with', 'from', 'it', 'be', 'are', 'do', 'does', 'explain', 'help',
  'doubt', 'doubts', 'please', 'tell', 'give', 'website', 'virelith', 'course',
  'courses', 'module', 'modules', 'topic', 'topics', 'difference', 'between'
]);

const indexedLessons: IndexedLesson[] = (() => {
  const out: IndexedLesson[] = [];
  for (const c of coursesData) {
    if (c.status !== 'published') continue;
    for (const m of c.modules) {
      for (const l of m.lessons) {
        const cleaned = l.markdownContent
          .replace(/!\[[^\]]*\]\([^)]+\)/g, '')
          .replace(/```[\s\S]*?```/g, '')
          .replace(/[#>*`|]/g, ' ')
          .replace(/\s+/g, ' ')
          .trim();
        const defMatch = l.markdownContent.match(/\*\*Definition:\*\*\s*([^\n]+)/);
        const plainSummary = defMatch
          ? defMatch[1].replace(/[`*]/g, '').trim()
          : cleaned.slice(0, 260);
        const searchBlob = `${c.title} ${c.slug} ${m.title} ${l.title} ${l.slug} ${cleaned}`.toLowerCase();
        out.push({ course: c, moduleTitle: m.title, lesson: l, plainSummary, searchBlob });
      }
    }
  }
  return out;
})();

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9+#._-]+/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length >= 2 && !STOP_WORDS.has(w));
}

function extractSections(markdown: string): { definition?: string; bullets: string[]; codeSnippet?: string } {
  const defMatch = markdown.match(/\*\*Definition:\*\*\s*([^\n]+)/);
  const definition = defMatch ? defMatch[1].trim() : undefined;

  const bullets: string[] = [];
  const bulletRegex = /^[-*]\s+(.+)$|^\d+\.\s+(.+)$/gm;
  let m: RegExpExecArray | null;
  while ((m = bulletRegex.exec(markdown)) !== null && bullets.length < 4) {
    const line = (m[1] || m[2] || '').trim();
    if (line && !line.startsWith('![')) {
      bullets.push(line);
    }
  }

  const codeMatch = markdown.match(/```([a-z0-9+]*)\r?\n([\s\S]*?)```/i);
  const codeSnippet = codeMatch ? codeMatch[0] : undefined;
  return { definition, bullets, codeSnippet };
}

function scoreLessonMatch(entry: IndexedLesson, tokens: string[], rawLower: string, activeCourseSlug?: string): number {
  let score = 0;
  const titleLower = `${entry.moduleTitle} ${entry.lesson.title}`.toLowerCase();
  const slugLower = entry.course.slug.toLowerCase();

  if (activeCourseSlug && slugLower === activeCourseSlug) {
    score += 3;
  }
  if (rawLower.includes(slugLower) || rawLower.includes(entry.course.title.toLowerCase())) {
    score += 6;
  }
  if (titleLower.includes(rawLower.trim()) && rawLower.trim().length > 3) {
    score += 12;
  }

  for (const tok of tokens) {
    if (entry.lesson.title.toLowerCase().includes(tok)) score += 6;
    if (entry.moduleTitle.toLowerCase().includes(tok)) score += 4;
    if (slugLower === tok) score += 5;
    if (entry.searchBlob.includes(tok)) score += 2;
  }
  return score;
}

function findMatchingChallenges(tokens: string[], activeChallengeId?: string, courseSlug?: string): CodingChallenge[] {
  if (activeChallengeId) {
    const exact = playgroundChallenges.find((c) => c.id === activeChallengeId);
    if (exact) return [exact];
  }
  const scored = playgroundChallenges
    .map((ch) => {
      let score = 0;
      const blob = `${ch.courseSlug} ${ch.language} ${ch.title} ${ch.description}`.toLowerCase();
      if (courseSlug && ch.courseSlug === courseSlug) score += 3;
      for (const tok of tokens) {
        if (ch.title.toLowerCase().includes(tok)) score += 6;
        if (ch.courseSlug === tok || ch.language === tok) score += 5;
        if (blob.includes(tok)) score += 2;
      }
      return { ch, score };
    })
    .filter((item) => item.score > 3)
    .sort((a, b) => b.score - a.score);
  return scored.slice(0, 3).map((s) => s.ch);
}

function analyzeUserCodeSnippet(code: string, lang?: string, errorOut?: string): string[] {
  const tips: string[] = [];
  const normLang = (lang || '').toLowerCase();

  const balanceErr = checkDelimiterBalance(code, normLang === 'python');
  if (balanceErr) {
    tips.push(`Syntax check detected an issue: **${balanceErr}**`);
  }
  if ((normLang === 'react' || code.includes('function ') && code.includes('<div')) && /\bclass\s*=/.test(code)) {
    tips.push('In React JSX, replace `class="..."` with `className="..."` (and `for="..."` with `htmlFor="..."`).');
  }
  if ((normLang === 'python' || code.includes('def ')) && /print\s+["']/.test(code)) {
    tips.push('In Python 3, `print` requires parentheses: `print("...")`.');
  }
  if ((normLang === 'java' || code.includes('System.out')) && /String\s+.*==\s*/.test(code)) {
    tips.push('In Java, compare `String` text values using `.equals(...)` rather than `==`.');
  }
  if ((normLang === 'nodejs' || code.includes('pool.query')) && /\$\{[^}]+\}/.test(code) && /SELECT|INSERT|UPDATE|DELETE/i.test(code)) {
    tips.push('Never interpolate variables directly inside SQL strings—use parameterized queries like `pool.query("SELECT ... WHERE email = $1", [email])`.');
  }
  if (normLang === 'solidity' && code.includes('.call{value:')) {
    const zeroIdx = code.indexOf('= 0');
    const callIdx = code.indexOf('.call{value:');
    if (zeroIdx === -1 || callIdx < zeroIdx) {
      tips.push('Follow Checks-Effects-Interactions in Solidity: zero `balances[msg.sender] = 0;` BEFORE invoking `.call{value: ...}("")`.');
    }
  }
  if (errorOut && /mismatch|not quite|error|expected|failed/i.test(errorOut)) {
    tips.push(`Your last runner output reported:\n> ${errorOut.split('\n').slice(0, 3).join(' ')}`);
  }
  return tips;
}

function buildCurriculumReply(input: AssistantQueryInput): AssistantResponsePayload {
  const question = input.question.trim();
  const qLower = question.toLowerCase();
  const tokens = tokenize(question);

  const publishedCourses = coursesData.filter((c) => c.status === 'published');
  const activeLessonEntry = input.courseSlug && input.lessonSlug
    ? indexedLessons.find((e) => e.course.slug === input.courseSlug && e.lesson.slug === input.lessonSlug)
    : undefined;
  const activeCourse = input.courseSlug
    ? publishedCourses.find((c) => c.slug === input.courseSlug)
    : undefined;

  const refs: AssistantReference[] = [];
  const defaultSuggestions = activeLessonEntry
    ? [
        `Summarize ${activeLessonEntry.lesson.title}`,
        `Explain the code example in this module`,
        `Practice challenge hint for ${activeLessonEntry.course.slug}`,
      ]
    : input.playgroundContext?.challengeTitle
    ? [
        `Give me a hint for ${input.playgroundContext.challengeTitle}`,
        `Check my current code for syntax or logic bugs`,
        `Which course covers this concept?`,
      ]
    : [
        'Which courses are free and how many modules exist?',
        'Explain useState vs useRef in React 19',
        'How does the Blockchain UPI unlock & Final Exam work?',
      ];

  // 1. Greetings & General Platform Help
  if (/^(hi|hello|hey|help|what can you do|who are you)\b/i.test(qLower) && tokens.length <= 2) {
    return {
      mode: 'curriculum-engine',
      reply: [
        'Hello! I am the **Virelith AI Learning Assistant**.',
        '',
        'You can ask me about any topic across all **10 published courses** (`144` modules, `148` lessons) or get debugging help on the **60 Playground coding challenges**:',
        '- **Course & Module Doubts:** Ask for definitions, examples, comparisons (e.g. *SQL vs MongoDB*, *React Props vs State*, *Solidity Checks-Effects-Interactions*).',
        '- **Playground & Code Debugging:** Ask for hints, error fixes, or paste any snippet for instant review across all 9 runtimes.',
        '- **Platform Rules:** Ask about free courses vs ₹50 Blockchain UPI checkout, adaptive module quizzes, 20-question Final Exams, or QR certificates.',
      ].join('\n'),
      references: [
        { label: 'Browse All 10 Courses', href: '/courses' },
        { label: 'Open Coding Playground', href: '/playground' },
      ],
      suggestedPrompts: defaultSuggestions,
    };
  }

  // 2. Playground active challenge / code doubt
  const hasPlaygroundIntent =
    Boolean(input.playgroundContext?.challengeId || input.playgroundContext?.code) &&
    /\b(hint|stuck|error|bug|fix|fail|wrong|output|my code|debug|challenge|playground|run)\b/i.test(qLower);

  const matchedChallenges = findMatchingChallenges(
    tokens,
    hasPlaygroundIntent ? input.playgroundContext?.challengeId : undefined,
    input.courseSlug
  );

  if (hasPlaygroundIntent) {
    const ch = matchedChallenges[0];
    const codeTips = input.playgroundContext?.code
      ? analyzeUserCodeSnippet(
          input.playgroundContext.code,
          input.playgroundContext.language || ch?.language,
          input.playgroundContext.outputIsError ? input.playgroundContext.output : undefined
        )
      : [];

    const parts: string[] = [];
    if (ch) {
      parts.push(`### Playground Help: ${ch.title} (${ch.courseSlug.toUpperCase()} · ${ch.difficulty})`);
      parts.push(`**Goal:** ${ch.description}`);
      parts.push(`**Expected Output:** \`${ch.expectedOutput}\``);
      parts.push(`**Key Hint:** ${ch.hint}`);
      refs.push({ label: `Course: ${ch.courseSlug.toUpperCase()}`, href: `/courses/${ch.courseSlug}` });
    } else {
      parts.push(`### Playground Code Review (${(input.playgroundContext?.language || 'Sandbox').toUpperCase()})`);
    }

    if (codeTips.length > 0) {
      parts.push('**Diagnostics from your current editor:**');
      codeTips.forEach((tip) => parts.push(`- ${tip}`));
    } else if (input.playgroundContext?.output) {
      parts.push(`**Latest Output:** \`${input.playgroundContext.output.split('\n')[0]}\``);
      parts.push('- Double-check that your final output/syntax matches every requirement above and there is no unchanged `TODO` placeholder.');
    }

    return {
      mode: 'curriculum-engine',
      reply: parts.join('\n\n'),
      references: refs.length > 0 ? refs : [{ label: 'Open Playground', href: '/playground' }],
      suggestedPrompts: [
        ch ? `Explain the concept behind ${ch.title}` : 'Show common syntax mistakes',
        'How are Playground challenges verified?',
        'Browse related course lessons',
      ],
    };
  }

  // 3. Platform-wide inquiries (courses list, pricing/UPI, quizzes, exams, certificates)
  if (/\b(how many courses|list.*courses|all courses|which courses|free|price|upi|utr|50|certificate|final exam|quiz rule|first attempt)\b/i.test(qLower) && tokens.length <= 7) {
    const freeList = publishedCourses.filter((c) => !isPaidCourse(c.slug)).map((c) => `**${c.title}** (${c.modules.length} modules)`);
    const bc = publishedCourses.find((c) => c.slug === 'blockchain');
    const price = getCoursePriceInr('blockchain') || 50;

    if (/\b(price|upi|utr|50|unlock|blockchain)\b/i.test(qLower) && !/\b(free|all courses|how many)\b/i.test(qLower)) {
      return {
        mode: 'curriculum-engine',
        reply: [
          `### Blockchain Technology Enrollment (₹${price} UPI)`,
          `9 core engineering tracks are **completely free**, while **${bc?.title || 'Blockchain Technology'}** (${bc?.modules.length || 14} modules) requires a one-time **₹${price} UPI** payment:`,
          '1. Sign in and open **Checkout** (`/courses/blockchain/checkout`).',
          '2. Scan the UPI QR code or pay using your UPI app.',
          '3. Submit your **12-digit UTR number** for verification to unlock all lessons, exam, and certificate.',
        ].join('\n'),
        references: [{ label: 'View Blockchain Track', href: '/courses/blockchain' }],
        suggestedPrompts: ['What modules are inside Blockchain?', 'How does the Final Exam work?', 'Can I practice Solidity without paying?'],
      };
    }

    if (/\b(exam|certificate|qr|quiz|first attempt)\b/i.test(qLower)) {
      return {
        mode: 'curriculum-engine',
        reply: [
          '### Quizzes, 20-Question Final Exams & QR Certificates',
          '- **Adaptive Module Quizzes:** Answer a module quiz correctly on your **1st attempt** to mark the lesson completed and advance straight to the next module. If any answer is wrong, **+1 follow-up question from the same module** is added for your retry.',
          '- **20-Question Final Exam:** Completing `100%` of a course’s modules unlocks its **20-question Final Exam**. Scoring **70% or higher (14/20)** qualifies you for certification.',
          '- **Executive PDF Certificate:** Download a landscape certificate featuring the authorized digital signature, Credential ID, and scannable cross-device QR verification link.',
        ].join('\n'),
        references: [{ label: 'Browse All Courses', href: '/courses' }],
        suggestedPrompts: defaultSuggestions,
      };
    }

    return {
      mode: 'curriculum-engine',
      reply: [
        `### Virelith Course Catalog (${publishedCourses.length} Published Courses · Open Preview)`,
        '**Free Core Tracks (9 Courses):**',
        ...freeList.map((item) => `- ${item}`),
        '',
        `**Pro Track:** **${bc?.title || 'Blockchain Technology'}** (${bc?.modules.length || 14} modules · ₹${price} one-time UPI)`,
        '',
        '*Anyone can browse the course list, inspect syllabi, and use the Coding Playground (9 runtimes · 60 challenges) without logging in. Sign in when ready to read full lessons and earn certificates.*',
      ].join('\n'),
      references: [
        { label: 'Explore Course Catalog', href: '/courses' },
        { label: 'Open Coding Playground', href: '/playground' },
      ],
      suggestedPrompts: defaultSuggestions,
    };
  }

  // 4. Contextual query referencing "this module / this lesson / summarize / quiz / example"
  if (
    activeLessonEntry &&
    (/\b(this lesson|this module|current|summarize|summary|example|explain it|what is this)\b/i.test(qLower) || tokens.length === 0)
  ) {
    const sections = extractSections(activeLessonEntry.lesson.markdownContent);
    const replyParts: string[] = [
      `### ${activeLessonEntry.lesson.title} (${activeLessonEntry.course.title})`,
      `**Module:** ${activeLessonEntry.moduleTitle}`,
    ];
    if (sections.definition) replyParts.push(`**Definition:** ${sections.definition}`);
    if (sections.bullets.length > 0) {
      replyParts.push('**Key Points:**\n' + sections.bullets.map((b) => `- ${b}`).join('\n'));
    }
    if (activeLessonEntry.lesson.codeExample) {
      replyParts.push(
        `**Code Example (${activeLessonEntry.lesson.codeExample.language}):**\n\`\`\`${activeLessonEntry.lesson.codeExample.language}\n${activeLessonEntry.lesson.codeExample.code}\n\`\`\`\n*${activeLessonEntry.lesson.codeExample.explanation}*`
      );
    } else if (sections.codeSnippet) {
      replyParts.push(sections.codeSnippet);
    }
    if (activeLessonEntry.lesson.codingChallenge) {
      replyParts.push(
        `**Module Coding Task:** ${activeLessonEntry.lesson.codingChallenge.title} — ${activeLessonEntry.lesson.codingChallenge.description}`
      );
    }

    return {
      mode: 'curriculum-engine',
      reply: replyParts.join('\n\n'),
      references: [
        {
          label: `${activeLessonEntry.course.title} Overview`,
          href: `/courses/${activeLessonEntry.course.slug}`,
        },
        { label: 'Practice in Playground', href: '/playground' },
      ],
      suggestedPrompts: [
        `Give me a practice hint for ${activeLessonEntry.course.title}`,
        'How does the adaptive quiz work here?',
        'Compare concepts in this course',
      ],
    };
  }

  // 5. Pasted code snippet debugging outside Playground
  if (/[{};]|function\s+|def\s+|SELECT\s+|import\s+|#include|<[a-zA-Z]+>/.test(question) && question.length > 25) {
    const tips = analyzeUserCodeSnippet(question, input.playgroundContext?.language || activeCourse?.slug);
    if (tips.length > 0) {
      return {
        mode: 'curriculum-engine',
        reply: ['### Code Snippet Analysis', ...tips.map((t) => `- ${t}`), '', 'Try testing this snippet directly inside the **Coding Playground** for instant syntax & runtime checks.'].join('\n'),
        references: [{ label: 'Open Coding Playground', href: '/playground' }],
        suggestedPrompts: defaultSuggestions,
      };
    }
  }

  // 6. Full-curriculum search across all 148 lessons & 60 playground challenges
  const rankedLessons = indexedLessons
    .map((entry) => ({ entry, score: scoreLessonMatch(entry, tokens, qLower, input.courseSlug) }))
    .filter((item) => item.score > 2)
    .sort((a, b) => b.score - a.score);

  if (rankedLessons.length > 0) {
    const top = rankedLessons[0].entry;
    const sections = extractSections(top.lesson.markdownContent);
    const parts: string[] = [
      `### ${top.lesson.title} — ${top.course.title}`,
      `**Module:** ${top.moduleTitle}`,
    ];
    if (sections.definition) {
      parts.push(`**Definition:** ${sections.definition}`);
    } else {
      parts.push(top.plainSummary);
    }
    if (sections.bullets.length > 0) {
      parts.push('**Key Takeaways:**\n' + sections.bullets.slice(0, 3).map((b) => `- ${b}`).join('\n'));
    }
    if (top.lesson.codeExample) {
      parts.push(
        `\`\`\`${top.lesson.codeExample.language}\n${top.lesson.codeExample.code}\n\`\`\`\n*${top.lesson.codeExample.explanation}*`
      );
    } else if (sections.codeSnippet) {
      parts.push(sections.codeSnippet);
    }

    refs.push({ label: `${top.course.title}: ${top.lesson.title}`, href: `/courses/${top.course.slug}` });

    if (rankedLessons.length > 1) {
      const related = rankedLessons.slice(1, 3).map((r) => `**${r.entry.lesson.title}** (${r.entry.course.title})`);
      parts.push(`**Related Modules:** ${related.join(' · ')}`);
    }
    if (matchedChallenges.length > 0) {
      parts.push(
        `**Related Playground Challenge:** *${matchedChallenges[0].title}* (${matchedChallenges[0].difficulty}) — Hint: ${matchedChallenges[0].hint}`
      );
      refs.push({ label: 'Practice in Playground', href: '/playground' });
    }

    return {
      mode: 'curriculum-engine',
      reply: parts.join('\n\n'),
      references: refs,
      suggestedPrompts: [
        `More details on ${top.course.title} modules`,
        `Practice challenge for ${top.course.slug}`,
        'Explain another topic',
      ],
    };
  }

  // 7. Challenge-only match fallback
  if (matchedChallenges.length > 0) {
    const ch = matchedChallenges[0];
    return {
      mode: 'curriculum-engine',
      reply: [
        `### Playground Challenge Match: ${ch.title}`,
        `- **Course / Runtime:** ${ch.courseSlug.toUpperCase()} (${ch.language}) · Difficulty: **${ch.difficulty}**`,
        `- **Task:** ${ch.description}`,
        `- **Expected Output:** \`${ch.expectedOutput}\``,
        `- **Hint:** ${ch.hint}`,
      ].join('\n'),
      references: [
        { label: 'Open Coding Playground', href: '/playground' },
        { label: `View ${ch.courseSlug.toUpperCase()} Syllabus`, href: `/courses/${ch.courseSlug}` },
      ],
      suggestedPrompts: defaultSuggestions,
    };
  }

  // 8. Graceful broad guidance fallback
  return {
    mode: 'curriculum-engine',
    reply: [
      `Here is what I can help you explore across **Virelith** (10 courses, 144 modules, 60 coding challenges):`,
      '',
      '- Try naming the **course or concept** (for example: *"What is useEffect cleanup in React?"*, *"Explain Express middleware"*, *"How do Merkle trees work?"*, or *"Python list comprehension example"*).',
      '- Or paste any **code snippet / error message** from the **Coding Playground** and ask why it fails!',
    ].join('\n'),
    references: [
      { label: 'Browse All 10 Courses', href: '/courses' },
      { label: 'Open Coding Playground', href: '/playground' },
    ],
    suggestedPrompts: defaultSuggestions,
  };
}

async function callOpenAiCompatibleChat(params: {
  endpoint: string;
  apiKey: string;
  model: string;
  systemPrompt: string;
  history: Array<{ role: 'user' | 'assistant'; content: string }>;
  userContent: string;
  timeoutMs?: number;
}): Promise<string | null> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), params.timeoutMs ?? 12000);
  try {
    const res = await fetch(params.endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${params.apiKey}`,
      },
      signal: controller.signal,
      body: JSON.stringify({
        model: params.model,
        temperature: 0.35,
        max_tokens: 750,
        messages: [
          { role: 'system', content: params.systemPrompt },
          ...params.history.slice(-6).map((m) => ({
            role: m.role,
            content: m.content,
          })),
          { role: 'user', content: params.userContent },
        ],
      }),
    });
    if (!res.ok) return null;
    const data = await res.json();
    const text = data?.choices?.[0]?.message?.content;
    return typeof text === 'string' && text.trim() ? text.trim() : null;
  } finally {
    clearTimeout(timeout);
  }
}

async function tryLiveLlmWithGrounding(
  input: AssistantQueryInput,
  grounded: AssistantResponsePayload
): Promise<AssistantResponsePayload | null> {
  const nvidiaKey = process.env.NVIDIA_API_KEY;
  const geminiKey = process.env.GEMINI_API_KEY || process.env.GOOGLE_GENERATIVE_AI_API_KEY;
  const openAiKey = process.env.OPENAI_API_KEY || process.env.AI_GATEWAY_API_KEY;
  if (!nvidiaKey && !geminiKey && !openAiKey) return null;

  const activeLesson =
    input.courseSlug && input.lessonSlug
      ? indexedLessons.find(
          (e) => e.course.slug === input.courseSlug && e.lesson.slug === input.lessonSlug
        )
      : undefined;

  const contextParts: string[] = [
    'You are the Virelith AI Learning Assistant for Virelith — Institute of Technology & Learning (https://virelith-edu.vercel.app).',
    'Help students clearly and accurately with doubts across all 10 published courses (HTML, CSS, JavaScript, AngularJS, Python, Java, C++, Blockchain & Solidity, Backend Development with Node.js/Express/PostgreSQL/MongoDB, and React 19), 144 modules, adaptive module quizzes, 20-question Final Certification Exams, and all 60 Coding Playground challenges.',
    'Format responses cleanly in Markdown with concise explanations, helpful bullet points, and short runnable code examples when relevant.',
  ];

  if (activeLesson) {
    contextParts.push(
      `Student is currently viewing course "${activeLesson.course.title}", module "${activeLesson.moduleTitle}", lesson "${activeLesson.lesson.title}". Lesson excerpt:\n${activeLesson.lesson.markdownContent.slice(0, 1800)}`
    );
  }
  if (input.playgroundContext?.code || input.playgroundContext?.challengeTitle) {
    const pg = input.playgroundContext;
    contextParts.push(
      [
        'Student is currently inside the Coding Playground:',
        pg.language ? `- Runtime: ${pg.language}` : '',
        pg.challengeTitle ? `- Active Challenge: ${pg.challengeTitle}` : '',
        pg.output ? `- Latest Output (${pg.outputIsError ? 'ERROR' : 'OK'}): ${pg.output}` : '',
        pg.code ? `- Current Editor Code:\n\`\`\`\n${pg.code.slice(0, 1600)}\n\`\`\`` : '',
      ]
        .filter(Boolean)
        .join('\n')
    );
  }
  contextParts.push(`Verified curriculum reference:\n${grounded.reply}`);

  const systemPrompt = contextParts.join('\n\n');
  const history = input.history || [];

  try {
    if (nvidiaKey) {
      const nvidiaModels = [
        process.env.NVIDIA_MODEL || 'qwen/qwen4-35b-a3b',
        'nvidia/nemotron-3.5-lightning-30b-a3b',
      ];
      for (const model of [...new Set(nvidiaModels)]) {
        const text = await callOpenAiCompatibleChat({
          endpoint: 'https://integrate.api.nvidia.com/v1/chat/completions',
          apiKey: nvidiaKey,
          model,
          systemPrompt,
          history,
          userContent: input.question,
          timeoutMs: 12000,
        });
        if (text) {
          return { ...grounded, reply: text, mode: 'llm-grounded' };
        }
      }
    }

    if (geminiKey) {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 9000);
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(geminiKey)}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          signal: controller.signal,
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: systemPrompt }] },
            contents: [
              ...history.slice(-4).map((m) => ({
                role: m.role === 'assistant' ? 'model' : 'user',
                parts: [{ text: m.content }],
              })),
              { role: 'user', parts: [{ text: input.question }] },
            ],
            generationConfig: { temperature: 0.35, maxOutputTokens: 750 },
          }),
        }
      );
      clearTimeout(timeout);
      if (res.ok) {
        const data = await res.json();
        const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (typeof text === 'string' && text.trim()) {
          return {
            ...grounded,
            reply: text.trim(),
            mode: 'llm-grounded',
          };
        }
      }
    }

    if (openAiKey) {
      const text = await callOpenAiCompatibleChat({
        endpoint: process.env.AI_GATEWAY_API_KEY
          ? 'https://ai-gateway.vercel.sh/v1/chat/completions'
          : 'https://api.openai.com/v1/chat/completions',
        apiKey: openAiKey,
        model: process.env.AI_GATEWAY_API_KEY ? 'openai/gpt-4o-mini' : 'gpt-4o-mini',
        systemPrompt,
        history,
        userContent: input.question,
      });
      if (text) {
        return { ...grounded, reply: text, mode: 'llm-grounded' };
      }
    }
  } catch {
    // Fall back silently to curriculum-grounded engine
  }
  return null;
}

export async function answerAssistantQuery(
  input: AssistantQueryInput
): Promise<AssistantResponsePayload> {
  if (isFinalExamPathname(input.pathname)) {
    return {
      reply: 'Virelith AI Assistant is disabled during final examinations for all courses.',
      references: [],
      suggestedPrompts: [],
      mode: 'curriculum-engine',
    };
  }
  const grounded = buildCurriculumReply(input);
  const llmResult = await tryLiveLlmWithGrounding(input, grounded);
  return llmResult || grounded;
}
