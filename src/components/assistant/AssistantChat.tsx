"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import CollaborationFormCard from "./CollaborationFormCard";
import MessageContent from "./MessageContent";
import {
  COLLABORATION_AUTO_USER_MESSAGE,
  COLLABORATION_UNDER_DEVELOPMENT_MESSAGE,
  detectsCollaborationIntent,
  getCollaborationTypeLabel,
  getContactPreferenceLabel,
  type CollaborationSubmissionRecord,
} from "@/lib/collaboration";
import {
  DEFAULT_DAILY_MESSAGE_LIMIT,
  DAILY_MESSAGE_STORAGE_KEY,
  getRemainingMessages,
  incrementDailyUsage,
  readDailyUsage,
} from "@/lib/ai/daily-limit";
import type {
  AssistantApiErrorResponse,
  AssistantApiSuccessResponse,
  AssistantStarterPrompt,
  ChatMessage,
} from "@/lib/ai/types";

type DisplayMessage = ChatMessage & {
  id: string;
  kind?: "text" | "collaboration-form" | "collaboration-confirmed" | "collaboration-contact";
  collaborationSubmission?: CollaborationSubmissionRecord;
  collaborationCancelled?: boolean;
};

type AssistantChatProps = {
  starterPrompts: readonly AssistantStarterPrompt[];
  maxMessageLength: number;
  dailyMessageLimit?: number;
};

const DAILY_LIMIT_REACHED_MESSAGE =
  "سهمیه روزانه شما (۸ پیام در روز) به پایان رسیده است. لطفاً فردا دوباره مراجعه کنید.";

const INITIAL_WELCOME_CONTENT = [
  "**سلام! چطور می‌تونم کمکت کنم؟**",
  "من دستیار هوشمند محمد پردل هستم. می‌تونی درباره مهارت‌ها، تجربه‌ها، پروژه‌ها و زمینه‌های فعالیتش از من سؤال بپرسی.",
].join("\n\n");

const QUICK_SUGGESTIONS = [
  {
    id: "who-is-mohammad",
    label: "محمد پردل کیست؟",
    prompt: "محمد پردل کیست و روی چه حوزه‌هایی تمرکز دارد؟",
  },
  {
    id: "collaboration",
    label: "ایده یا نیازتان را مطرح کنید",
    prompt: "چطور می‌توانم درباره ایده یا نیاز نرم‌افزاری‌ام با محمد صحبت کنم؟",
  },
] as const;

