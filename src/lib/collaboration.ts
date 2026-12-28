export type ContactPreference = "phone" | "telegram" | "email" | "whatsapp";

export type CollaborationType =
  | "website"
  | "webapp"
  | "ecommerce"
  | "ai"
  | "team"
  | "other";

export type ProjectTimeline = "urgent" | "normal" | "flexible";

export type ProjectBudget =
  | "under-20"
  | "20-50"
  | "50-100"
  | "over-100"
  | "consult";

export type CollaborationFormData = {
  fullName: string;
  contactPreference: ContactPreference;
  contactValue: string;
  collaborationType: CollaborationType;
  timeline?: ProjectTimeline | "";
  budget?: ProjectBudget | "";
  description: string;
};

export type CollaborationSubmissionRecord = CollaborationFormData & {
  referenceCode: string;
  submittedAt: string;
};

export type CollaborationApiSuccessResponse = {
  ok: true;
  referenceCode: string;
  submittedAt: string;
};

export type CollaborationApiErrorResponse = {
  ok: false;
  error: string;
  fieldErrors?: Partial<Record<keyof CollaborationFormData, string>>;
};

export const CONTACT_PREFERENCE_OPTIONS: readonly {
  id: ContactPreference;
  label: string;
  placeholder: string;
  dir: "ltr" | "rtl";
}[] = [
  {
    id: "phone",
    label: "تماس تلفنی",
    placeholder: "مثلاً 09123456789",
    dir: "ltr",
  },
  {
    id: "telegram",
    label: "تلگرام",
    placeholder: "مثلاً @username یا شماره",
    dir: "ltr",
  },
  {
    id: "email",
    label: "ایمیل",
    placeholder: "name@example.com",
    dir: "ltr",
  },
  {
    id: "whatsapp",
    label: "واتس‌اپ",
    placeholder: "مثلاً 09123456789",
    dir: "ltr",
  },
] as const;

export const COLLABORATION_TYPE_OPTIONS: readonly {
  id: CollaborationType;
  label: string;
}[] = [
  { id: "website", label: "وب‌سایت کسب‌وکار" },
  { id: "webapp", label: "وب‌اپلیکیشن / پنل اختصاصی" },
  { id: "ecommerce", label: "فروشگاه اینترنتی" },
  { id: "ai", label: "هوش مصنوعی و چت‌بات" },
  { id: "team", label: "همکاری تیمی / استخدام" },
  { id: "other", label: "بررسی ایده اولیه / مشاوره فنی" },
] as const;

export const TIMELINE_OPTIONS: readonly {
  id: ProjectTimeline;
  label: string;
}[] = [
  { id: "urgent", label: "فوری (کمتر از ۱ ماه)" },
  { id: "normal", label: "۱ تا ۳ ماه" },
  { id: "flexible", label: "منعطف" },
] as const;

export const BUDGET_OPTIONS: readonly {
  id: ProjectBudget;
  label: string;
}[] = [
  { id: "under-20", label: "کمتر از ۲۰ میلیون" },
  { id: "20-50", label: "۲۰ تا ۵۰ میلیون" },
  { id: "50-100", label: "۵۰ تا ۱۰۰ میلیون" },
  { id: "over-100", label: "بالای ۱۰۰ میلیون" },
  { id: "consult", label: "هنوز مشخص نیست / نیاز به راهنمایی" },
] as const;

export const COLLABORATION_AUTO_USER_MESSAGE =
  "سلام، می‌خواستم درباره یک ایده یا نیاز پروژه با محمد صحبت کنم.";

export const COLLABORATION_FORM_INTRO_MESSAGE =
  "**خوشحالم که می‌خواهی درباره ایده یا نیازت صحبت کنیم!**\n\nچه هنوز در مرحله ایده اولیه هستی و نیاز به بررسی فنی داری، چه برای کسب‌وکارت به یک وب‌سایت یا نرم‌افزار مشخص نیاز داری، کافی است فرم کوتاه زیر را پر کنی تا محمد پردل آن را بررسی کند و با تو تماس بگیرد.";

export const COLLABORATION_UNDER_DEVELOPMENT_MESSAGE = [
  "**خوشحالم که قصد دارید درباره ایده یا نیازتان با محمد پردل صحبت کنید!**",
  "در حال حاضر این وب‌سایت و بخش ثبت آنلاین درخواست همکاری در مرحله **توسعه و تکمیل** قرار دارد؛ بنابراین امکان ارسال مستقیم اطلاعات از طریق فرم در این بخش فعلاً فعال نیست.",
  "برای بررسی تخصصی ایده یا هماهنگی درباره پروژه‌تان، لطفاً از طریق بخش تماس (`/contact`) به‌صورت مستقیم با محمد ارتباط بگیرید. اگر در این بین سؤالی درباره مهارت‌ها، تجربه‌ها یا مسیر کاری او دارید، همین‌جا با کمال میل پاسخ‌گو هستم.",
].join("\n\n");

