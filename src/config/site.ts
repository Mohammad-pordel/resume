import { CONTACT_METHODS } from "@/data/contact";

function normalizeSiteUrl(url: string): string {
  const trimmed = url.trim().replace(/\/+$/, "");
  if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
    return trimmed;
  }
  return `https://${trimmed}`;
}

export function getSiteUrl(): string {
  const envUrl =
    process.env.NEXT_PUBLIC_SITE_URL ||
    process.env.VERCEL_PROJECT_PRODUCTION_URL ||
    process.env.VERCEL_URL;

  if (envUrl) {
    return normalizeSiteUrl(envUrl);
  }

  return "http://localhost:3000";
}

export const SITE_URL = getSiteUrl();

export const SITE_CONFIG = {
  name: "محمد پردل",
  englishName: "Mohammad Pordel",
  title: "محمد پردل | توسعه‌دهنده فول‌استک و محصولات دیجیتال",
  titleTemplate: "%s | محمد پردل",
  shortName: "محمد پردل",
  role: "توسعه‌دهنده فول‌استک",
  roleEnglish: "Full-Stack Developer",
  description:
    "وب‌سایت شخصی و نمونه‌کارهای محمد پردل (Mohammad Pordel)، توسعه‌دهنده فول‌استک در مشهد. طراحی و توسعه اپلیکیشن‌های وب مدرن، سریع و مقیاس‌پذیر با Next.js، React، TypeScript و راهکارهای مبتنی بر هوش مصنوعی.",
  shortDescription:
    "طراحی و توسعه سیستم‌های وب سریع، مقیاس‌پذیر و استاندارد با Next.js، React و هوش مصنوعی کاربردی.",
  locale: "fa_IR",
  language: "fa",
  themeColor: "#0a1016",
  backgroundColor: "#0a1016",
  location: {
    city: "مشهد",
    country: "IR",
  },
  keywords: [
    "محمد پردل",
    "Mohammad Pordel",
    "توسعه‌دهنده فول‌استک",
    "توسعه‌دهنده فرانت‌اند",
    "طراحی سایت مشهد",
    "برنامه‌نویس وب",
    "Full-Stack Developer",
    "Frontend Developer",
    "Next.js",
    "React",
    "TypeScript",
    "Node.js",
    "PostgreSQL",
    "هوش مصنوعی کاربردی",
    "Applied AI",
    "نمونه‌کار برنامه‌نویسی",
    "رزومه محمد پردل",
  ],
  socialLinks: CONTACT_METHODS.filter((method) => method.isExternal).map(
    (method) => method.href
  ),
} as const;

export function absoluteUrl(path = "/"): string {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return new URL(normalizedPath, SITE_URL).toString();
}
