export type EstablishedSkillLevel = "متوسط" | "پیشرفته";

export type EstablishedSkillItem = {
  name: string;
  level: EstablishedSkillLevel;
  /** Subtle 3-step indicator mapped to established levels (no arbitrary percentages) */
  rank: 2 | 3;
};

export type SkillCategory = {
  id: string;
  title: string;
  englishTitle: string;
  subtitle: string;
  accent: string;
  skills: readonly EstablishedSkillItem[];
};

export type LearningTopic = {
  id: string;
  title: string;
  englishLabel: string;
};

export type DetailItem = {
  id: string;
  label: string;
  value: string;
  dir?: "rtl" | "ltr";
  icon: "location" | "age" | "calendar" | "user" | "ring" | "shield";
};

export type OverviewItem = {
  id: string;
  label: string;
  value: string;
  dir?: "rtl" | "ltr";
  accent?: "cyan" | "amber" | "default";
  icon: "briefcase" | "clock" | "layers" | "users" | "code" | "server" | "sparkles";
};

export type StatItem = {
  id: string;
  numericValue?: number;
  suffix?: string;
  displayValue: string;
  label: string;
};

export type ExperienceItem = {
  id: string;
  company: string;
  role: string;
  roleEnglish: string;
  duration: string;
  period: string;
  summary: string;
  technologies: readonly string[];
};

export type EducationItem = {
  id: string;
  university: string;
  degreeAndMajor: string;
  entryYear: string;
  status: string;
};

export type LanguageSkillItem = {
  id: string;
  name: string;
  englishName: string;
  level: EstablishedSkillLevel;
  rank: 2 | 3;
};

export type InterestTag = {
  id: string;
  label: string;
  kind: "core" | "ai" | "growth";
};

export const PAGE_HEADER_DATA = {
  subtitle: "از توسعه وب تا ساخت تجربه‌های هوشمند",
} as const;

export const PROFILE_DATA = {
  fullName: "محمد پردل",
  englishName: "Mohammad Pordel",
  roleTitle: "توسعه‌دهنده فول‌استک",
  roleEnglish: "Full-Stack Developer",
  avatarSrc: "/images/portrait.webp",
  avatarAlt: "تصویر پرتره محمد پردل",
  primaryDetails: [
    {
      id: "location",
      label: "محل سکونت",
      value: "مشهد، ایران",
      icon: "location",
    },
    {
      id: "age",
      label: "سن",
      value: "۲۳ سال",
      icon: "age",
    },
    {
      id: "birthdate",
      label: "تاریخ تولد",
      value: "۱۳۸۲/۰۴/۲۵",
      icon: "calendar",
    },
    {
      id: "gender",
      label: "جنسیت",
      value: "مرد",
      icon: "user",
    },
  ] as readonly DetailItem[],
  secondaryDetails: [
    {
      id: "marital",
      label: "وضعیت تأهل",
      value: "مجرد",
      icon: "ring",
    },
    {
      id: "military",
      label: "وضعیت نظام وظیفه",
      value: "معافیت تحصیلی",
      icon: "shield",
    },
  ] as readonly DetailItem[],
} as const;

export const INTRO_DATA = {
  title: "من چه کسی هستم؟",
  paragraphs: [
    "من محمد پردل هستم؛ توسعه‌دهنده فول‌استک با سه سال تجربه فعالیت در حوزه توسعه وب.",
    "در مسیر حرفه‌ای خود، روی طراحی و توسعه اپلیکیشن‌های وب مدرن تمرکز داشته‌ام و با فناوری‌هایی مانند React، Next.js، JavaScript و TypeScript در توسعه رابط‌های کاربری و محصولات نرم‌افزاری کار کرده‌ام. همچنین در حال گسترش توانایی‌هایم در زمینه توسعه بک‌اند، طراحی API و مدیریت پایگاه داده هستم.",
    "در کنار توسعه وب، به کاربرد هوش مصنوعی در محصولات نرم‌افزاری علاقه‌مندم و در حال یادگیری فناوری‌هایی مانند مدل‌های زبانی بزرگ (LLMs)، یکپارچه‌سازی APIهای هوش مصنوعی و توسعه اپلیکیشن‌های مبتنی بر AI هستم.",
    "علاقه من ساخت محصولات نرم‌افزاری کاربردی، حل مسائل فنی و ترکیب مهندسی نرم‌افزار با فناوری‌های نوین است. همواره تلاش می‌کنم دانش و مهارت‌هایم را به‌روز نگه دارم و در مسیر تبدیل شدن به یک مهندس نرم‌افزار توانمندتر پیشرفت کنم.",
  ],
} as const;