const VALID_CONTACT_PREFS = new Set<string>(CONTACT_PREFERENCE_OPTIONS.map((o) => o.id));
const VALID_COLLAB_TYPES = new Set<string>(COLLABORATION_TYPE_OPTIONS.map((o) => o.id));
const VALID_TIMELINES = new Set<string>(TIMELINE_OPTIONS.map((o) => o.id));
const VALID_BUDGETS = new Set<string>(BUDGET_OPTIONS.map((o) => o.id));

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_DIGIT_PATTERN = /\d/g;

export function getContactPreferenceLabel(id: ContactPreference): string {
  return CONTACT_PREFERENCE_OPTIONS.find((item) => item.id === id)?.label ?? id;
}

export function getCollaborationTypeLabel(id: CollaborationType): string {
  return COLLABORATION_TYPE_OPTIONS.find((item) => item.id === id)?.label ?? id;
}

export function getTimelineLabel(id: ProjectTimeline | ""): string {
  if (!id) return "";
  return TIMELINE_OPTIONS.find((item) => item.id === id)?.label ?? id;
}

export function getBudgetLabel(id: ProjectBudget | ""): string {
  if (!id) return "";
  return BUDGET_OPTIONS.find((item) => item.id === id)?.label ?? id;
}

export function validateCollaborationForm(
  raw: Partial<CollaborationFormData>
): {
  valid: boolean;
  data: CollaborationFormData;
  fieldErrors: Partial<Record<keyof CollaborationFormData, string>>;
} {
  const fullName = typeof raw.fullName === "string" ? raw.fullName.trim().slice(0, 100) : "";
  const contactPreference: ContactPreference = VALID_CONTACT_PREFS.has(
    String(raw.contactPreference ?? "")
  )
    ? (raw.contactPreference as ContactPreference)
    : "phone";
  const contactValue =
    typeof raw.contactValue === "string" ? raw.contactValue.trim().slice(0, 120) : "";
  const collaborationType: CollaborationType = VALID_COLLAB_TYPES.has(
    String(raw.collaborationType ?? "")
  )
    ? (raw.collaborationType as CollaborationType)
    : "website";
  const timeline: ProjectTimeline | "" = VALID_TIMELINES.has(String(raw.timeline ?? ""))
    ? (raw.timeline as ProjectTimeline)
    : "";
  const budget: ProjectBudget | "" = VALID_BUDGETS.has(String(raw.budget ?? ""))
    ? (raw.budget as ProjectBudget)
    : "";
  const description =
    typeof raw.description === "string" ? raw.description.trim().slice(0, 1500) : "";

  const fieldErrors: Partial<Record<keyof CollaborationFormData, string>> = {};

  if (fullName.length < 2) {
    fieldErrors.fullName = "لطفاً نام و نام خانوادگی خود را وارد کنید.";
  }

  if (!contactValue) {
    fieldErrors.contactValue = "لطفاً راه ارتباطی خود را وارد کنید.";
  } else if (contactPreference === "email" && !EMAIL_PATTERN.test(contactValue)) {
    fieldErrors.contactValue = "لطفاً یک ایمیل معتبر وارد کنید.";
  } else if (contactPreference === "phone" || contactPreference === "whatsapp") {
    const digits = contactValue.match(PHONE_DIGIT_PATTERN)?.length ?? 0;
    if (digits < 7) {
      fieldErrors.contactValue = "لطفاً یک شماره تماس معتبر وارد کنید.";
    }
  } else if (contactPreference === "telegram" && contactValue.length < 3) {
    fieldErrors.contactValue = "لطفاً آیدی یا شماره تلگرام معتبر وارد کنید.";
  }

  if (description.length < 10) {
    fieldErrors.description = "لطفاً حداقل یک توضیح کوتاه (۱۰ کاراکتر) درباره ایده، سؤال یا نیازتان بنویسید.";
  }

  return {
    valid: Object.keys(fieldErrors).length === 0,
    data: {
      fullName,
      contactPreference,
      contactValue,
      collaborationType,
      timeline,
      budget,
      description,
    },
    fieldErrors,
  };
}

/**
 * Detects explicit user intent to start a collaboration / project directly
 * from a normal chat message so the assistant can open the form naturally.
 */
export function detectsCollaborationIntent(text: string): boolean {
  const normalized = text.trim().toLowerCase();
  if (!normalized) return false;

  const patterns = [
    /شروع\s*همکاری/,
    /درخواست\s*(شروع\s*)?همکاری/,
    /ثبت\s*درخواست/,
    /سفارش\s*پروژه/,
    /پروژه\s*دارم/,
    /می[‌\s]?خوام\s*همکاری\s*کنم/,
    /قصد\s*همکاری/,
    /همکاری\s*با\s*محمد/,
    /درخواست\s*مشاوره/,
    /مشاوره/,
    /بررسی\s*ایده/,
    /امکان[‌\s]?سنجی/,
    /فرم\s*همکاری/,
  ];

  return patterns.some((pattern) => pattern.test(normalized));
}
