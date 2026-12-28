"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

const steps = [
  {
    id: "۰۱",
    title: "ایده و هدف",
    text: "ایده یا نیاز کسب‌وکار را بررسی می‌کنیم، گزینه‌های فنی را می‌سنجیم و مسیر اجرای مناسب را روشن می‌سازیم.",
    highlights: ["شناخت نیاز", "بررسی فنی", "نقشه راه"],
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="h-5 w-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="9" className="opacity-45" />
        <polygon points="15.5 8.5 13.4 13.4 8.5 15.5 10.6 10.6 15.5 8.5" />
      </svg>
    ),
  },
  {
    id: "۰۲",
    title: "ساختار و منطق",
    text: "رابط کاربری، داده و منطق سرور را به‌صورت یک معماری منسجم و توسعه‌پذیر پیاده‌سازی می‌کنیم.",
    highlights: ["رابط کاربری", "مدل داده", "منطق سرور"],
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="h-5 w-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 3 3.5 7.5 12 12l8.5-4.5L12 3Z" />
        <path d="m3.5 12 8.5 4.5 8.5-4.5" className="opacity-70" />
        <path d="m3.5 16.5 8.5 4.5 8.5-4.5" className="opacity-45" />
      </svg>
    ),
  },
  {
    id: "۰۳",
    title: "محصول واقعی",
    text: "نسخه سریع، تمیز و آماده انتشار را تحویل می‌دهیم و پس از آن هم همراه پروژه می‌مانیم.",
    highlights: ["سرعت و کیفیت", "انتشار نهایی", "پشتیبانی"],
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="h-5 w-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M13 2 4.5 13H12l-1 9 8.5-11H12l1-9Z" />
      </svg>
    ),
  },
] as const;

const stack = [
  { name: "React", color: "#34dbe6" },
  { name: "Next.js", color: "#eef4f7" },
  { name: "TypeScript", color: "#3178c6" },
  { name: "JavaScript", color: "#f7df1e" },
  { name: "Tailwind CSS", color: "#38bdf8" },
  { name: "Node.js", color: "#68a063" },
  { name: "Express.js", color: "#c5d7e0" },
  { name: "NestJS", color: "#e0234e" },
  { name: "PostgreSQL", color: "#63a4d8" },
  { name: "MongoDB", color: "#47a248" },
  { name: "Git", color: "#f05032" },
  { name: "AI", color: "#a78bfa" },
] as const;

