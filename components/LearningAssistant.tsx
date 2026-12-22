"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";
import {
  AlertCircle,
  ArrowUpRight,
  MessageCircle,
  MessageSquareText,
  RefreshCw,
  RotateCcw,
  SendHorizontal,
  Sparkles,
  X,
} from "lucide-react";

import AssistantMessageContent from "@/components/AssistantMessageContent";
import BrandLogo from "@/components/BrandLogo";
import { useCountry } from "@/components/CountryProvider";
import {
  formatPrice,
  getCountryName,
  getCountryPricing,
} from "@/data/countries";
import { generalWhatsAppUrl } from "@/data/whatsapp";

type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  content: string;
};

type ErrorState = {
  message: string;
  code?: string;
  failedPrompt: string;
};

const MAX_INPUT_CHARS = 1200;

const STARTER_PROMPTS = [
  "Compare SOC Analyst, Ethical Hacking, and Data Science & AI",
  "How does the 24-week ~7 hrs/week schedule work?",
  "What is the tuition for USA, UK, and India?",
  "Where can I download the syllabus brochures?",
];

function createMessageId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `msg-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export default function LearningAssistant() {
  const { country } = useCountry();
  const pathname = usePathname();

  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorState, setErrorState] = useState<ErrorState | null>(null);

  const launcherRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const hasOpenedRef = useRef(false);
  const shouldRestoreFocusRef = useRef(true);

  const countryName = getCountryName(country);
  const pricingTag = useMemo(() => {
    const pricing = getCountryPricing(country);
    return `${formatPrice(pricing.introductoryPrice, pricing.currency)} offer`;
  }, [country]);

  const closeAssistant = useCallback((restoreFocus = true) => {
    shouldRestoreFocusRef.current = restoreFocus;
    setIsOpen(false);
  }, []);

  // Scroll newest messages / typing / error indicator into view
  useEffect(() => {
    if (!isOpen) return;
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [isOpen, messages, isLoading, errorState]);

  // Move focus into assistant composer on open; restore focus to launcher on close
  useEffect(() => {
    if (isOpen) {
      hasOpenedRef.current = true;
      shouldRestoreFocusRef.current = true;
      const frame = window.requestAnimationFrame(() => {
        inputRef.current?.focus();
      });
      return () => window.cancelAnimationFrame(frame);
    }

    if (hasOpenedRef.current && shouldRestoreFocusRef.current) {
      const frame = window.requestAnimationFrame(() => {
        launcherRef.current?.focus();
      });
      return () => window.cancelAnimationFrame(frame);
    }
  }, [isOpen]);

  // Keyboard Escape-to-close + Tab containment inside open assistant dialog
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeAssistant(true);
        return;
      }

      if (event.key !== "Tab") return;
      const dialog = dialogRef.current;
      if (!dialog) return;

      const focusables = Array.from(
        dialog.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      ).filter((el) => el.offsetParent !== null);

      if (focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = document.activeElement;

      if (!dialog.contains(active)) {
        event.preventDefault();
        first.focus();
        return;
      }

      if (event.shiftKey && active === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, closeAssistant]);

  // Prevent background page scroll only when mobile full-width sheet overlay is open
  useEffect(() => {
    if (!isOpen) return;
    if (typeof window === "undefined" || window.innerWidth >= 640) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen]);

  const sendConversation = useCallback(
    async (nextMessages: ChatMessage[], rawPrompt: string) => {
      setIsLoading(true);
      setErrorState(null);

      try {
        const response = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            country,
            currentPath: pathname || "/",
            messages: nextMessages.map((m) => ({
              role: m.role,
              content: m.content,
            })),
          }),
        });

        let data: {
          success?: boolean;
          reply?: string;
          error?: string;
          code?: string;
        } = {};

        try {
          data = await response.json();
        } catch {
          data = {};
        }

        if (!response.ok || data.success !== true || !data.reply) {
          setErrorState({
            code: data.code,
            message:
              data.error ||
              "Unable to reach THS Learning Assistant right now. Please try again or contact us on WhatsApp.",
            failedPrompt: rawPrompt,
          });
          return;
        }

        const assistantMessage: ChatMessage = {
          id: createMessageId(),
          role: "assistant",
          content: data.reply,
        };

        setMessages((prev) => [...prev, assistantMessage]);
      } catch {
        setErrorState({
          code: "NETWORK_ERROR",
          message:
            "Connection interrupted before a response arrived. Check your internet connection and retry.",
          failedPrompt: rawPrompt,
        });
      } finally {
        setIsLoading(false);
      }
    },
    [country, pathname]
  );

  const handleSubmitPrompt = useCallback(
    async (promptText: string) => {
      const trimmed = promptText.trim();
      if (!trimmed || isLoading) return;

      const userMessage: ChatMessage = {
        id: createMessageId(),
        role: "user",
        content: trimmed,
      };

      // Replace an unrecovered failed user message cleanly if retrying/continuing, or append normally
      const baseHistory = messages;
      const updated = [...baseHistory, userMessage];

      setMessages(updated);
      setInput("");
      await sendConversation(updated, trimmed);
    },
    [isLoading, messages, sendConversation]
  );

  const handleFormSubmit = (event: FormEvent) => {
    event.preventDefault();
    void handleSubmitPrompt(input);
  };

  const handleTextareaKeyDown = (
    event: ReactKeyboardEvent<HTMLTextAreaElement>
  ) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      void handleSubmitPrompt(input);
    }
  };

  const handleRetry = useCallback(() => {
    if (!errorState || isLoading) return;

    const lastMessage = messages[messages.length - 1];
    if (
      lastMessage &&
      lastMessage.role === "user" &&
      lastMessage.content === errorState.failedPrompt
    ) {
      void sendConversation(messages, errorState.failedPrompt);
      return;
    }

    const retryMessage: ChatMessage = {
      id: createMessageId(),
      role: "user",
      content: errorState.failedPrompt,
    };
    const updated = [...messages, retryMessage];
    setMessages(updated);
    void sendConversation(updated, errorState.failedPrompt);
  }, [errorState, isLoading, messages, sendConversation]);

  const handleResetChat = () => {
    if (isLoading) return;
    setMessages([]);
    setErrorState(null);
    setInput("");
    inputRef.current?.focus();
  };

  return (
    <>
      {/* Launcher coordinated cleanly above StickyMobileCTA (<lg) and FloatingWhatsApp (lg+) */}
      <button
        ref={launcherRef}
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-hidden={isOpen}
        tabIndex={isOpen ? -1 : 0}
        aria-controls="ths-assistant-dialog"
        aria-label={
          isOpen
            ? "Close THS Learning Assistant chat"
            : "Open THS Learning Assistant AI chat"
        }
        className={`no-print fixed bottom-[78px] right-4 z-50 inline-flex min-h-[44px] max-w-[calc(100vw-2rem)] items-center gap-2.5 rounded-xl border border-guild-ivory/20 bg-guild-ink px-3.5 py-2.5 text-sm font-semibold text-guild-ivory shadow-editorial-lg transition-all duration-150 hover:bg-guild-ink-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-guild-teal-bright focus-visible:ring-offset-2 focus-visible:ring-offset-guild-ivory print:hidden sm:right-6 lg:bottom-[80px] ${
          isOpen ? "pointer-events-none opacity-0" : "opacity-100"
        }`}
      >
        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-guild-teal/25 text-guild-teal-bright">
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
        </span>
        <span className="whitespace-nowrap sm:hidden">Ask THS AI</span>
        <span className="hidden whitespace-nowrap sm:inline">
          THS Learning Assistant
        </span>
      </button>

      {isOpen && (
        <>
          {/* Mobile sheet backdrop (<640px) */}
          <div
            aria-hidden="true"
            onClick={() => closeAssistant(true)}
            className="fixed inset-0 z-[60] bg-guild-ink/45 backdrop-blur-[2px] sm:hidden"
          />

          <div
            ref={dialogRef}
            id="ths-assistant-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="ths-assistant-title"
            className="fixed inset-x-0 bottom-0 z-[60] flex max-h-[86dvh] flex-col overflow-hidden rounded-t-2xl border-t border-guild-rule bg-guild-ivory shadow-editorial-lg sm:inset-x-auto sm:bottom-[78px] sm:right-6 sm:h-[min(560px,calc(100dvh-104px))] sm:max-h-[calc(100dvh-104px)] sm:w-[410px] sm:max-w-[calc(100vw-3rem)] sm:rounded-2xl sm:border lg:bottom-[80px]"
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-3 border-b border-guild-rule-dark bg-guild-ink px-4 py-3 text-guild-ivory">
              <div className="flex min-w-0 items-center gap-2.5">
                <BrandLogo variant="dark" size="sm" />
                <div className="min-w-0">
                  <h2
                    id="ths-assistant-title"
                    className="truncate font-display text-[15px] font-semibold leading-tight text-guild-ivory"
                  >
                    THS Learning Assistant
                  </h2>
                  <p
                    className="mt-0.5 truncate font-mono text-[10.5px] uppercase tracking-[0.1em] text-guild-teal-bright"
                    title={`${countryName} (${pricingTag})`}
                  >
                    AI Guide · {country} · {pricingTag}
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-1">
                {messages.length > 0 && (
                  <button
                    type="button"
                    onClick={handleResetChat}
                    disabled={isLoading}
                    aria-label="Start a new conversation"
                    title="New conversation"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-guild-rule-dark bg-guild-ivory/5 text-guild-ivory/80 transition-colors hover:bg-guild-ivory/15 hover:text-guild-ivory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-guild-teal-bright disabled:opacity-40"
                  >
                    <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => closeAssistant(true)}
                  aria-label="Close THS Learning Assistant"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-guild-rule-dark bg-guild-ivory/5 text-guild-ivory transition-colors hover:bg-guild-ivory/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-guild-teal-bright"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* AI Grounding Disclosure */}
            <div className="border-b border-guild-rule bg-guild-sand/70 px-4 py-2 text-[11px] leading-4 text-guild-slate">
              AI-powered assistant grounded in published THS program &amp;
              pricing pages. Confirm final enrollment terms in writing before
              payment.
            </div>

            {/* Message Thread */}
            <div
              className="flex-1 space-y-4 overflow-y-auto px-4 py-4"
              aria-live="polite"
            >
              {messages.length === 0 ? (
                <div className="space-y-4">
                  <div className="rounded-xl border border-guild-rule bg-guild-vellum p-4 shadow-sm">
                    <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-guild-teal">
                      <MessageSquareText
                        className="h-3.5 w-3.5"
                        aria-hidden="true"
                      />
                      <span>Admissions &amp; Curriculum Guide</span>
                    </div>
                    <p className="mt-2 font-display text-base font-semibold text-guild-ink">
                      How can I help you compare our six-month bootcamps?
                    </p>
                    <p className="mt-1.5 text-xs leading-5 text-guild-slate">
                      Ask about SOC Analyst &amp; Cyber Defense, Ethical Hacking
                      &amp; Pentesting, or Data Science &amp; AI — weekly
                      syllabus, labs, brochures, tuition, or how to enroll.
                    </p>
                  </div>

                  <div>
                    <p className="mb-2 font-mono text-[10.5px] uppercase tracking-[0.12em] text-guild-slate">
                      Suggested Questions
                    </p>
                    <div className="grid gap-2">
                      {STARTER_PROMPTS.map((prompt) => (
                        <button
                          key={prompt}
                          type="button"
                          onClick={() => void handleSubmitPrompt(prompt)}
                          disabled={isLoading}
                          className="min-h-[42px] rounded-lg border border-guild-rule bg-guild-vellum px-3.5 py-2 text-left text-xs font-medium text-guild-ink transition-colors hover:border-guild-cobalt/45 hover:bg-guild-cobalt-soft/35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-guild-cobalt disabled:opacity-50"
                        >
                          {prompt}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={
                      msg.role === "user"
                        ? "flex justify-end"
                        : "flex justify-start"
                    }
                  >
                    {msg.role === "user" ? (
                      <div className="max-w-[85%] whitespace-pre-wrap break-words rounded-2xl rounded-br-sm bg-guild-cobalt px-3.5 py-2.5 text-[13.5px] leading-relaxed text-white shadow-sm">
                        {msg.content}
                      </div>
                    ) : (
                      <div className="max-w-[94%] rounded-2xl rounded-bl-sm border border-guild-rule bg-guild-vellum px-3.5 py-3 shadow-sm">
                        <p className="mb-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-guild-teal">
                          THS Learning Assistant · AI
                        </p>
                        <AssistantMessageContent
                          content={msg.content}
                          onNavigate={() => closeAssistant(false)}
                        />
                      </div>
                    )}
                  </div>
                ))
              )}

              {isLoading && (
                <div
                  className="flex justify-start"
                  role="status"
                  aria-label="THS Learning Assistant is typing"
                >
                  <div className="inline-flex items-center gap-2.5 rounded-2xl rounded-bl-sm border border-guild-rule bg-guild-vellum px-3.5 py-2.5 text-xs font-medium text-guild-slate shadow-sm">
                    <span className="flex items-center gap-1" aria-hidden="true">
                      <span className="h-1.5 w-1.5 rounded-full bg-guild-teal motion-safe:animate-pulse" />
                      <span className="h-1.5 w-1.5 rounded-full bg-guild-teal motion-safe:animate-pulse [animation-delay:150ms]" />
                      <span className="h-1.5 w-1.5 rounded-full bg-guild-teal motion-safe:animate-pulse [animation-delay:300ms]" />
                    </span>
                    <span>Drafting answer from THS program guide…</span>
                  </div>
                </div>
              )}

              {errorState && (
                <div
                  role="alert"
                  className="rounded-xl border border-amber-300 bg-amber-50 p-3.5 text-xs leading-5 text-amber-950"
                >
                  <div className="flex items-start gap-2">
                    <AlertCircle
                      className="mt-0.5 h-4 w-4 shrink-0 text-amber-800"
                      aria-hidden="true"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold">Assistant notice</p>
                      <p className="mt-1">{errorState.message}</p>
                      <div className="mt-3 flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={handleRetry}
                          disabled={isLoading}
                          className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-amber-400 bg-white px-3 py-1.5 text-xs font-semibold text-amber-950 transition-colors hover:bg-amber-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-guild-cobalt disabled:opacity-50"
                        >
                          <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                          Retry
                        </button>
                        <Link
                          href="/enroll?intent=consultation"
                          onClick={() => closeAssistant(false)}
                          className="inline-flex min-h-[36px] items-center gap-1 rounded-lg bg-guild-cobalt px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-guild-cobalt-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-guild-cobalt"
                        >
                          Book Consultation
                        </Link>
                        <a
                          href={generalWhatsAppUrl()}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[36px] items-center gap-1 rounded-lg border border-guild-teal/30 bg-guild-teal px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#0B5E57]"
                        >
                          <MessageCircle
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                          WhatsApp
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Footer links + Composer */}
            <div className="border-t border-guild-rule bg-guild-vellum px-4 pb-3 pt-2.5">
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-[11px] font-medium text-guild-slate">
                <div className="flex flex-wrap items-center gap-3">
                  <Link
                    href="/programs"
                    onClick={() => closeAssistant(false)}
                    className="inline-flex items-center gap-0.5 text-guild-cobalt hover:underline"
                  >
                    Programs
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/enroll?intent=consultation"
                    onClick={() => closeAssistant(false)}
                    className="inline-flex items-center gap-0.5 text-guild-cobalt hover:underline"
                  >
                    Enroll / Consult
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </Link>
                  <a
                    href={generalWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-guild-teal hover:underline"
                  >
                    <MessageCircle className="h-3 w-3" aria-hidden="true" />
                    WhatsApp
                  </a>
                </div>
                {input.length > 900 && (
                  <span
                    className={`font-mono tabular-nums ${
                      input.length >= MAX_INPUT_CHARS
                        ? "text-amber-800"
                        : "text-guild-muted"
                    }`}
                  >
                    {input.length}/{MAX_INPUT_CHARS}
                  </span>
                )}
              </div>

              <form onSubmit={handleFormSubmit} className="flex items-end gap-2">
                <label htmlFor="ths-assistant-input" className="sr-only">
                  Ask THS Learning Assistant a question
                </label>
                <textarea
                  ref={inputRef}
                  id="ths-assistant-input"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleTextareaKeyDown}
                  maxLength={MAX_INPUT_CHARS}
                  rows={2}
                  disabled={isLoading}
                  placeholder="Ask about programs, curriculum, pricing, or enrollment…"
                  className="min-h-[44px] flex-1 resize-none rounded-xl border border-guild-rule bg-guild-ivory px-3 py-2 text-sm text-guild-ink placeholder:text-guild-slate/75 focus:border-guild-cobalt focus:outline-none focus:ring-2 focus:ring-guild-cobalt/20 disabled:opacity-60"
                />
                <button
                  type="submit"
                  disabled={isLoading || input.trim().length === 0}
                  aria-label="Send message"
                  className="inline-flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-xl bg-guild-cobalt text-white transition-colors hover:bg-guild-cobalt-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-guild-cobalt focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:bg-guild-muted/40"
                >
                  <SendHorizontal className="h-4 w-4" aria-hidden="true" />
                </button>
              </form>
            </div>
          </div>
        </>
      )}
    </>
  );
}