export const OVERVIEW_DATA = {
  title: "نمای کلی حرفه‌ای",
  items: [
    {
      id: "role",
      label: "عنوان حرفه‌ای",
      value: "Full-Stack Developer",
      dir: "ltr",
      accent: "cyan",
      icon: "briefcase",
    },
    {
      id: "experience",
      label: "تجربه کاری",
      value: "۳+ سال در توسعه وب",
      icon: "clock",
    },
    {
      id: "projects",
      label: "پروژه‌های انجام‌شده",
      value: "۶+ پروژه",
      icon: "layers",
    },
    {
      id: "teamwork",
      label: "همکاری تیمی",
      value: "همکاری با چند گروه تخصصی",
      icon: "users",
    },
    {
      id: "primary-skill",
      label: "تخصص اصلی",
      value: "Frontend Development",
      dir: "ltr",
      accent: "cyan",
      icon: "code",
    },
    {
      id: "growing-skill",
      label: "حوزه در حال توسعه",
      value: "Backend Development",
      dir: "ltr",
      icon: "server",
    },
    {
      id: "learning-path",
      label: "مسیر یادگیری",
      value: "Applied AI & LLM Technologies",
      dir: "ltr",
      accent: "amber",
      icon: "sparkles",
    },
  ] as readonly OverviewItem[],
} as const;

export const SKILL_CATEGORIES: readonly SkillCategory[] = [
  {
    id: "frontend",
    title: "توسعه فرانت‌اند",
    englishTitle: "Frontend Development",
    subtitle: "تخصص اصلی و قوی‌ترین حوزه تجربه حرفه‌ای",
    accent: "#34dbe6",
    skills: [
      { name: "React", level: "پیشرفته", rank: 3 },
      { name: "Next.js", level: "پیشرفته", rank: 3 },
      { name: "JavaScript", level: "پیشرفته", rank: 3 },
      { name: "TypeScript", level: "متوسط", rank: 2 },
      { name: "Tailwind CSS", level: "پیشرفته", rank: 3 },
      { name: "HTML & CSS", level: "پیشرفته", rank: 3 },
    ],
  },
  {
    id: "backend-db",
    title: "بک‌اند و پایگاه‌داده",
    englishTitle: "Backend & Databases",
    subtitle: "توسعه سمت سرور و مدیریت داده",
    accent: "#68a063",
    skills: [
      { name: "Node.js", level: "متوسط", rank: 2 },
      { name: "Express.js", level: "متوسط", rank: 2 },
      { name: "NestJS", level: "متوسط", rank: 2 },
      { name: "PostgreSQL", level: "متوسط", rank: 2 },
      { name: "MongoDB", level: "متوسط", rank: 2 },
    ],
  },
  {
    id: "tools",
    title: "ابزارهای توسعه",
    englishTitle: "Development Tools",
    subtitle: "کنترل نسخه و جریان کار روزمره",
    accent: "#a7bac5",
    skills: [{ name: "Git", level: "پیشرفته", rank: 3 }],
  },
] as const;

export const LANGUAGES_DATA: readonly LanguageSkillItem[] = [
  {
    id: "english",
    name: "زبان انگلیسی",
    englishName: "English",
    level: "متوسط",
    rank: 2,
  },
] as const;

