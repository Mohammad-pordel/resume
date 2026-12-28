export type ChatRole = "user" | "model";

export type ChatMessage = {
  role: ChatRole;
  content: string;
};

export type AssistantApiRequest = {
  messages: ChatMessage[];
};

export type AssistantErrorCode =
  | "INVALID_REQUEST"
  | "MISSING_API_KEY"
  | "PROVIDER_ERROR"
  | "RATE_LIMITED"
  | "TIMEOUT"
  | "EMPTY_RESPONSE";

export type AssistantApiSuccessResponse = {
  reply: string;
};

export type AssistantApiErrorResponse = {
  error: string;
  code: AssistantErrorCode;
};

/**
 * Priority order matching the specification:
 * 1. Developer-defined system instructions and security rules
 * 2. Explicitly provided and verified personal information
 * 3. Actual website content (reused from src/data/*)
 * 4. Current conversation context
 */
export type KnowledgePriority = "verified_personal" | "website_content" | "custom_extension";

export type KnowledgeSource = {
  id: string;
  title: string;
  priority: KnowledgePriority;
  description?: string;
  buildContent: () => string;
};

export type AssistantStarterPrompt = {
  id: string;
  label: string;
  prompt: string;
};
