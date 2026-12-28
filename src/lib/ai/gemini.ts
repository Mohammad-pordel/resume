import type { AssistantErrorCode, ChatMessage } from "./types";

const GEMINI_INTERACTIONS_ENDPOINT =
  "https://generativelanguage.googleapis.com/v1beta/interactions";

export type GeminiGenerateParams = {
  systemInstruction: string;
  messages: ChatMessage[];
  model: string;
  temperature: number;
  maxOutputTokens: number;
  timeoutMs: number;
};

export class GeminiProviderError extends Error {
  readonly code: AssistantErrorCode;
  readonly status: number;

  constructor(code: AssistantErrorCode, message: string, status: number) {
    super(message);
    this.name = "GeminiProviderError";
    this.code = code;
    this.status = status;
  }
}

type InteractionContentPart = {
  type?: string;
  text?: string;
};

type InteractionStep = {
  type?: string;
  role?: string;
  content?: InteractionContentPart[] | string;
};

type InteractionResponsePayload = {
  id?: string;
  status?: string;
  steps?: InteractionStep[];
  outputs?: InteractionContentPart[];
  error?: {
    message?: string;
    status?: string;
    code?: number;
  };
};

function buildInteractionInput(messages: ChatMessage[]): string {
  if (messages.length === 1) {
    return messages[0].content;
  }

  // Format full conversation turns clearly while keeping the latest question explicit.
  const history = messages.slice(0, -1).map((message) => {
    const speaker = message.role === "user" ? "کاربر" : "دستیار";
    return `${speaker}: ${message.content}`;
  });
  const latest = messages[messages.length - 1];

  return [
    "تاریخچه گفتگوی قبلی (صرفاً برای درک بافت پرسش‌های پی‌درپی؛ اولویت با دستورالعمل‌های سیستمی است):",
    ...history,
    "",
    `سؤال جدید کاربر: ${latest.content}`,
  ].join("\n");
}

function extractReplyText(payload: InteractionResponsePayload | null): string {
  if (!payload) return "";

  // Standard Interactions API v1beta schema: `steps` with `model_output`
  if (Array.isArray(payload.steps) && payload.steps.length > 0) {
    const modelTexts: string[] = [];

    for (const step of payload.steps) {
      if (step.type !== "model_output" && step.role !== "model") continue;

      if (typeof step.content === "string") {
        if (step.content.trim()) modelTexts.push(step.content);
        continue;
      }

      if (Array.isArray(step.content)) {
        for (const part of step.content) {
          if (part.type === "text" && typeof part.text === "string") {
            modelTexts.push(part.text);
          } else if (!part.type && typeof part.text === "string") {
            modelTexts.push(part.text);
          }
        }
      }
    }

    const combined = modelTexts.join("").trim();
    if (combined) return combined;
  }

  // Fallback for alternative `outputs` array representation
  if (Array.isArray(payload.outputs) && payload.outputs.length > 0) {
    const outputText = payload.outputs
      .filter((part) => typeof part.text === "string")
      .map((part) => part.text ?? "")
      .join("")
      .trim();

    if (outputText) return outputText;
  }

  return "";
}

/**
 * Decoupled Gemini Interactions API client.
 * Contains zero hardcoded personality rules or portfolio data.
 */
export async function generateGeminiReply(params: GeminiGenerateParams): Promise<string> {
  const apiKey = process.env.GEMINI_API_KEY?.trim();

  if (!apiKey) {
    throw new GeminiProviderError(
      "MISSING_API_KEY",
      "کلید API جمنای (GEMINI_API_KEY) هنوز روی سرور تنظیم نشده است.",
      503
    );
  }

  const model = process.env.GEMINI_MODEL?.trim() || params.model;
  const input = buildInteractionInput(params.messages);

  let response: Response;

  try {
    response = await fetch(GEMINI_INTERACTIONS_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": apiKey,
      },
      body: JSON.stringify({
        model,
        system_instruction: params.systemInstruction,
        input,
        generation_config: {
          temperature: params.temperature,
          max_output_tokens: params.maxOutputTokens,
        },
      }),
      signal: AbortSignal.timeout(params.timeoutMs),
      cache: "no-store",
    });
  } catch (error) {
    if (error instanceof DOMException && error.name === "TimeoutError") {
      throw new GeminiProviderError(
        "TIMEOUT",
        "زمان پاسخ‌گویی دستیار به پایان رسید. لطفاً دوباره تلاش کنید.",
        504
      );
    }

    throw new GeminiProviderError(
      "PROVIDER_ERROR",
      "ارتباط با سرویس هوش مصنوعی برقرار نشد. لطفاً لحظاتی دیگر دوباره تلاش کنید.",
      502
    );
  }

  if (response.status === 429) {
    throw new GeminiProviderError(
      "RATE_LIMITED",
      "تعداد درخواست‌ها موقتاً به سقف مجاز رسیده است. لطفاً چند ثانیه صبر کنید و دوباره امتحان کنید.",
      429
    );
  }

  let data: InteractionResponsePayload | null = null;
  try {
    data = (await response.json()) as InteractionResponsePayload;
  } catch {
    data = null;
  }

  if (!response.ok) {
    console.error("[assistant/gemini] Interactions API error", {
      status: response.status,
      providerStatus: data?.error?.status,
      providerMessage: data?.error?.message,
    });

    throw new GeminiProviderError(
      "PROVIDER_ERROR",
      "در دریافت پاسخ از سرویس هوش مصنوعی خطایی رخ داد. لطفاً دوباره تلاش کنید.",
      502
    );
  }

  const replyText = extractReplyText(data);

  if (!replyText) {
    throw new GeminiProviderError(
      "EMPTY_RESPONSE",
      "پاسخ معتبری از دستیار دریافت نشد. لطفاً سؤال خود را کمی دقیق‌تر مطرح کنید.",
      502
    );
  }

  return replyText;
}
