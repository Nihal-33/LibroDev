'use client';

import React, { useState, useEffect, useRef, useMemo } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Sparkles, Send, X, Trash2, Bot, ArrowUpRight, Loader2, Code2 } from 'lucide-react';
import type { AssistantReference, PlaygroundClientContext } from '@/lib/assistant-engine';
import { isFinalExamPathname } from '@/lib/exam-storage';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  references?: AssistantReference[];
}

declare global {
  interface Window {
    __virelithPlaygroundContext?: PlaygroundClientContext;
  }
}

export default function VirelithAssistant() {
  const pathname = usePathname() || '/';
  const isFinalExamRoute = isFinalExamPathname(pathname);
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [playgroundCtx, setPlaygroundCtx] = useState<PlaygroundClientContext | undefined>(undefined);
  const [includeCode, setIncludeCode] = useState(true);
  const [suggestions, setSuggestions] = useState<string[]>([
    'Which courses are free?',
    'Explain useState vs useRef in React 19',
    'How do Express routes & SQL $1 queries work?',
  ]);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content:
        'Hi! I am the **Virelith AI Tutor**. Ask me any doubt about any course module (`HTML` to `React 19`, `Backend`, `Python`, `Java`, `C++`, `Blockchain`), Playground coding challenges, quizzes, exams, or certificates.',
    },
  ]);

  const scrollRef = useRef<HTMLDivElement | null>(null);
  const msgCounterRef = useRef(1);

  const routeContext = useMemo(() => {
    const readMatch = pathname.match(/^\/read\/([^/]+)\/([^/]+)/);
    if (readMatch) {
      return {
        courseSlug: decodeURIComponent(readMatch[1]),
        lessonSlug: decodeURIComponent(readMatch[2]),
        label: `Module Reader · ${decodeURIComponent(readMatch[1]).toUpperCase()}`,
      };
    }
    const courseMatch = pathname.match(/^\/courses\/([^/]+)/);
    if (courseMatch) {
      return {
        courseSlug: decodeURIComponent(courseMatch[1]),
        lessonSlug: undefined,
        label: `Course Outline · ${decodeURIComponent(courseMatch[1]).toUpperCase()}`,
      };
    }
    if (pathname.startsWith('/playground')) {
      return {
        courseSlug: undefined,
        lessonSlug: undefined,
        label: playgroundCtx?.challengeTitle
          ? `Playground · ${playgroundCtx.challengeTitle}`
          : `Playground · ${(playgroundCtx?.language || 'IDE').toUpperCase()}`,
      };
    }
    return {
      courseSlug: undefined,
      lessonSlug: undefined,
      label: 'All 10 Courses & Playground',
    };
  }, [pathname, playgroundCtx]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const handlePgEvent = (event: Event) => {
      const custom = event as CustomEvent<PlaygroundClientContext>;
      if (custom.detail) {
        setPlaygroundCtx(custom.detail);
      }
    };
    window.addEventListener('virelith:playground-state', handlePgEvent);
    return () => {
      window.removeEventListener('virelith:playground-state', handlePgEvent);
    };
  }, []);

  useEffect(() => {
    if (!open || isFinalExamRoute) return;
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: 'smooth',
    });
  }, [messages, open, isFinalExamRoute, loading]);

  const sendQuestion = async (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed || loading || isFinalExamRoute) return;

    const userMsg: ChatMessage = {
      id: `u-${msgCounterRef.current++}`,
      role: 'user',
      content: trimmed,
    };

    const nextHistory = [...messages.slice(-6), userMsg].map((m) => ({
      role: m.role,
      content: m.content,
    }));

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    const livePgContext =
      playgroundCtx || (typeof window !== 'undefined' ? window.__virelithPlaygroundContext : undefined);

    try {
      const res = await fetch('/api/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: trimmed,
          history: nextHistory,
          pathname,
          courseSlug: routeContext.courseSlug,
          lessonSlug: routeContext.lessonSlug,
          playgroundContext:
            pathname.startsWith('/playground') && includeCode ? livePgContext : undefined,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error || 'Assistant unavailable right now.');
      }

      const botMsg: ChatMessage = {
        id: `a-${msgCounterRef.current++}`,
        role: 'assistant',
        content: String(data.reply || 'No response generated.'),
        references: Array.isArray(data.references) ? data.references : undefined,
      };
      setMessages((prev) => [...prev, botMsg]);
      if (Array.isArray(data.suggestedPrompts) && data.suggestedPrompts.length > 0) {
        setSuggestions(data.suggestedPrompts);
      }
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Network error. Please retry.';
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${msgCounterRef.current++}`,
          role: 'assistant',
          content: `**Notice:** ${message}`,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void sendQuestion(input);
  };

  const handleClear = () => {
    setMessages([
      {
        id: 'welcome-reset',
        role: 'assistant',
        content:
          'Chat cleared! Ask me any question about a course topic, module quiz, Playground challenge, or code error.',
      },
    ]);
  };

  const activeQuickPrompts = (() => {
    if (pathname.startsWith('/read/') && routeContext.courseSlug && messages.length <= 1) {
      return [
        'Summarize this module clearly',
        'Explain the code example in this module',
        `Give me a practice hint for ${routeContext.courseSlug}`,
      ];
    }
    if (pathname.startsWith('/playground') && messages.length <= 1) {
      return [
        playgroundCtx?.challengeTitle
          ? `Help me with "${playgroundCtx.challengeTitle}"`
          : 'Check my current code for mistakes',
        'Show hint and expected output rules',
        'Which course teaches this topic?',
      ];
    }
    return suggestions;
  })();

  if (isFinalExamRoute) {
    return null;
  }

  return (
    <div className="print:hidden">
      {/* Floating Launcher Pill */}
      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open Virelith AI Learning Assistant"
          className="fixed bottom-5 right-4 sm:right-6 z-40 inline-flex items-center gap-2 px-4 py-3 rounded-full bg-[#086959] hover:bg-[#0A7C69] text-white shadow-xl shadow-[#086959]/30 border border-white/20 transition-all hover:-translate-y-0.5 cursor-pointer"
        >
          <Sparkles className="h-4 w-4 shrink-0" />
          <span className="text-xs sm:text-sm font-bold tracking-tight">Ask Virelith AI</span>
        </button>
      )}

      {/* Slide-Up Chat Drawer */}
      {open && (
        <div
          role="dialog"
          aria-label="Virelith AI Assistant"
          className="fixed bottom-4 right-4 sm:bottom-5 sm:right-6 z-50 w-[calc(100vw-2rem)] sm:w-[410px] h-[540px] max-h-[calc(100dvh-5.5rem)] rounded-2xl border border-border bg-card shadow-2xl flex flex-col overflow-hidden"
        >
          {/* Header */}
          <div className="px-4 py-3 bg-gradient-to-r from-[#064E43] to-[#086959] text-white flex items-center justify-between gap-2 shrink-0">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="h-8 w-8 rounded-xl bg-white/15 border border-white/20 flex items-center justify-center shrink-0">
                <Bot className="h-4 w-4 text-white" />
              </div>
              <div className="min-w-0">
                <h3 className="font-heading text-sm font-bold leading-tight truncate">
                  Virelith AI Assistant
                </h3>
                <p className="text-[10px] text-emerald-100 truncate">{routeContext.label}</p>
              </div>
            </div>
            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={handleClear}
                aria-label="Clear conversation"
                title="Clear conversation"
                className="p-1.5 rounded-lg hover:bg-white/15 text-emerald-100 hover:text-white transition-colors cursor-pointer"
              >
                <Trash2 className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close AI Assistant"
                className="p-1.5 rounded-lg hover:bg-white/15 text-emerald-100 hover:text-white transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Optional Playground Context Bar */}
          {pathname.startsWith('/playground') && (
            <div className="px-3.5 py-2 bg-emerald-500/10 border-b border-border flex items-center justify-between gap-2 text-[11px] shrink-0">
              <span className="inline-flex items-center gap-1.5 font-semibold text-[#086959] truncate">
                <Code2 className="h-3.5 w-3.5 shrink-0" />
                {playgroundCtx?.challengeTitle || `${(playgroundCtx?.language || 'IDE').toUpperCase()} Editor`}
              </span>
              <label className="inline-flex items-center gap-1.5 text-muted cursor-pointer shrink-0">
                <input
                  type="checkbox"
                  checked={includeCode}
                  onChange={(e) => setIncludeCode(e.target.checked)}
                  className="rounded border-border accent-[#086959]"
                />
                <span>Include code</span>
              </label>
            </div>
          )}

          {/* Messages */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-3.5 space-y-3.5 bg-background/60">
            {messages.map((msg) => {
              const isUser = msg.role === 'user';
              return (
                <div key={msg.id} className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}>
                  <div
                    className={`max-w-[90%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed shadow-2xs ${
                      isUser
                        ? 'bg-[#086959] text-white rounded-br-sm'
                        : 'bg-card border border-border text-text rounded-bl-sm'
                    }`}
                  >
                    {isUser ? (
                      <p className="whitespace-pre-wrap">{msg.content}</p>
                    ) : (
                      <div className="space-y-1.5 [&_h3]:text-xs [&_h3]:font-bold [&_h3]:text-text [&_h3]:mb-1 [&_ul]:list-disc [&_ul]:pl-4 [&_ol]:list-decimal [&_ol]:pl-4 [&_pre]:my-2 [&_pre]:p-2.5 [&_pre]:rounded-lg [&_pre]:bg-[#0F172A] [&_pre]:text-slate-100 [&_pre]:overflow-x-auto [&_pre]:text-[11px] [&_code]:font-code [&_code]:px-1 [&_code]:py-0.5 [&_code]:rounded [&_code]:bg-primary/10 [&_code]:text-primary [&_pre_code]:bg-transparent [&_pre_code]:p-0 [&_pre_code]:text-inherit [&_blockquote]:border-l-2 [&_blockquote]:border-amber-500 [&_blockquote]:pl-2.5 [&_blockquote]:text-muted">
                        <ReactMarkdown remarkPlugins={[remarkGfm]}>{msg.content}</ReactMarkdown>
                      </div>
                    )}
                  </div>

                  {!isUser && msg.references && msg.references.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mt-1.5 max-w-[90%]">
                      {msg.references.map((ref) => (
                        <Link
                          key={`${msg.id}-${ref.href}-${ref.label}`}
                          href={ref.href}
                          onClick={() => setOpen(false)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-card border border-border hover:border-primary/40 text-[10px] font-semibold text-primary transition-colors"
                        >
                          <span>{ref.label}</span>
                          <ArrowUpRight className="h-3 w-3" />
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}

            {loading && (
              <div className="flex items-center gap-2 text-xs text-muted px-2 py-1">
                <Loader2 className="h-3.5 w-3.5 animate-spin text-primary" />
                <span>Checking curriculum &amp; diagnostics...</span>
              </div>
            )}
          </div>

          {/* Suggested Prompts */}
          <div className="px-3 py-2 border-t border-border bg-card flex gap-1.5 overflow-x-auto no-scrollbar shrink-0">
            {activeQuickPrompts.map((prompt) => (
              <button
                key={prompt}
                type="button"
                disabled={loading}
                onClick={() => void sendQuestion(prompt)}
                className="px-2.5 py-1 rounded-full border border-border bg-background hover:border-primary/40 hover:text-primary text-[11px] font-medium text-muted whitespace-nowrap transition-colors cursor-pointer shrink-0 disabled:opacity-50"
              >
                {prompt}
              </button>
            ))}
          </div>

          {/* Input Bar */}
          <form onSubmit={handleSubmit} className="p-3 border-t border-border bg-card flex items-center gap-2 shrink-0">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask any course, module, or code doubt..."
              className="flex-1 min-w-0 px-3.5 py-2.5 rounded-xl bg-background border border-border text-xs text-text placeholder:text-muted focus:outline-none focus:border-primary"
            />
            <button
              type="submit"
              disabled={!input.trim() || loading}
              aria-label="Send question"
              className="p-2.5 rounded-xl bg-[#086959] hover:bg-[#0A7C69] text-white transition-colors disabled:opacity-45 cursor-pointer shrink-0"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
