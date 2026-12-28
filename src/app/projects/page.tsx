import type { Metadata } from "next";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import ProjectsListing from "@/components/projects/ProjectsListing";

import { SITE_CONFIG, absoluteUrl } from "@/config/site";

export const metadata: Metadata = {
  title: "پروژه‌های من",
  description:
    "از ایده تا اجرا؛ نگاهی به تجربه‌ها و نمونه‌کارهای محمد پردل در توسعه وب، پلتفرم‌های تجاری، داشبوردهای مدیریتی و اپلیکیشن‌های هوشمند.",
  alternates: {
    canonical: "/projects",
  },
  openGraph: {
    type: "website",
    locale: SITE_CONFIG.locale,
    url: absoluteUrl("/projects"),
    siteName: SITE_CONFIG.name,
    title: "پروژه‌های من | محمد پردل",
    description:
      "از ایده تا اجرا؛ نگاهی به تجربه‌ها و نمونه‌کارهای محمد پردل در توسعه وب، پلتفرم‌های تجاری، داشبوردهای مدیریتی و اپلیکیشن‌های هوشمند.",
  },
  twitter: {
    card: "summary_large_image",
    title: "پروژه‌های من | محمد پردل",
    description:
      "از ایده تا اجرا؛ نگاهی به تجربه‌ها و نمونه‌کارهای محمد پردل در توسعه وب، پلتفرم‌های تجاری، داشبوردهای مدیریتی و اپلیکیشن‌های هوشمند.",
  },
};

export default function ProjectsPage() {
  return (
    <div dir="rtl" className="min-h-screen bg-[#0a1016] text-[#eef4f7]">
      <SiteHeader />
      <main>
        <ProjectsListing />
      </main>
      <SiteFooter />
    </div>
  );
}
