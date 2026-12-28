import type { ReactNode } from "react";
import SiteFooter from "@/components/layout/SiteFooter";
import AssistantSection from "@/components/home/AssistantSection";
import ProjectsShowcase from "@/components/home/ProjectsShowcase";
import ProcessSection from "@/components/home/ProcessSection";

function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 text-xs font-medium text-[#8fcad6]">
      <span className="h-1 w-1 rounded-full bg-[#34dbe6]" aria-hidden="true" />
      {children}
    </span>
  );
}

export default function PageSections() {
  return (
    <div dir="rtl" className="relative bg-[#0a1016] text-[#eef4f7]">
      {/* Selected Work Showcase */}
      <ProjectsShowcase />

      {/* AI Assistant Introduction */}
      <AssistantSection />

      {/* Process */}
      <ProcessSection />

      {/* Closing CTA */}
      <section id="contact" className="relative scroll-mt-16 overflow-hidden border-t border-white/[0.06] px-5 py-28 text-center md:px-10 md:py-36">
        {/* Subtle radial-faded grid background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(143,202,214,0.065)_1px,transparent_1px),linear-gradient(to_bottom,rgba(143,202,214,0.065)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_62%_58%_at_50%_48%,#000_20%,transparent_80%)]"
        />
        {/* Soft center ambient glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-[44%] h-[24rem] w-[24rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(52,219,230,0.12),rgba(52,219,230,0.03)_42%,transparent_70%)] md:h-[38rem] md:w-[38rem]"
        />
        <div className="relative mx-auto max-w-2xl">
          <SectionLabel>تماس و گفتگو</SectionLabel>
          <div className="relative isolate mt-4">
            {/* Glowing dot with small soft halo behind the title */}
            <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 z-0 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center">
              <span className="animate-idea-pulse absolute h-20 w-20 rounded-full bg-[radial-gradient(circle,rgba(52,219,230,0.58)_0%,rgba(52,219,230,0.18)_38%,transparent_68%)] blur-lg md:h-24 md:w-24" />
              <span className="absolute h-9 w-9 rounded-full bg-[radial-gradient(circle,rgba(52,219,230,0.9)_0%,rgba(52,219,230,0.45)_42%,transparent_72%)] blur-[5px] md:h-11 md:w-11" />
              <span className="relative h-4 w-4 rounded-full bg-[radial-gradient(circle,rgba(175,250,255,1)_0%,rgba(52,219,230,0.95)_45%,transparent_82%)] blur-[2px] shadow-[0_0_22px_6px_rgba(52,219,230,0.75)] md:h-5 md:w-5" />
            </div>
            <h2 className="relative z-10 text-balance text-[clamp(1.85rem,4.8vw,3rem)] font-bold leading-[1.22] tracking-[-0.025em] text-[#eef4f7]">
              ایده یا نیازتان را مطرح کنید
            </h2>
          </div>
          <p className="mx-auto mt-5 max-w-[46ch] text-[0.9375rem] leading-[1.9] text-[#94a8b3] md:text-[1.03rem]">
            چه ایده‌ای برای ساخت یک محصول دیجیتال در ذهن دارید، چه برای کسب‌وکارتان به یک وب‌سایت یا راهکار نرم‌افزاری نیاز دارید، خوشحال می‌شوم درباره آن صحبت کنیم. نیازها و اهداف شما را بررسی می‌کنیم تا راهکار مناسب و مسیر اجرای آن مشخص شود.
          </p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <a
              href="/assistant?intent=collaborate"
              className="inline-flex h-11 items-center justify-center rounded-full bg-[#e6eff3] px-7 text-[13.5px] font-semibold text-[#0a1016] shadow-[0_0_24px_rgba(143,202,214,0.18)] transition-all duration-200 hover:bg-white hover:shadow-[0_0_28px_rgba(52,219,230,0.28)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#34dbe6]/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a1016]"
            >
              ثبت درخواست
            </a>
            <a
              href="/contact"
              className="group inline-flex h-11 items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-7 text-[13.5px] font-medium text-[#eef4f7] transition-colors duration-200 hover:border-white/35 hover:bg-white/[0.07] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#34dbe6]/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a1016]"
            >
              <span>تماس با من</span>
              <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-0.5" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12.5 8h-9" />
                <path d="M7.5 4L3.5 8l4 4" />
              </svg>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <SiteFooter />
    </div>
  );
}
