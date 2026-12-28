import {
  AI_LEARNING_DATA,
  EDUCATION_DATA,
  INTERESTS_DATA,
  INTRO_DATA,
  LANGUAGES_DATA,
  OVERVIEW_DATA,
  PROFILE_DATA,
  SKILL_CATEGORIES,
  STATS_DATA,
  WORK_EXPERIENCE,
} from "@/data/about";
import { PROJECTS, PROJECTS_PAGE_META } from "@/data/projects";
import { ASSISTANT_CONFIG } from "./config";
import type { KnowledgeSource } from "./types";

function formatVerifiedPersonalProfile(): string {
  const details = [...PROFILE_DATA.primaryDetails, ...PROFILE_DATA.secondaryDetails]
    .map((item) => `- ${item.label}: ${item.value}`)
    .join("\n");

  const overview = OVERVIEW_DATA.items
    .map((item) => `- ${item.label}: ${item.value}`)
    .join("\n");

  const stats = STATS_DATA.map((item) => `- ${item.displayValue} ${item.label}`).join("\n");

  const introParagraphs = INTRO_DATA.paragraphs.map((p) => `- ${p}`).join("\n");

  const extraFacts =
    ASSISTANT_CONFIG.verifiedExtraFacts.length > 0
      ? `\n\nنکات تکمیلی تأییدشده:\n${ASSISTANT_CONFIG.verifiedExtraFacts.map((fact) => `- ${fact}`).join("\n")}`
      : "";

  return [
    `نام کامل: ${PROFILE_DATA.fullName} (${PROFILE_DATA.englishName})`,
    `عنوان حرفه‌ای: ${PROFILE_DATA.roleTitle} (${PROFILE_DATA.roleEnglish})`,
    "",
    "اطلاعات شخصی:",
    details,
    "",
    "معرفی:",
    introParagraphs,
    "",
    "نمای کلی حرفه‌ای:",
    overview,
    "",
    "آمار کلی ثبت‌شده در سایت:",
    stats,
    extraFacts,
  ]
    .filter(Boolean)
    .join("\n");
}

function formatSkillsAndLearning(): string {
  const confirmedSkills = SKILL_CATEGORIES.map((category) => {
    const skillList = category.skills
      .map((skill) => `${skill.name} (${skill.level})`)
      .join("، ");
    return `- ${category.title} (${category.englishTitle}) — ${category.subtitle}: ${skillList}`;
  }).join("\n");

  const languages = LANGUAGES_DATA.map(
    (lang) => `- ${lang.name} (${lang.englishName}): ${lang.level}`
  ).join("\n");

  const learningTopics = AI_LEARNING_DATA.topics
    .map((topic) => `- ${topic.title} (${topic.englishLabel})`)
    .join("\n");

  const interests = INTERESTS_DATA.items.map((item) => item.label).join("، ");

  return [
    "الف) مهارت‌های تثبیت‌شده (تأییدشده):",
    confirmedSkills,
    "",
    "ب) زبان‌ها:",
    languages,
    "",
    `ج) حوزه‌های «${AI_LEARNING_DATA.statusLabel}» (${AI_LEARNING_DATA.title} / ${AI_LEARNING_DATA.englishTitle}):`,
    AI_LEARNING_DATA.description,
    learningTopics,
    "",
    "د) علاقه‌مندی‌ها و مسیر توسعه:",
    interests,
  ].join("\n");
}

function formatExperienceAndEducation(): string {
  const experience = WORK_EXPERIENCE.map((item) => {
    return [
      `- شرکت/تیم: ${item.company}`,
      `  سمت: ${item.role} (${item.roleEnglish})`,
      `  مدت و بازه زمانی: ${item.duration} (${item.period})`,
      `  شرح فعالیت: ${item.summary}`,
      `  فناوری‌ها: ${item.technologies.join("، ")}`,
    ].join("\n");
  }).join("\n\n");

  const education = EDUCATION_DATA.map(
    (item) =>
      `- دانشگاه: ${item.university} | مقطع و رشته: ${item.degreeAndMajor} | ${item.entryYear} | وضعیت: ${item.status}`
  ).join("\n");

  return [
    "سوابق کاری ثبت‌شده:",
    experience,
    "",
    "تحصیلات:",
    education,
  ].join("\n");
}

