import { GeminiProviderError } from "./gemini";
import type { ChatMessage } from "./types";

const DEFAULT_OPENAI_BASE_URL = "https://api.openai.com/v1";

export type OpenAIGenerateParams = {
  systemInstruction: string;
  messages: ChatMessage[];
  model: string;
  temperature: number;
  maxOutputTokens: number;
  timeoutMs: number;
};

type OpenAIChatCompletionResponse = {
  choices?: Array<{
    message?: {
      content?: string | null;
    };
  }>;
  error?: {
    message?: string;
    type?: string;
    code?: string;
  };
};

function resolveChatCompletionsEndpoint(): string {
  const configuredBase = (process.env.AI_BASE_URL?.trim() || DEFAULT_OPENAI_BASE_URL).replace(
    /\/+$/,
    ""
  );
  return configuredBase.endsWith("/chat/completions")
    ? configuredBase
    : `${configuredBase}/chat/completions`;
}

/**
 * Minimal server-side OpenAI-compatible Chat Completions client.
 * Keeps AI_API_KEY strictly on the server.
 */
export async function generateOpenAIReply(params: OpenAIGenerateParams): Promise<string> {
  const apiKey = process.env.AI_API_KEY?.trim();

  if (!apiKey) {
    throw new GeminiProviderError(
      "MISSING_API_KEY",
      "کلید API هوش مصنوعی (AI_API_KEY) هنوز روی سرور تنظیم نشده است.",
      503
    );
  }

  const endpoint = resolveChatCompletionsEndpoint();
  const model = process.env.AI_MODEL?.trim() || params.model;

  const chatMessages = [
    { role: "system" as const, content: params.systemInstruction },
    ...params.messages.map((message) => ({
      role: message.role === "model" ? ("assistant" as const) : ("user" as const),
      content: message.content,
    })),
  ];

  let response: Response;

  try {
    response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        messages: chatMessages,
        temperature: params.temperature,
        max_tokens: params.maxOutputTokens,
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

  let data: OpenAIChatCompletionResponse | null = null;
  try {
    data = (await response.json()) as OpenAIChatCompletionResponse;
  } catch {
    data = null;
  }

  if (!response.ok) {
    console.error("[assistant/openai] Chat Completions API error", {
      status: response.status,
      providerType: data?.error?.type,
      providerCode: data?.error?.code,
      providerMessage: data?.error?.message,
    });

    throw new GeminiProviderError(
      "PROVIDER_ERROR",
      "در دریافت پاسخ از سرویس هوش مصنوعی خطایی رخ داد. لطفاً دوباره تلاش کنید.",
      502
    );
  }

  const replyText = data?.choices?.[0]?.message?.content?.trim() ?? "";

  if (!replyText) {
    throw new GeminiProviderError(
      "EMPTY_RESPONSE",
      "پاسخ معتبری از دستیار دریافت نشد. لطفاً سؤال خود را کمی دقیق‌تر مطرح کنید.",
      502
    );
  }

  return replyText;
}