function createMessageId(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export default function AssistantChat({
  maxMessageLength,
  dailyMessageLimit = DEFAULT_DAILY_MESSAGE_LIMIT,
}: AssistantChatProps) {
  const searchParams = useSearchParams();
  const intentParam = searchParams.get("intent");

  const [messages, setMessages] = useState<DisplayMessage[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<{ message: string; code?: string } | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [dailyUsedCount, setDailyUsedCount] = useState<number | null>(null);

  const endRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const autoIntentHandledRef = useRef(false);
  const [pendingAction, setPendingAction] = useState<
    | { type: "show-contact" }
    | { type: "confirm"; record: CollaborationSubmissionRecord }
    | null
  >(null);
  const hasStarted = messages.length > 0;
  const isUsageReady = dailyUsedCount !== null;
  const remainingMessages = isUsageReady
    ? getRemainingMessages(dailyUsedCount, dailyMessageLimit)
    : dailyMessageLimit;
  const isQuotaReached = isUsageReady && remainingMessages <= 0;

  useEffect(() => {
    const syncUsage = () => {
      setDailyUsedCount(readDailyUsage().count);
    };

    syncUsage();

    const handleStorage = (event: StorageEvent) => {
      if (event.key === DAILY_MESSAGE_STORAGE_KEY || event.key === null) {
        syncUsage();
      }
    };

    window.addEventListener("storage", handleStorage);
    return () => {
      window.removeEventListener("storage", handleStorage);
    };
  }, []);

  useEffect(() => {
    if (!pendingAction) return;

    const delay = pendingAction.type === "show-contact" ? 650 : 520;
    const timer = window.setTimeout(() => {
      if (pendingAction.type === "show-contact") {
        setMessages((prev) => [
          ...prev,
          {
            id: createMessageId("collab-contact"),
            role: "model",
            content: COLLABORATION_UNDER_DEVELOPMENT_MESSAGE,
            kind: "collaboration-contact",
          },
        ]);
      } else {
        const { record } = pendingAction;
        const channelLabel = getContactPreferenceLabel(record.contactPreference);
        const typeLabel = getCollaborationTypeLabel(record.collaborationType);
        const confirmationText = [
          `**ممنون از شما، ${record.fullName} عزیز!**`,
          `درخواست شما با موضوع **«${typeLabel}»** و کد پیگیری \`${record.referenceCode}\` با موفقیت ثبت شد.`,
          `اطلاعات ارسالی شما بررسی خواهد شد و **پس از بررسی از طریق ${channelLabel} با شما تماس گرفته خواهد شد.**`,
          "اگر در این بین سؤالی درباره پروژه‌ها، مهارت‌ها یا روند کاری محمد پردل داری، همین‌جا از من بپرس.",
        ].join("\n\n");

        setMessages((prev) => [
          ...prev,
          {
            id: createMessageId("collab-done"),
            role: "model",
            content: confirmationText,
            kind: "collaboration-confirmed",
            collaborationSubmission: record,
          },
        ]);
      }

      setIsLoading(false);
      setPendingAction(null);
    }, delay);

    return () => {
      window.clearTimeout(timer);
    };
  }, [pendingAction]);

  useEffect(() => {
    if (!hasStarted && !isLoading) return;
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, isLoading, hasStarted]);

  const startCollaborationFlow = useCallback(
    (userText: string = COLLABORATION_AUTO_USER_MESSAGE) => {
      const cleanText = userText.trim().slice(0, maxMessageLength);
      if (!cleanText) return;

      const userMessage: DisplayMessage = {
        id: createMessageId("user"),
        role: "user",
        content: cleanText,
        kind: "text",
      };

      setMessages((prev) => [...prev, userMessage]);
      setInput("");
      setError(null);
      setIsLoading(true);
      setPendingAction({ type: "show-contact" });

      if (textareaRef.current) {
        textareaRef.current.style.height = "auto";
      }
    },
    [maxMessageLength]
  );

  // Auto-send collaboration request when user enters via ?intent=collaborate
  useEffect(() => {
    if (intentParam !== "collaborate") {
      autoIntentHandledRef.current = false;
      return;
    }

    if (autoIntentHandledRef.current) return;
    autoIntentHandledRef.current = true;

    // Clean the query param so manual refresh doesn't re-trigger the auto message
    if (typeof window !== "undefined") {
      window.history.replaceState(null, "", "/assistant");
    }

    startCollaborationFlow(COLLABORATION_AUTO_USER_MESSAGE);
  }, [intentParam, startCollaborationFlow]);

  const handleCollaborationSubmitted = (
    formMessageId: string,
    record: CollaborationSubmissionRecord
  ) => {
    setMessages((prev) =>
      prev.map((msg) =>
        msg.id === formMessageId
          ? { ...msg, collaborationSubmission: record }
          : msg
      )
    );
    setError(null);
    setIsLoading(true);
    setPendingAction({ type: "confirm", record });
  };

  const handleCollaborationCancelled = (formMessageId: string) => {
    setMessages((prev) =>
      prev.map((msg) =>
        msg.id === formMessageId ? { ...msg, collaborationCancelled: true } : msg
      )
    );
  };

  const resizeTextarea = (el: HTMLTextAreaElement | null) => {
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 168)}px`;
  };

  const sendMessage = async (rawText: string) => {
    const text = rawText.trim();
    if (!text || isLoading) return;

    // Open the interactive in-chat collaboration form when the user explicitly asks to collaborate
    const hasOpenForm = messages.some(
      (m) =>
        m.kind === "collaboration-form" &&
        !m.collaborationSubmission &&
        !m.collaborationCancelled
    );
    if (!hasOpenForm && detectsCollaborationIntent(text)) {
      startCollaborationFlow(text);
      return;
    }

    // Check the latest localStorage count before sending (resets automatically on new date)
    const latestUsage = readDailyUsage();
    setDailyUsedCount(latestUsage.count);
    if (latestUsage.count >= dailyMessageLimit) {
      setError({
        message: DAILY_LIMIT_REACHED_MESSAGE,
        code: "DAILY_LIMIT_REACHED",
      });
      return;
    }

    const userMessage: DisplayMessage = {
      id: createMessageId("user"),
      role: "user",
      content: text.slice(0, maxMessageLength),
      kind: "text",
    };

    const nextHistory = [...messages, userMessage];
    setMessages(nextHistory);
    setInput("");
    setError(null);
    setIsLoading(true);

    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
    }

    const apiPayload: ChatMessage[] = nextHistory.map(({ role, content }) => ({
      role,
      content,
    }));

    try {
      const response = await fetch("/api/assistant", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ messages: apiPayload }),
      });

      const data = (await response.json()) as Partial<
        AssistantApiSuccessResponse & AssistantApiErrorResponse
      >;

      if (!response.ok || !data.reply) {
        setError({
          message:
            data.error ??
            "در دریافت پاسخ خطایی رخ داد. لطفاً لحظاتی دیگر دوباره تلاش کنید.",
          code: data.code,
        });
        return;
      }

      const updatedUsage = incrementDailyUsage();
      setDailyUsedCount(updatedUsage.count);

      setMessages((prev) => [
        ...prev,
        {
          id: createMessageId("model"),
          role: "model",
          content: data.reply as string,
        },
      ]);
    } catch {
      setError({
        message: "اتصال به سرور برقرار نشد. لطفاً اینترنت خود را بررسی کرده و دوباره تلاش کنید.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void sendMessage(input);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      void sendMessage(input);
    }
  };

  const handleReset = () => {
    if (isLoading) return;
    setPendingAction(null);
    setMessages([]);
    setInput("");
    setError(null);
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.focus();
    }
  };

  const handleCopy = async (id: string, content: string) => {
    try {
      await navigator.clipboard.writeText(content);
      setCopiedId(id);
      window.setTimeout(() => {
        setCopiedId((current) => (current === id ? null : current));
      }, 1800);
    } catch {
      // Ignore clipboard errors silently.
    }
  };

  const remainingChars = maxMessageLength - input.length;

  return (
    <section
      aria-label="گفتگو با دستیار هوشمند محمد پردل"
      className="relative isolate flex min-h-dvh flex-col overflow-x-clip"
    >
      {/* Gemini-style animated gradient background — visible only while thinking */}
      <div
        aria-hidden="true"
        className={`assistant-thinking-bg pointer-events-none fixed inset-0 -z-10 transition-opacity duration-500 ease-out ${
          isLoading ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Conversation Stream: unified vertical RTL column */}
      <div className="mx-auto flex w-full max-w-[780px] flex-1 flex-col px-3.5 pt-[calc(4.75rem+env(safe-area-inset-top))] pb-36 sm:px-5 sm:pt-24 sm:pb-40 md:px-8 md:pt-28 md:pb-48">
        {/* Subtle top bar when conversation is active */}
        {hasStarted && (
          <div className="mb-5 flex items-center justify-between gap-2 border-b border-white/[0.06] pb-2.5 sm:mb-7 sm:pb-3.5 md:mb-8">
            <div className="flex min-w-0 items-center gap-2 sm:gap-2.5">
              <div className="relative h-5 w-5 shrink-0 overflow-hidden rounded-full border border-white/[0.12] bg-[#0e161f] sm:h-6 sm:w-6">
                <Image
                  src="/images/Gemini_Generated_Image_d1947ebb3cd5810c.webp"
                  alt=""
                  fill
                  sizes="(max-width: 639px) 20px, 24px"
                  className="object-cover object-[50%_26%]"
                />
              </div>
              <span className="truncate text-[12px] font-medium text-[#a7bac5] sm:text-[13px]">
                دستیار هوشمند محمد پردل
              </span>
            </div>

            <button
              type="button"
              onClick={handleReset}
              disabled={isLoading}
              className="inline-flex h-7 shrink-0 items-center gap-1 rounded-full border border-white/[0.08] bg-white/[0.025] px-2.5 text-[11px] font-medium text-[#b3c5cf] transition-colors hover:border-white/[0.18] hover:bg-white/[0.06] hover:text-[#eef4f7] disabled:cursor-not-allowed disabled:opacity-45 sm:h-8 sm:gap-1.5 sm:px-3 sm:text-[12px]"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-3 w-3 sm:h-3.5 sm:w-3.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 5v14" />
                <path d="M5 12h14" />
              </svg>
              <span>گفتگوی جدید</span>
            </button>
          </div>
        )}

        {/* Messages List: all messages stacked naturally beneath one another */}
        <div
          role="log"
          aria-live="polite"
          aria-relevant="additions"
          className="flex flex-col gap-4.5 sm:gap-5.5 md:gap-7"
        >
          {/* Initial AI Welcome Message */}
          <div className="flex w-full items-start gap-2.5 sm:gap-3 md:gap-3.5">
            <div
              aria-hidden="true"
              className="relative mt-0.5 h-6 w-6 shrink-0 overflow-hidden rounded-full border border-white/[0.12] bg-[#0e161f] md:mt-1 md:h-7 md:w-7"
            >
              <Image
                src="/images/Gemini_Generated_Image_d1947ebb3cd5810c.webp"
                alt=""
                fill
                sizes="(max-width: 767px) 24px, 28px"
                priority
                className="object-cover object-[50%_26%]"
              />
            </div>

            <div className="min-w-0 flex-1 text-right">
              <MessageContent content={INITIAL_WELCOME_CONTENT} />

              {/* Two compact suggested questions right under the initial AI message */}
              {!hasStarted && (
                <div className="mt-3.5 flex flex-wrap items-center gap-1.5 sm:mt-4 sm:gap-2">
                  {QUICK_SUGGESTIONS.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      disabled={isLoading || (item.id !== "collaboration" && isQuotaReached)}
                      onClick={() => {
                        if (item.id === "collaboration") {
                          startCollaborationFlow(COLLABORATION_AUTO_USER_MESSAGE);
                        } else {
                          void sendMessage(item.prompt);
                        }
                      }}
                      className="rounded-full border border-white/[0.1] bg-[#0f1720] px-3 py-1.5 text-[11.5px] font-medium leading-5 text-[#d3e1e8] transition-all duration-200 hover:border-[#34dbe6]/40 hover:bg-[#14202b] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#34dbe6]/60 disabled:cursor-not-allowed disabled:opacity-45 sm:px-4 sm:py-2 sm:text-[13px]"
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {messages.map((message) => {
            const isUser = message.role === "user";

            if (isUser) {
              /* User message — stacked in the same column with clear subtle surface */
              return (
                <div
                  key={message.id}
                  className="flex w-full items-start gap-2.5 sm:gap-3 md:gap-3.5"
                >
                  <div
                    aria-hidden="true"
                    className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-white/[0.1] bg-[#162330] text-[#b9dce4] md:mt-1 md:h-7 md:w-7"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      className="h-3 w-3 md:h-3.5 md:w-3.5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <circle cx="12" cy="8" r="4" />
                      <path d="M5 20a7 7 0 0 1 14 0" />
                    </svg>
                  </div>

                  <div className="w-fit max-w-[88%] rounded-[18px] border border-[#34dbe6]/30 bg-gradient-to-br from-[#123340]/95 via-[#0f2833]/95 to-[#0d2029]/95 px-3.5 py-2 text-right text-[0.875rem] leading-[1.72] text-[#f1f9fb] shadow-[0_10px_28px_-18px_rgba(52,219,230,0.45)] sm:rounded-2xl sm:px-4 sm:py-2.5 sm:text-[0.91rem] sm:leading-[1.78] md:max-w-[82%] md:px-4.5 md:py-3 md:text-[0.95rem] md:leading-[1.82]">
                    <p className="whitespace-pre-wrap break-words">
                      {message.content}
                    </p>
                  </div>
                </div>
              );
            }

            /* AI response — stacked directly beneath in the same column */
            return (
              <div
                key={message.id}
                className="group flex w-full items-start gap-2.5 sm:gap-3 md:gap-3.5"
              >
                <div
                  aria-hidden="true"
                  className="relative mt-0.5 h-6 w-6 shrink-0 overflow-hidden rounded-full border border-white/[0.12] bg-[#0e161f] md:mt-1 md:h-7 md:w-7"
                >
                  <Image
                    src="/images/Gemini_Generated_Image_d1947ebb3cd5810c.webp"
                    alt=""
                    fill
                    sizes="(max-width: 767px) 24px, 28px"
                    className="object-cover object-[50%_26%]"
                  />
                </div>

                <div className="min-w-0 flex-1 text-right">
                  <MessageContent content={message.content} />

                  {message.kind === "collaboration-contact" && (
                    <div className="mt-3.5 flex flex-wrap items-center gap-1.5 sm:mt-4 sm:gap-2">
                      <Link
                        href="/contact"
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#34dbe6]/35 bg-[#34dbe6]/[0.08] px-3 py-1.5 text-[11.5px] font-medium leading-5 text-[#d8f3f7] transition-all duration-200 hover:border-[#34dbe6]/60 hover:bg-[#34dbe6]/[0.16] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#34dbe6]/60 sm:gap-2 sm:px-4 sm:py-2 sm:text-[13px]"
                      >
                        <span>رفتن به بخش تماس</span>
                        <svg
                          viewBox="0 0 24 24"
                          className="h-3 w-3 sm:h-3.5 sm:w-3.5"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M19 12H5" />
                          <path d="m12 19-7-7 7-7" />
                        </svg>
                      </Link>
                      <button
                        type="button"
                        disabled={isLoading || isQuotaReached}
                        onClick={() =>
                          void sendMessage(
                            "محمد پردل کیست و روی چه حوزه‌هایی تمرکز دارد؟"
                          )
                        }
                        className="rounded-full border border-white/[0.1] bg-[#0f1720] px-3 py-1.5 text-[11.5px] font-medium leading-5 text-[#d3e1e8] transition-all duration-200 hover:border-[#34dbe6]/40 hover:bg-[#14202b] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#34dbe6]/60 disabled:cursor-not-allowed disabled:opacity-50 sm:px-4 sm:py-2 sm:text-[13px]"
                      >
                        آشنایی بیشتر با محمد پردل
                      </button>
                    </div>
                  )}

                  {message.kind === "collaboration-form" && (
                    <CollaborationFormCard
                      initialSubmitted={message.collaborationSubmission}
                      cancelled={message.collaborationCancelled}
                      onSubmitted={(record) =>
                        handleCollaborationSubmitted(message.id, record)
                      }
                      onCancel={() => handleCollaborationCancelled(message.id)}
                    />
                  )}

                  {message.kind === "collaboration-confirmed" && (() => {
                    const submitted = message.collaborationSubmission;
                    const ideaReviewPrompt = submitted
                      ? [
                          "بر اساس اطلاعاتی که در فرم همکاری ثبت کردم، لطفاً یک بررسی اجمالی و حرفه‌ای از ایده من ارائه بده.",
                          `موضوع: ${getCollaborationTypeLabel(submitted.collaborationType)}`,
                          `توضیحات ایده: ${submitted.description}`,
                          "",
                          "لطفاً پاسخ را ساختاریافته و کوتاه بر اساس مراحل استاندارد مهندسی نرم‌افزار بنویس:",
                          "۱) ارزیابی اولیه و امکان‌سنجی پروژه (نقاط قوت، چالش‌ها یا ریسک‌های احتمالی)",
                          "۲) تحلیل نیازمندی‌ها و تعریف نسخه اولیه (MVP)",
                          "۳) طراحی معماری فنی و تجربه کاربری (UI/UX)",
                          "۴) توسعه فازبندی‌شده، تست و تضمین کیفیت",
                          "۵) استقرار، بازخورد و نگهداری",
                          "در پایان نیز یک نظر تخصصی کوتاه و مشخص دقیقاً درباره همین ایده‌ای که ثبت کردم بده.",
                        ].join("\n")
                      : "لطفاً یک بررسی اجمالی و حرفه‌ای از ایده من بر اساس مراحل استاندارد مهندسی نرم‌افزار (از ارزیابی اولیه و امکان‌سنجی تا تحلیل نیازمندی‌ها، طراحی، توسعه و استقرار) ارائه بده و در پایان نظر کوتاهی درباره پروژه مطرح کن.";

                    const aboutMohammadPrompt =
                      "محمد پردل کیست، مهارت‌ها و تجربه‌های کلیدی‌اش چیست و معمولاً چه روندی برای اجرای پروژه‌ها و همکاری با کارفرماها دارد؟";

                    return (
                      <div className="mt-3.5 flex flex-wrap items-center gap-1.5 sm:mt-4 sm:gap-2">
                        <button
                          type="button"
                          disabled={isLoading || isQuotaReached}
                          onClick={() => void sendMessage(ideaReviewPrompt)}
                          className="rounded-full border border-[#34dbe6]/35 bg-[#34dbe6]/[0.08] px-3 py-1.5 text-[11.5px] font-medium leading-5 text-[#d8f3f7] transition-all duration-200 hover:border-[#34dbe6]/60 hover:bg-[#34dbe6]/[0.16] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#34dbe6]/60 disabled:cursor-not-allowed disabled:opacity-50 sm:px-4 sm:py-2 sm:text-[13px]"
                        >
                          بررسی اجمالی ایده شما
                        </button>
                        <button
                          type="button"
                          disabled={isLoading || isQuotaReached}
                          onClick={() => void sendMessage(aboutMohammadPrompt)}
                          className="rounded-full border border-white/[0.1] bg-[#0f1720] px-3 py-1.5 text-[11.5px] font-medium leading-5 text-[#d3e1e8] transition-all duration-200 hover:border-[#34dbe6]/40 hover:bg-[#14202b] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#34dbe6]/60 disabled:cursor-not-allowed disabled:opacity-50 sm:px-4 sm:py-2 sm:text-[13px]"
                        >
                          محمد پردل کیست و چه مهارت‌هایی دارد؟
                        </button>
                      </div>
                    );
                  })()}

                  {message.kind !== "collaboration-form" && (
                    <div className="mt-1.5 flex items-center justify-start sm:mt-2.5">
                      <button
                        type="button"
                        onClick={() => void handleCopy(message.id, message.content)}
                        className="inline-flex items-center gap-1 rounded-md px-1.5 py-1 text-[11px] text-[#7f95a2] transition-all duration-150 hover:bg-white/[0.05] hover:text-[#dce7ec] sm:gap-1.5 sm:px-2 sm:text-[11.5px] md:opacity-0 md:focus-visible:opacity-100 md:group-hover:opacity-100"
                      >
                        {copiedId === message.id ? (
                          <>
                            <svg
                              viewBox="0 0 24 24"
                              className="h-3.5 w-3.5 text-[#34dbe6]"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              aria-hidden="true"
                            >
                              <path d="M20 6 9 17l-5-5" />
                            </svg>
                            <span className="text-[#8fcad6]">کپی شد</span>
                          </>
                        ) : (
                          <>
                            <svg
                              viewBox="0 0 24 24"
                              className="h-3.5 w-3.5"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="1.75"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              aria-hidden="true"
                            >
                              <rect x="9" y="9" width="13" height="13" rx="2" />
                              <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                            </svg>
                            <span>کپی پاسخ</span>
                          </>
                        )}
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}

          {/* Loading Indicator — stacked beneath the user's question */}
          {isLoading && (
            <div className="flex w-full items-start gap-2.5 sm:gap-3 md:gap-3.5">
              <div
                aria-hidden="true"
                className="relative mt-0.5 h-6 w-6 shrink-0 overflow-hidden rounded-full border border-[#34dbe6]/45 bg-[#0e161f] shadow-[0_0_16px_rgba(52,219,230,0.25)] md:h-7 md:w-7"
              >
                <Image
                  src="/images/Gemini_Generated_Image_d1947ebb3cd5810c.webp"
                  alt=""
                  fill
                  sizes="(max-width: 767px) 24px, 28px"
                  className="object-cover object-[50%_26%]"
                />
              </div>
              <div
                className="flex items-center gap-2 pt-0.5 text-[0.84rem] text-[#9ec6d3] md:pt-1.5 md:text-[0.9rem]"
                aria-label="در حال آماده‌سازی پاسخ"
              >
                <span className="flex items-center gap-1" aria-hidden="true">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#34dbe6]" />
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#5ec3db] [animation-delay:160ms]" />
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#8fcad6] [animation-delay:320ms]" />
                </span>
                <span>در حال فکر کردن...</span>
              </div>
            </div>
          )}

          {/* Error Notice */}
          {error && (
            <div className="flex w-full items-start gap-0 md:gap-3.5">
              <div
                role="alert"
                className="flex-1 rounded-xl border border-amber-400/20 bg-amber-500/[0.08] px-3.5 py-2.5 text-right text-[12px] leading-5.5 text-amber-100 sm:px-4 sm:py-3 sm:text-[13px] sm:leading-6 md:mr-[42px]"
              >
                <p>{error.message}</p>
                {error.code === "MISSING_API_KEY" && (
                  <p className="mt-1 text-amber-200/80">
                    برای فعال‌سازی دستیار، متغیر{" "}
                    <code dir="ltr" className="rounded bg-black/25 px-1 font-mono text-[12px]">
                      AI_API_KEY
                    </code>{" "}
                    یا{" "}
                    <code dir="ltr" className="rounded bg-black/25 px-1 font-mono text-[12px]">
                      GEMINI_API_KEY
                    </code>{" "}
                    را در فایل{" "}
                    <code dir="ltr" className="rounded bg-black/25 px-1 font-mono text-[12px]">
                      .env.local
                    </code>{" "}
                    تنظیم کرده و سرور را مجدداً اجرا کنید.
                  </p>
                )}
              </div>
            </div>
          )}

          <div ref={endRef} />
        </div>
      </div>

      {/* Fixed Bottom Composer with subtle Gemini-style animated gradient border when thinking */}
      <div className="pointer-events-none fixed inset-x-0 bottom-0 z-30 bg-gradient-to-t from-[#0a1016] via-[#0a1016]/94 via-70% to-transparent pt-6 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:pt-8 sm:pb-[max(1rem,env(safe-area-inset-bottom))]">
        <div className="pointer-events-auto mx-auto w-full max-w-[780px] px-3.5 sm:px-5 md:px-8">
          {isQuotaReached && (
            <div
              role="status"
              className="mb-2 rounded-xl border border-amber-400/25 bg-amber-500/[0.08] px-3 py-2 text-center text-[11.5px] leading-5 text-amber-100 sm:mb-2.5 sm:px-3.5 sm:py-2.5 sm:text-[12.5px]"
            >
              {DAILY_LIMIT_REACHED_MESSAGE}
            </div>
          )}
          <form onSubmit={handleSubmit}>
            <div
              className={`rounded-[21px] p-px transition-all duration-500 sm:rounded-[23px] ${
                isLoading
                  ? "assistant-thinking-composer"
                  : "bg-white/[0.11] focus-within:bg-[#34dbe6]/40"
              }`}
            >
              <div className="flex items-end gap-2 rounded-[20px] bg-[#101822] px-2.5 py-2 shadow-[0_12px_32px_-18px_rgba(0,0,0,0.75)] sm:gap-2.5 sm:rounded-[22px] sm:px-3 sm:py-2.5 md:px-4 md:py-3">
                <textarea
                  ref={textareaRef}
                  value={input}
                  onChange={(event) => {
                    setInput(event.target.value);
                    resizeTextarea(event.target);
                  }}
                  onKeyDown={handleKeyDown}
                  rows={1}
                  maxLength={maxMessageLength}
                  disabled={isLoading || isQuotaReached}
                  placeholder={
                    isQuotaReached
                      ? "سهمیه روزانه پیام‌های شما به پایان رسیده است."
                      : "سؤال خود را درباره محمد پردل بنویسید..."
                  }
                  aria-label="پیام شما"
                  className="max-h-36 min-h-[34px] flex-1 resize-none bg-transparent px-1 py-1 text-[0.875rem] leading-[1.55] text-[#eef4f7] placeholder:text-[#738996] focus:outline-none disabled:opacity-60 sm:max-h-40 sm:min-h-[36px] sm:py-1.5 sm:text-[0.91rem] md:text-[0.95rem] md:leading-6"
                />

                <button
                  type="submit"
                  disabled={isLoading || isQuotaReached || !input.trim()}
                  aria-label="ارسال پیام"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#e6eff3] text-[#0a1016] transition-all duration-200 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#34dbe6]/70 disabled:cursor-not-allowed disabled:bg-white/[0.08] disabled:text-white/30 sm:h-10 sm:w-10"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-4 w-4 sm:h-[18px] sm:w-[18px]"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.1"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M12 19V5" />
                    <path d="m5 12 7-7 7 7" />
                  </svg>
                </button>
              </div>
            </div>

            <div className="mt-1.5 flex items-center justify-between gap-2 px-1.5 text-[10px] text-[#6d828f] sm:mt-2 sm:gap-3 sm:px-2 sm:text-[11px]">
              <span className="truncate sm:hidden">
                مبتنی بر اطلاعات تأییدشده
              </span>
              <span className="hidden truncate sm:inline">
                پاسخ‌ها بر اساس اطلاعات تأییدشده و محتوای وب‌سایت تولید می‌شوند.
              </span>
              <div className="flex shrink-0 items-center gap-2 sm:gap-3">
                {isUsageReady && (
                  <span
                    className={`tabular-nums ${
                      isQuotaReached
                        ? "text-amber-300"
                        : remainingMessages <= 2
                          ? "text-amber-300/85"
                          : "text-[#90b0be]"
                    }`}
                  >
                    <span className="sm:hidden">
                      {remainingMessages} از {dailyMessageLimit} پیام باقی‌مانده
                    </span>
                    <span className="hidden sm:inline">
                      {remainingMessages} از {dailyMessageLimit} پیام امروز باقی‌مانده
                    </span>
                  </span>
                )}
                {remainingChars < 200 ? (
                  <span className="tabular-nums text-amber-300/80">
                    {remainingChars} کاراکتر باقی‌مانده
                  </span>
                ) : (
                  <span className="hidden sm:inline">
                    Enter برای ارسال · Shift+Enter برای خط جدید
                  </span>
                )}
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