export default function ProcessSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const hasAnimatedRef = useRef(false);
  const [activeIndex, setActiveIndex] = useState<number>(0);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const targets = gsap.utils.toArray<HTMLElement>(
      "[data-process-reveal]",
      section
    );

    if (prefersReduced || !targets.length || hasAnimatedRef.current) {
      gsap.set(targets, { clearProps: "transform,opacity" });
      return;
    }

    let tween: gsap.core.Tween | null = null;
    gsap.set(targets, { opacity: 0, y: 20 });

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || hasAnimatedRef.current) return;
        observer.disconnect();

        tween = gsap.to(targets, {
          opacity: 1,
          y: 0,
          duration: 0.72,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform,opacity",
          onComplete: () => {
            hasAnimatedRef.current = true;
          },
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -36px 0px" }
    );

    observer.observe(section);
    return () => {
      observer.disconnect();
      tween?.kill();
      gsap.set(targets, { clearProps: "transform,opacity" });
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="process"
      dir="rtl"
      aria-labelledby="process-heading"
      className="relative scroll-mt-16 overflow-x-clip border-t border-white/[0.06] bg-[#0a1016] px-5 py-14 text-[#eef4f7] sm:py-16 md:px-10 md:py-28"
    >
      {/* Subtle ambient background glow & architectural grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(143,202,214,0.032)_1px,transparent_1px),linear-gradient(to_bottom,rgba(143,202,214,0.032)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_75%_65%_at_50%_40%,#000_18%,transparent_82%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[22rem] w-[22rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(52,219,230,0.08),transparent_68%)] blur-2xl md:h-[34rem] md:w-[56rem]"
      />

      <div className="relative mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div data-process-reveal>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#34dbe6]/20 bg-[#34dbe6]/[0.06] px-2.5 py-0.5 text-[11px] font-medium text-[#8fcad6] md:gap-2 md:px-3 md:py-1 md:text-xs">
              <span className="relative flex h-1.5 w-1.5 items-center justify-center" aria-hidden="true">
                <span className="animate-idea-pulse absolute h-full w-full rounded-full bg-[#34dbe6]/70" />
                <span className="relative h-1.5 w-1.5 rounded-full bg-[#34dbe6]" />
              </span>
              مسیر کار
            </span>

            <h2
              id="process-heading"
              className="mt-3 text-[clamp(1.32rem,4.8vw,1.75rem)] font-bold leading-[1.32] tracking-[-0.02em] text-[#eef4f7] md:mt-4 md:text-[clamp(1.65rem,4.2vw,2.6rem)] md:leading-[1.2]"
            >
              از ایده تا محصول، در سه مرحله
            </h2>
          </div>

          {/* Interactive step progress indicator (desktop) */}
          <div
            data-process-reveal
            className="hidden items-center gap-3 pb-1 md:flex"
            aria-hidden="true"
          >
            <span className="text-xs font-medium text-[#7e95a2]">
              مرحله {steps[activeIndex].id} از ۰۳
            </span>
            <div className="flex items-center gap-1.5">
              {steps.map((step, index) => {
                const isActive = index === activeIndex;
                const isPassed = index < activeIndex;
                return (
                  <button
                    key={step.id}
                    type="button"
                    tabIndex={-1}
                    onClick={() => setActiveIndex(index)}
                    className={`h-1.5 cursor-pointer rounded-full transition-all duration-300 ${
                      isActive
                        ? "w-8 bg-[#34dbe6] shadow-[0_0_12px_rgba(52,219,230,0.55)]"
                        : isPassed
                          ? "w-4 bg-[#34dbe6]/45"
                          : "w-4 bg-white/[0.14] hover:bg-white/25"
                    }`}
                  />
                );
              })}
            </div>
          </div>
        </div>

        {/* Desktop Layout (md+): Connected 3-Step Architectural Cards */}
        <div className="relative mt-12 hidden md:block lg:mt-14">
          {/* Continuous top track behind cards connecting 01 → 02 → 03 */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-10 top-[2.85rem] z-0 h-px bg-gradient-to-l from-[#34dbe6]/40 via-white/[0.12] to-[#34dbe6]/15"
          />

          <ol className="relative z-10 grid grid-cols-3 gap-5 lg:gap-6">
            {steps.map((step, index) => {
              const isActive = index === activeIndex;
              return (
                <li key={step.id} data-process-reveal className="relative flex">
                  <div
                    role="button"
                    tabIndex={0}
                    aria-pressed={isActive}
                    onMouseEnter={() => setActiveIndex(index)}
                    onFocus={() => setActiveIndex(index)}
                    onClick={() => setActiveIndex(index)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setActiveIndex(index);
                      }
                    }}
                    className={`group relative flex h-full w-full cursor-pointer flex-col overflow-hidden rounded-[24px] border p-6 text-right transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#34dbe6]/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a1016] lg:p-7 ${
                      isActive
                        ? "border-[#34dbe6]/40 bg-gradient-to-b from-[#11202c]/95 via-[#0d1720]/95 to-[#0a121a] shadow-[0_24px_60px_-24px_rgba(0,0,0,0.9),0_0_36px_-18px_rgba(52,219,230,0.38)] -translate-y-1"
                        : "border-white/[0.08] bg-gradient-to-b from-[#0f1922]/85 to-[#0b1219]/90 shadow-[0_18px_40px_-24px_rgba(0,0,0,0.75)] hover:border-white/[0.16] hover:from-[#121e28]/90"
                    }`}
                  >
                    {/* Top luminous hairline rim */}
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-[#34dbe6]/65 to-transparent transition-opacity duration-300 ${
                        isActive ? "opacity-100" : "opacity-0 group-hover:opacity-60"
                      }`}
                    />

                    {/* Soft corner radial glow */}
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute -top-12 -right-12 h-36 w-36 rounded-full bg-[radial-gradient(circle,rgba(52,219,230,0.18),transparent_70%)] transition-opacity duration-300 ${
                        isActive ? "opacity-100" : "opacity-0 group-hover:opacity-50"
                      }`}
                    />

                    {/* Oversized watermark numeral */}
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute left-5 top-3 select-none text-[4.5rem] font-bold leading-none tracking-tight transition-colors duration-300 lg:text-[5.25rem] ${
                        isActive
                          ? "text-[#34dbe6]/[0.09]"
                          : "text-white/[0.035] group-hover:text-white/[0.06]"
                      }`}
                    >
                      {step.id}
                    </span>

                    {/* Node & Icon Header */}
                    <div className="relative flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span
                          className={`grid h-11 w-11 place-items-center rounded-2xl border transition-all duration-300 ${
                            isActive
                              ? "border-[#34dbe6]/45 bg-[#34dbe6]/[0.12] text-[#7beaf2] shadow-[0_0_20px_-6px_rgba(52,219,230,0.65)]"
                              : "border-white/[0.1] bg-white/[0.035] text-[#8fcad6] group-hover:border-white/20"
                          }`}
                        >
                          {step.icon}
                        </span>
                        <span
                          className={`text-xs font-semibold tracking-wide transition-colors duration-300 ${
                            isActive ? "text-[#7beaf2]" : "text-[#7e95a2]"
                          }`}
                        >
                          گام {step.id}
                        </span>
                      </div>
                    </div>

                    {/* Title & Description */}
                    <h3 className="relative mt-7 text-[1.2rem] font-bold leading-snug text-[#eef4f7] lg:text-[1.28rem]">
                      {step.title}
                    </h3>
                    <p className="relative mt-3 flex-1 text-[0.9375rem] leading-[1.85] text-[#9bb0bc]">
                      {step.text}
                    </p>

                    {/* Footer milestone tags */}
                    <div className="relative mt-6 flex flex-wrap gap-1.5 border-t border-white/[0.06] pt-4">
                      {step.highlights.map((tag) => (
                        <span
                          key={tag}
                          className={`rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors duration-300 ${
                            isActive
                              ? "border-[#34dbe6]/25 bg-[#34dbe6]/[0.07] text-[#bfeaf0]"
                              : "border-white/[0.07] bg-white/[0.025] text-[#8ca2ae]"
                          }`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Directional connector chevron between cards (RTL: points left) */}
                  {index < steps.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -left-[1.05rem] top-[2.15rem] z-20 hidden h-6 w-6 place-items-center rounded-full border border-white/[0.12] bg-[#0a1016] text-[#8fcad6]/70 lg:grid"
                    >
                      <svg
                        viewBox="0 0 16 16"
                        className="h-3 w-3"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M9.5 4.5 6 8l3.5 3.5" />
                      </svg>
                    </span>
                  )}
                </li>
              );
            })}
          </ol>
        </div>

        {/* Mobile Layout (< md): Precision Vertical Connected Timeline */}
        <ol className="relative mt-7 space-y-3 md:hidden">
          {/* Continuous vertical timeline rail */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-5 right-[1.1rem] top-5 w-px bg-gradient-to-b from-[#34dbe6]/65 via-[#34dbe6]/25 to-white/[0.08]"
          />

          {steps.map((step, index) => {
            const isFirst = index === 0;
            return (
              <li
                key={step.id}
                data-process-reveal
                className="relative flex items-start gap-3"
              >
                {/* Timeline node on the rail */}
                <div className="relative z-10 mt-1 flex shrink-0 flex-col items-center">
                  <span
                    className={`grid h-9 w-9 place-items-center rounded-full border text-[11px] font-bold ${
                      isFirst
                        ? "border-[#34dbe6]/55 bg-[#0e202a] text-[#8cecf3] shadow-[0_0_20px_-4px_rgba(52,219,230,0.55)]"
                        : "border-white/[0.14] bg-[#0d161f] text-[#8fcad6]"
                    }`}
                  >
                    {step.id}
                  </span>
                </div>

                {/* Step Card */}
                <div className="relative min-w-0 flex-1 overflow-hidden rounded-2xl border border-white/[0.08] bg-gradient-to-b from-[#101a24]/95 to-[#0b131b]/95 p-4 shadow-[0_14px_32px_-20px_rgba(0,0,0,0.85)] sm:p-5">
                  {/* Top hairline accent on first card */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-[#34dbe6]/55 to-transparent ${
                      isFirst ? "opacity-100" : "opacity-35"
                    }`}
                  />

                  {/* Subtle watermark number */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute left-3.5 top-2 select-none text-[2.6rem] font-bold leading-none text-white/[0.035]"
                  >
                    {step.id}
                  </span>

                  <div className="relative flex items-center gap-2">
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg border border-[#34dbe6]/25 bg-[#34dbe6]/[0.08] text-[#7beaf2] [&>svg]:h-4 [&>svg]:w-4">
                      {step.icon}
                    </span>
                    <h3 className="text-[0.95rem] font-bold text-[#eef4f7]">
                      {step.title}
                    </h3>
                  </div>

                  <p className="relative mt-2 text-[0.8125rem] leading-[1.8] text-[#9bb0bc]">
                    {step.text}
                  </p>

                  <div className="relative mt-3 flex flex-wrap gap-1.5 border-t border-white/[0.06] pt-2.5">
                    {step.highlights.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2 py-0.5 text-[10px] font-medium text-[#8ca2ae]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </li>
            );
          })}
        </ol>

        {/* Tech Stack Strip */}
        <div
          data-process-reveal
          className="mt-9 border-t border-white/[0.06] pt-6 md:mt-16 md:pt-10"
        >
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2 md:mb-5">
            <div className="inline-flex items-center gap-2">
              <span
                className="h-1.5 w-1.5 rounded-full bg-[#34dbe6]/80"
                aria-hidden="true"
              />
              <span className="text-[11.5px] font-semibold text-[#c5d7e0] md:text-[13px]">
                ابزارها و تکنولوژی‌های اصلی
              </span>
            </div>
            <span className="text-[10.5px] text-[#7e95a2] md:text-[11px]">
              ۱۲ فناوری و ابزار کلیدی
            </span>
          </div>

          <div
            dir="ltr"
            className="tech-marquee-container relative overflow-hidden py-1 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]"
          >
            <div className="animate-tech-marquee flex gap-2.5 pr-2.5 md:gap-3.5 md:pr-3.5">
              {[...stack, ...stack].map((tech, index) => (
                <div
                  key={`${tech.name}-${index}`}
                  aria-hidden={index >= stack.length}
                  className="group relative flex shrink-0 items-center gap-2 overflow-hidden rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 backdrop-blur-sm transition-all duration-200 hover:border-[#34dbe6]/40 hover:bg-[#34dbe6]/[0.07] hover:shadow-[0_0_24px_-8px_rgba(52,219,230,0.4)] md:gap-2.5 md:px-5 md:py-2.5"
                >
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 shrink-0 rounded-full opacity-85 transition-transform duration-200 group-hover:scale-125 group-hover:opacity-100 md:h-2 md:w-2"
                    style={{
                      backgroundColor: tech.color,
                      boxShadow: `0 0 10px ${tech.color}99`,
                    }}
                  />
                  <span className="whitespace-nowrap font-mono text-[11px] font-medium text-[#c5d7e0] transition-colors duration-200 group-hover:text-[#eef4f7] md:text-[13px]">
                    {tech.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