export const AI_LEARNING_DATA = {
  title: "هوش مصنوعی و هوش مصنوعی کاربردی",
  englishTitle: "AI & Applied AI",
  statusLabel: "در حال یادگیری",
  description:
    "مباحثی که در حال حاضر به‌صورت فعال در حال یادگیری و بررسی آن‌ها هستم تا قابلیت‌های هوشمند را در اپلیکیشن‌های وب به کار بگیرم.",
  topics: [
    { id: "llms", title: "مبانی مدل‌های زبانی بزرگ", englishLabel: "LLM Fundamentals" },
    { id: "api", title: "یکپارچه‌سازی APIهای هوش مصنوعی", englishLabel: "AI API Integration" },
    { id: "prompt", title: "مهندسی پرامپت", englishLabel: "Prompt Engineering" },
    { id: "apps", title: "اپلیکیشن‌های مبتنی بر هوش مصنوعی", englishLabel: "AI-powered Applications" },
    { id: "rag", title: "مفاهیم اولیه RAG", englishLabel: "RAG Fundamentals" },
    { id: "tool-calling", title: "آشنایی با Tool Calling", englishLabel: "Tool Calling" },
  ] as readonly LearningTopic[],
} as const;

/**
 * شمارش دقیق و پویا از فناوری‌ها و ابزارهای متمایز در بخش مهارت‌های فنی.
 */
export const DISTINCT_TECH_COUNT = new Set(
  SKILL_CATEGORIES.flatMap((category) => category.skills.map((skill) => skill.name))
).size;

const PERSIAN_DIGITS = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"] as const;
const toPersianDigits = (n: number) =>
  String(n).replace(/\d/g, (digit) => PERSIAN_DIGITS[Number(digit)] ?? digit);

export const STATS_DATA: readonly StatItem[] = [
  {
    id: "experience",
    numericValue: 3,
    suffix: "+",
    displayValue: "۳+",
    label: "سال تجربه در توسعه وب",
  },
  {
    id: "projects",
    numericValue: 6,
    suffix: "+",
    displayValue: "۶+",
    label: "پروژه انجام‌شده",
  },
  {
    id: "technologies",
    numericValue: DISTINCT_TECH_COUNT,
    suffix: "+",
    displayValue: `${toPersianDigits(DISTINCT_TECH_COUNT)}+`,
    label: "فناوری و ابزار مورد استفاده",
  },
  {
    id: "collaboration",
    numericValue: 3,
    suffix: "+",
    displayValue: "۳+",
    label: "همکاری تخصصی و تیمی",
  },
] as const;

export const WORK_EXPERIENCE: readonly ExperienceItem[] = [
  {
    id: "paygooz",
    company: "پایگوز",
    role: "توسعه‌دهنده فرانت‌اند",
    roleEnglish: "Frontend Developer",
    duration: "۲ سال",
    period: "اسفند ۱۴۰۳ تا آبان ۱۴۰۵",
    summary:
      "فعالیت حرفه‌ای در حوزه توسعه وب با تمرکز بر پیاده‌سازی رابط‌های کاربری مدرن، توسعه اپلیکیشن‌های وب و استفاده از فناوری‌های روز فرانت‌اند.",
    technologies: ["React", "Next.js", "JavaScript", "TypeScript"],
  },
] as const;

export const EDUCATION_DATA: readonly EducationItem[] = [
  {
    id: "iau-ce",
    university: "دانشگاه آزاد اسلامی",
    degreeAndMajor: "کارشناسی مهندسی کامپیوتر",
    entryYear: "ورودی ۱۴۰۲",
    status: "در حال تحصیل",
  },
] as const;

export const INTERESTS_DATA = {
  title: "علاقه‌مندی‌ها و مسیر توسعه",
  subtitle: "ترکیب تجربه تثبیت‌شده در مهندسی وب با یادگیری مستمر در حوزه هوش مصنوعی کاربردی",
  items: [
    { id: "modern-software", label: "توسعه نرم‌افزارهای مدرن", kind: "core" },
    { id: "architecture", label: "معماری نرم‌افزار", kind: "core" },
    { id: "backend-api", label: "توسعه بک‌اند و طراحی API", kind: "core" },
    { id: "database", label: "پایگاه داده", kind: "core" },
    { id: "applied-ai", label: "کاربرد هوش مصنوعی در محصولات نرم‌افزاری", kind: "ai" },
    { id: "llms", label: "مدل‌های زبانی بزرگ (LLMs)", kind: "ai" },
    { id: "continuous-learning", label: "یادگیری مستمر", kind: "growth" },
  ] as readonly InterestTag[],
} as const;
