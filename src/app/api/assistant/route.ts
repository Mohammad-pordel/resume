import { NextRequest, NextResponse } from "next/server";
import { ASSISTANT_CONFIG } from "@/lib/ai/config";
import { GeminiProviderError, generateGeminiReply } from "@/lib/ai/gemini";
import { generateOpenAIReply } from "@/lib/ai/openai";
import { buildSystemInstruction } from "@/lib/ai/prompt-builder";
import type {
  AssistantApiErrorResponse,
  AssistantApiSuccessResponse,
  ChatMessage,
} from "@/lib/ai/types";

function parseAndSanitizeMessages(body: unknown): ChatMessage[] | null {
  if (!body || typeof body !== "object") return null;

  const rawMessages = (body as { messages?: unknown }).messages;
  if (!Array.isArray(rawMessages) || rawMessages.length === 0) return null;

  const { maxHistoryMessages, maxMessageLength } = ASSISTANT_CONFIG.runtime;

  const sanitized: ChatMessage[] = [];
  for (const item of rawMessages.slice(-maxHistoryMessages)) {
    if (!item || typeof item !== "object") continue;

    const role = (item as { role?: unknown }).role;
    const content = (item as { content?: unknown }).content;

    if (role !== "user" && role !== "model") continue;
    if (typeof content !== "string") continue;

    const trimmed = content.trim();
    if (!trimmed) continue;

    sanitized.push({
      role,
      content: trimmed.slice(0, maxMessageLength),
    });
  }

  if (sanitized.length === 0) return null;
  if (sanitized[sanitized.length - 1].role !== "user") return null;

  // Gemini expects conversation history to start with a user turn.
  const firstUserIndex = sanitized.findIndex((msg) => msg.role === "user");
  if (firstUserIndex === -1) return null;

  return sanitized.slice(firstUserIndex);
}

export async function POST(request: NextRequest) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    const errorPayload: AssistantApiErrorResponse = {
      error: "فرمت درخواست نامعتبر است.",
      code: "INVALID_REQUEST",
    };
    return NextResponse.json(errorPayload, { status: 400 });
  }

  const messages = parseAndSanitizeMessages(body);

  if (!messages) {
    const errorPayload: AssistantApiErrorResponse = {
      error: "لطفاً یک پیام معتبر وارد کنید.",
      code: "INVALID_REQUEST",
    };
    return NextResponse.json(errorPayload, { status: 400 });
  }

  try {
    const systemInstruction = buildSystemInstruction();
    const {
      defaultModel,
      defaultOpenAIModel,
      temperature,
      maxOutputTokens,
      requestTimeoutMs,
    } = ASSISTANT_CONFIG.runtime;

    const useOpenAI = Boolean(process.env.AI_API_KEY?.trim());

    const reply = useOpenAI
      ? await generateOpenAIReply({
          systemInstruction,
          messages,
          model: defaultOpenAIModel,
          temperature,
          maxOutputTokens,
          timeoutMs: requestTimeoutMs,
        })
      : await generateGeminiReply({
          systemInstruction,
          messages,
          model: defaultModel,
          temperature,
          maxOutputTokens,
          timeoutMs: requestTimeoutMs,
        });

    const payload: AssistantApiSuccessResponse = { reply };
    return NextResponse.json(payload, { status: 200 });
  } catch (error) {
    if (error instanceof GeminiProviderError) {
      const errorPayload: AssistantApiErrorResponse = {
        error: error.message,
        code: error.code,
      };
      return NextResponse.json(errorPayload, { status: error.status });
    }

    console.error("[api/assistant] Unexpected error", error);
    const errorPayload: AssistantApiErrorResponse = {
      error: "خطای غیرمنتظره‌ای رخ داد. لطفاً دوباره تلاش کنید.",
      code: "PROVIDER_ERROR",
    };
    return NextResponse.json(errorPayload, { status: 500 });
  }
}
