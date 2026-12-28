import type { Metadata } from "next";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import AboutProfile from "@/components/about/AboutProfile";
import AboutStats from "@/components/about/AboutStats";
import AboutSkills from "@/components/about/AboutSkills";
import AboutTimeline from "@/components/about/AboutTimeline";
import AboutJourney from "@/components/about/AboutJourney";

import { SITE_CONFIG, absoluteUrl } from "@/config/site";

export const metadata: Metadata = {
  title: "درباره من",
  description:
    "پروفایل شخصی و حرفه‌ای محمد پردل (Mohammad Pordel)، توسعه‌دهنده فول‌استک در مشهد با سه سال تجربه در توسعه وب و مسیر یادگیری هوش مصنوعی کاربردی.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    type: "profile",
    locale: SITE_CONFIG.locale,
    url: absoluteUrl("/about"),
    siteName: SITE_CONFIG.name,
    title: "درباره من | محمد پردل",
    description:
      "پروفایل شخصی و حرفه‌ای محمد پردل (Mohammad Pordel)، توسعه‌دهنده فول‌استک در مشهد با سه سال تجربه در توسعه وب و مسیر یادگیری هوش مصنوعی کاربردی.",
  },
  twitter: {
    card: "summary_large_image",
    title: "درباره من | محمد پردل",
    description:
      "پروفایل شخصی و حرفه‌ای محمد پردل (Mohammad Pordel)، توسعه‌دهنده فول‌استک در مشهد با سه سال تجربه در توسعه وب و مسیر یادگیری هوش مصنوعی کاربردی.",
  },
};

export default function AboutPage() {
  return (
    <div dir="rtl" className="min-h-screen bg-[#0a1016] text-[#eef4f7]">
      <SiteHeader />
      <main>
        <AboutProfile />
        <AboutStats />
        <AboutSkills />
        <AboutTimeline />
        <AboutJourney />
      </main>
      <SiteFooter />
    </div>
  );
}