function formatWebsiteProjects(): string {
  const projectSummaries = PROJECTS.map((project) => {
    const techList = project.techStack
      .map((tech) => `${tech.name} (${tech.category}: ${tech.role})`)
      .join(" | ");

    const featureList = project.features
      .map((feature) => `  • ${feature.title}: ${feature.description}`)
      .join("\n");

    const goalsList = project.goals.map((goal) => `  • ${goal}`).join("\n");

    const challengesList = project.challenges
      .map((challenge) => `  • ${challenge.title}: مسئله — ${challenge.problem} | راه‌حل — ${challenge.solution}`)
      .join("\n");

    const metricsList = project.metrics
      .map((metric) => `${metric.value} (${metric.label})`)
      .join("، ");

    return [
      `### ${project.number}. ${project.title} — ${project.tagline}`,
      `- مسیر صفحه جزئیات: ${project.href}`,
      `- دسته‌بندی: ${project.category} | وضعیت: ${project.status} | سال: ${project.year} | مدت: ${project.duration}`,
      `- نقش: ${project.role}`,
      `- ویژه در صفحه اصلی: ${project.featured ? "بله" : "خیر"}`,
      `- توضیح کوتاه: ${project.description}`,
      `- نمای کلی: ${project.overview}`,
      `- اهداف:\n${goalsList}`,
      `- فناوری‌ها: ${techList}`,
      `- ویژگی‌های کلیدی:\n${featureList}`,
      `- چالش‌ها و راه‌حل‌ها:\n${challengesList}`,
      `- شاخص‌ها (نمایشی/نمونه در صورت مشخص‌بودن): ${metricsList}`,
      `- وضعیت لینک‌ها: ${project.links.isSampleLinks ? "لینک‌های نمونه/فرضی (واقعی نیستند)" : "لینک‌های واقعی"}`,
    ].join("\n");
  }).join("\n\n");

  return [
    `یادداشت مهم صفحه پروژه‌ها: ${PROJECTS_PAGE_META.disclaimer}`,
    `توضیح صفحه پروژه‌ها: ${PROJECTS_PAGE_META.lead}`,
    "",
    projectSummaries,
  ].join("\n");
}

function formatSiteNavigationAndContact(): string {
  const { collaboration } = ASSISTANT_CONFIG;

  const contactDetails =
    collaboration.publishedContactDetails.length > 0
      ? collaboration.publishedContactDetails
          .map((item) => `- ${item.label}: ${item.value}${item.href ? ` (${item.href})` : ""}`)
          .join("\n")
      : `- ${collaboration.availabilityNote}`;

  return [
    "صفحات اصلی وب‌سایت:",
    "- خانه: /",
    `- درباره من: ${collaboration.aboutPagePath}`,
    `- پروژه‌ها: ${collaboration.projectsPagePath}`,
    `- تماس: ${collaboration.contactPagePath}`,
    `- مشاوره و بررسی ایده: ${collaboration.orderProjectPagePath}`,
    "- دستیار هوشمند: /assistant",
    "",
    "اطلاعات تماس و درخواست مشاوره:",
    contactDetails,
  ].join("\n");
}

/**
 * Built-in knowledge sources reused directly from existing website data.
 * To add new sources in the future, append them to ASSISTANT_CONFIG.extraKnowledgeSources.
 */
const CORE_KNOWLEDGE_SOURCES: readonly KnowledgeSource[] = [
  {
    id: "personal-profile",
    title: "پروفایل شخصی و معرفی تأییدشده",
    priority: "verified_personal",
    buildContent: formatVerifiedPersonalProfile,
  },
  {
    id: "skills-and-learning",
    title: "مهارت‌های تثبیت‌شده در برابر حوزه‌های در حال یادگیری",
    priority: "verified_personal",
    buildContent: formatSkillsAndLearning,
  },
  {
    id: "experience-and-education",
    title: "سوابق کاری و تحصیلات",
    priority: "verified_personal",
    buildContent: formatExperienceAndEducation,
  },
  {
    id: "website-projects",
    title: "پروژه‌های نمایش‌داده‌شده در وب‌سایت",
    priority: "website_content",
    buildContent: formatWebsiteProjects,
  },
  {
    id: "site-navigation-contact",
    title: "ساختار وب‌سایت و راهنمای تماس و مشاوره",
    priority: "website_content",
    buildContent: formatSiteNavigationAndContact,
  },
];

export function getAllKnowledgeSources(): readonly KnowledgeSource[] {
  return [...CORE_KNOWLEDGE_SOURCES, ...ASSISTANT_CONFIG.extraKnowledgeSources];
}
