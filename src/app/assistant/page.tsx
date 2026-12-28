import type { Metadata } from "next";
import { Suspense } from "react";
import SiteHeader from "@/components/layout/SiteHeader";
import AssistantChat from "@/components/assistant/AssistantChat";
import { ASSISTANT_CONFIG, ASSISTANT_STARTER_PROMPTS } from "@/lib/ai/config";

import { SITE_CONFIG, absoluteUrl } from "@/config/site";

export const metadata: Metadata = {
  title: "دستیار هوشمند",
  description:
    "گفتگو با دستیار هوشمند اختصاصی محمد پردل برای آشنایی با مهارت‌ها، تجربه‌های کاری، تحصیلات، پروژه‌ها و درخواست مشاوره.",
  alternates: {
    canonical: "/assistant",
  },
  openGraph: {
    type: "website",
    locale: SITE_CONFIG.locale,
    url: absoluteUrl("/assistant"),
    siteName: SITE_CONFIG.name,
    title: "دستیار هوشمند | محمد پردل",
    description:
      "گفتگو با دستیار هوشمند اختصاصی محمد پردل برای آشنایی با مهارت‌ها، تجربه‌های کاری، تحصیلات، پروژه‌ها و درخواست مشاوره.",
  },
  twitter: {
    card: "summary_large_image",
    title: "دستیار هوشمند | محمد پردل",
    description:
      "گفتگو با دستیار هوشمند اختصاصی محمد پردل برای آشنایی با مهارت‌ها، تجربه‌های کاری، تحصیلات، پروژه‌ها و درخواست مشاوره.",
  },
};

export default function AssistantPage() {
  return (
    <div dir="rtl" className="min-h-dvh bg-[#0a1016] text-[#eef4f7]">
      <SiteHeader />
      <main className="relative min-h-dvh">
        <Suspense fallback={<div className="min-h-dvh bg-[#0a1016]" />}>
          <AssistantChat
            starterPrompts={ASSISTANT_STARTER_PROMPTS}
            maxMessageLength={ASSISTANT_CONFIG.runtime.maxMessageLength}
            dailyMessageLimit={ASSISTANT_CONFIG.runtime.dailyMessageLimit}
          />
        </Suspense>
      </main>
    </div>
  );
}
