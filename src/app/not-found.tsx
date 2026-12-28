import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";

export const metadata: Metadata = {
  title: "صفحه پیدا نشد",
  description: "صفحه مورد نظر در وب‌سایت محمد پردل یافت نشد.",
};

const QUICK_LINKS = [
  { label: "درباره من", href: "/about" },
  { label: "دستیار هوشمند", href: "/assistant" },
  { label: "تماس با من", href: "/contact" },
] as const;

export default function NotFound() {
  return (
    <div dir="rtl" className="flex min-h-screen flex-col bg-[#0a1016] text-[#eef4f7]">
      <SiteHeader />

      <main className="relative flex flex-1 items-center justify-center overflow-hidden px-5 pb-20 pt-28 md:px-10 md:pb-24 md:pt-32">
        {/* Subtle radial-faded grid background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(143,202,214,0.065)_1px,transparent_1px),linear-gradient(to_bottom,rgba(143,202,214,0.065)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_62%_56%_at_50%_46%,#000_20%,transparent_80%)]"
        />

        {/* Soft ambient cyan glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-[42%] h-[22rem] w-[22rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(52,219,230,0.12),rgba(52,219,230,0.03)_45%,transparent_72%)] md:h-[36rem] md:w-[36rem]"
        />

        <section
          aria-labelledby="not-found-title"
          className="relative z-10 mx-auto flex w-full max-w-2xl flex-col items-center text-center"
        >
          {/* Status badge */}
          <span className="inline-flex items-center gap-2 rounded-full border border-[#34dbe6]/25 bg-[#34dbe6]/[0.07] px-3.5 py-1 text-xs font-medium text-[#8fcad6]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#34dbe6]" aria-hidden="true" />
            خطای ۴۰۴ · مسیر نامعتبر
          </span>

          {/* Display 404 centerpiece */}
          <div className="relative isolate mt-5 select-none" aria-hidden="true">
            <div className="pointer-events-none absolute left-1/2 top-1/2 z-0 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center">
              <span className="animate-idea-pulse absolute h-28 w-28 rounded-full bg-[radial-gradient(circle,rgba(52,219,230,0.38)_0%,rgba(52,219,230,0.12)_42%,transparent_70%)] blur-2xl md:h-40 md:w-40" />
            </div>
            <p className="relative z-10 bg-gradient-to-b from-[#eef4f7] via-[#c6dce4] to-[#34dbe6]/45 bg-clip-text text-[clamp(5.2rem,19vw,9.5rem)] font-bold leading-[0.95] tracking-[-0.04em] text-transparent">
              ۴۰۴
            </p>
          </div>

          <h1
            id="not-found-title"
            className="mt-4 text-balance text-[clamp(1.6rem,4vw,2.4rem)] font-bold leading-[1.28] tracking-[-0.02em] text-[#eef4f7]"
          >
            صفحه مورد نظر پیدا نشد
          </h1>

          <p className="mt-4 max-w-[46ch] text-[0.9375rem] leading-[1.9] text-[#9eb3be] md:text-[1rem]">
            ممکن است آدرس را اشتباه وارد کرده باشید یا این صفحه جابه‌جا شده و دیگر در دسترس نباشد. می‌توانید به صفحه اصلی برگردید یا از مسیرهای زیر ادامه دهید.
          </p>

          {/* Primary actions */}
          <div className="mt-8 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
            <Link
              href="/"
              className="group inline-flex h-11 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#e6eff3] px-7 text-[13.5px] font-semibold text-[#0a1016] shadow-[0_0_24px_rgba(143,202,214,0.18)] transition-all duration-200 hover:bg-white hover:shadow-[0_0_28px_rgba(52,219,230,0.28)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#34dbe6]/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a1016]"
            >
              <span>بازگشت به صفحه اصلی</span>
              <svg
                viewBox="0 0 16 16"
                className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover:-translate-x-0.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12.5 8h-9" />
                <path d="M7.5 4L3.5 8l4 4" />
              </svg>
            </Link>

            <Link
              href="/projects"
              className="inline-flex h-11 items-center justify-center whitespace-nowrap rounded-full border border-white/15 bg-white/[0.03] px-7 text-[13.5px] font-medium text-[#eef4f7] backdrop-blur-sm transition-colors duration-200 hover:border-white/35 hover:bg-white/[0.07] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#34dbe6]/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a1016]"
            >
              مشاهده پروژه‌ها
            </Link>
          </div>

          {/* Helpful quick links */}
          <nav
            aria-label="مسیرهای پیشنهادی"
            className="mt-10 flex w-full max-w-md flex-wrap items-center justify-center gap-x-5 gap-y-2 border-t border-white/[0.08] pt-6 text-xs text-[#8ea3af]"
          >
            {QUICK_LINKS.map((item, idx) => (
              <span key={item.href} className="inline-flex items-center gap-5">
                {idx > 0 && (
                  <span aria-hidden="true" className="text-white/20">
                    ·
                  </span>
                )}
                <Link
                  href={item.href}
                  className="rounded-sm font-medium transition-colors duration-200 hover:text-[#eef4f7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#34dbe6]/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a1016]"
                >
                  {item.label}
                </Link>
              </span>
            ))}
          </nav>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
