import type { Metadata } from "next";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import ContactSection from "@/components/contact/ContactSection";

import { SITE_CONFIG, absoluteUrl } from "@/config/site";

export const metadata: Metadata = {
  title: "تماس",
  description:
    "راه‌های ارتباطی با محمد پردل از طریق تماس تلفنی، تلگرام، لینکدین و گیت‌هاب برای همکاری و مشاوره پروژه‌های وب و نرم‌افزاری.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    type: "website",
    locale: SITE_CONFIG.locale,
    url: absoluteUrl("/contact"),
    siteName: SITE_CONFIG.name,
    title: "تماس | محمد پردل",
    description:
      "راه‌های ارتباطی با محمد پردل از طریق تماس تلفنی، تلگرام، لینکدین و گیت‌هاب برای همکاری و مشاوره پروژه‌های وب و نرم‌افزاری.",
  },
  twitter: {
    card: "summary_large_image",
    title: "تماس | محمد پردل",
    description:
      "راه‌های ارتباطی با محمد پردل از طریق تماس تلفنی، تلگرام، لینکدین و گیت‌هاب برای همکاری و مشاوره پروژه‌های وب و نرم‌افزاری.",
  },
};

export default function ContactPage() {
  return (
    <div
      dir="rtl"
      className="flex min-h-screen flex-col bg-[#0a1016] text-[#eef4f7]"
    >
      <SiteHeader />
      <main className="flex flex-1 flex-col">
        <ContactSection />
      </main>
      <SiteFooter />
    </div>
  );
}
