"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";

export default function PersonalIntroduction() {
  const sectionRef = useRef<HTMLElement>(null);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const targets = gsap.utils.toArray<HTMLElement>("[data-intro-reveal]", section);

    if (prefersReducedMotion || !targets.length) {
      gsap.set(targets, { opacity: 1, y: 0 });
      return;
    }

    gsap.set(targets, { opacity: 0, y: 22 });

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || hasAnimatedRef.current) return;
        hasAnimatedRef.current = true;
        observer.disconnect();

        gsap.to(targets, {
          opacity: 1,
          y: 0,
          duration: 0.78,
          stagger: 0.085,
          ease: "power3.out",
          clearProps: "transform,opacity",
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -32px 0px" }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      aria-label="معرفی من و درباره من"
      dir="rtl"
      className="relative scroll-mt-16 overflow-hidden bg-[#0a1016] text-white md:px-10 md:pb-24 md:pt-28 lg:px-16 lg:pb-32 lg:pt-36"
    >
      {/* ==================== MOBILE MINIMAL FULL-SIZE LAYOUT (< md) ==================== */}
      <div className="relative md:hidden">
        {/* Top Zone: Minimal Full-Width Eyebrow, Heading & Subtitle */}
        <div className="relative z-10 px-5 pb-8 pt-16 sm:px-6">
          <div
            aria-hidden="true"
            className="mb-7 h-px w-full bg-gradient-to-l from-transparent via-[#34dbe6]/30 to-transparent"
          />

          <div
            data-intro-reveal
            className="flex items-center justify-between gap-3"
          >
            <span className="inline-flex items-center gap-2 text-[11px] font-medium text-[#a9d9e7]">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-[#34dbe6] shadow-[0_0_12px_rgba(52,219,230,0.95)]"
              />
              <span>معرفی من</span>
              <span aria-hidden="true" className="text-white/25">/</span>
              <span dir="ltr" className="font-mono text-[10px] tracking-[0.2em] text-[#a9d9e7]/85">
                ABOUT ME
              </span>
            </span>
            <span dir="ltr" className="font-mono text-[10px] tracking-[0.2em] text-white/40">
              01
            </span>
          </div>

          <h2
            data-intro-reveal
            className="mt-5 text-[clamp(1.75rem,7.6vw,2.45rem)] font-bold leading-[1.25] tracking-[-0.02em] text-[#eef8fb]"
          >
            سلام، من{" "}
            <span className="relative inline-block">
              <span className="bg-gradient-to-l from-[#dff4ff] via-[#8fd8ff] to-[#34dbe6] bg-clip-text text-transparent">
                محمد
              </span>
              <span
                aria-hidden="true"
                className="absolute inset-x-0 -bottom-1 h-[2px] rounded-full bg-gradient-to-l from-[#34dbe6] via-[#8fd8ff]/75 to-transparent shadow-[0_0_12px_rgba(52,219,230,0.65)]"
              />
            </span>{" "}
            هستم.
          </h2>

          <p
            data-intro-reveal
            className="mt-3.5 flex items-center gap-2.5 text-[0.9375rem] font-medium leading-7 text-[#b3dfe9]"
          >
            <span
              aria-hidden="true"
              className="h-px w-5 shrink-0 bg-[#34dbe6]/75"
            />
            <span>مهندس نرم‌افزار و طراح محصولات دیجیتال</span>
          </p>
        </div>

        {/* Full-Size Mobile Portrait with Ambient Light Halo & Theme Color Aura (Zero text overlay) */}
        <div
          data-intro-reveal
          className="relative w-full"
        >
          {/* Outer Luminous Halo & Theme Color Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-6 -inset-y-12 bg-[radial-gradient(ellipse_80%_62%_at_34%_44%,rgba(52,219,230,0.18),rgba(56,189,248,0.07)_48%,transparent_76%)] blur-2xl"
          />

          {/* Top Luminous Theme Hairline */}
          <div
            aria-hidden="true"
            className="relative z-10 h-px w-full bg-gradient-to-l from-transparent via-[#34dbe6]/40 to-transparent"
          />

          <div className="relative w-full overflow-hidden bg-[#0a1016]">
            <Image
              src="/images/Gemini_Generated_Image_38a7548710408e68.jpeg"
              alt="پرتره محمد پردل، مهندس نرم‌افزار و طراح محصولات دیجیتال"
              width={1512}
              height={2688}
              sizes="100vw"
              className="block h-auto w-full"
            />
            {/* Ambient Cyan/Blue Theme Rim Light around Photo */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_55%_at_32%_40%,rgba(52,219,230,0.08),transparent_70%)]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#34dbe6]/[0.07] via-transparent to-[#38bdf8]/[0.06]"
            />
            {/* Seamless 4-edge Theme Vignette into #0a1016 */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_88%_86%_at_38%_44%,transparent_54%,rgba(10,16,22,0.72)_88%,#0a1016_100%)]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#0a1016] to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0a1016] to-transparent"
            />
          </div>

          {/* Bottom Luminous Theme Hairline */}
          <div
            aria-hidden="true"
            className="relative z-10 h-px w-full bg-gradient-to-l from-transparent via-[#34dbe6]/35 to-transparent"
          />
        </div>

        {/* Bottom Zone: Full-Width Bio & Full-Size Buttons */}
        <div className="relative z-10 px-5 pb-16 pt-8 sm:px-6">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-[radial-gradient(ellipse_80%_100%_at_50%_0%,rgba(52,219,230,0.07),transparent_75%)]"
          />

          <p
            data-intro-reveal
            className="relative text-[0.95rem] leading-[1.95] text-[#b4cad6]"
          >
            تمرکز من بر مهندسی سیستم‌های وب مقیاس‌پذیر، طراحی رابط‌های کاربری دقیق و تبدیل ایده‌های پیچیده به محصولات دیجیتال ماندگار و کارآمد است.
          </p>

          <div
            data-intro-reveal
            className="relative mt-7 flex w-full flex-col gap-3"
          >
            <a
              href="#work"
              className="group inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full bg-gradient-to-l from-[#c5e7ef] to-[#e2f5fa] px-6 text-sm font-semibold text-[#0b151b] shadow-[0_10px_32px_-8px_rgba(52,219,230,0.45)] transition-all duration-200 hover:brightness-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#34dbe6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a1016]"
            >
              <span>مشاهده پروژه‌ها</span>
              <span
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:-translate-x-0.5 group-hover:translate-y-0.5"
              >
                ↙
              </span>
            </a>

            <a
              href="/order-project"
              className="inline-flex min-h-[52px] w-full items-center justify-center rounded-full border border-[#34dbe6]/25 bg-[#0d1924]/70 px-6 text-sm font-medium text-[#eef8fb] backdrop-blur-md transition-all duration-200 hover:border-[#34dbe6]/60 hover:bg-[#34dbe6]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#34dbe6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a1016]"
            >
              شروع همکاری
            </a>
          </div>
        </div>
      </div>

      {/* ==================== DESKTOP & TABLET EDITORIAL LAYOUT (md+) ==================== */}
      <div className="hidden md:block">
        {/* Seamless visual bridge from ScrollExperience: continuous blueprint grid fading in gently from the top */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(169,217,231,0.032)_1px,transparent_1px),linear-gradient(90deg,rgba(169,217,231,0.032)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:linear-gradient(to_bottom,transparent,black_16%,black_88%,transparent)]"
        />

        {/* Soft top atmospheric bridge echoing the hero's ambient cyan/navy glow without a hard seam */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-44 bg-[radial-gradient(ellipse_75%_100%_at_50%_0%,rgba(52,219,230,0.065),transparent_75%)]"
        />

        {/* Restrained ambient lighting behind the portrait column */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_48%_60%_at_22%_52%,rgba(52,219,230,0.075),transparent_72%)]"
        />

        <div className="relative mx-auto max-w-7xl">
          {/* Subtle centered hairline bridge inside the container rather than a full-bleed hard border */}
          <div
            aria-hidden="true"
            className="mb-14 h-px w-full bg-gradient-to-l from-transparent via-white/[0.1] to-transparent"
          />

          <div className="grid grid-cols-12 items-center gap-x-8 gap-y-0 lg:gap-x-14 xl:gap-x-16">
            {/* 1–3. Identifier, Heading & Title */}
            <div className="col-span-7 col-start-1 row-start-1 self-end pb-5 lg:pb-6">
              {/* Desktop & Tablet eyebrow */}
              <div
                data-intro-reveal
                className="flex items-center gap-4"
              >
                <span className="inline-flex items-center gap-2.5 text-xs font-medium tracking-wide text-[#a9d9e7]">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-[#34dbe6] shadow-[0_0_10px_rgba(52,219,230,0.9)]"
                  />
                  <span>معرفی من</span>
                  <span aria-hidden="true" className="text-white/25">/</span>
                  <span dir="ltr" className="font-mono text-[11px] tracking-[0.22em] text-[#a9d9e7]/85">
                    ABOUT ME
                  </span>
                </span>
                <span aria-hidden="true" className="h-px max-w-[140px] flex-1 bg-gradient-to-l from-white/20 to-transparent" />
                <span dir="ltr" className="font-mono text-[11px] tracking-[0.2em] text-white/35">
                  01
                </span>
              </div>

              {/* Main Heading */}
              <h2
                id="about-heading"
                data-intro-reveal
                className="mt-6 text-[clamp(1.55rem,6.8vw,3.35rem)] font-bold leading-[1.2] tracking-[-0.02em] text-[#eef8fb]"
              >
                سلام، من{" "}
                <span className="relative inline-block">
                  <span className="bg-gradient-to-l from-[#dff4ff] via-[#8fd8ff] to-[#34dbe6] bg-clip-text text-transparent">
                    محمد
                  </span>
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-1 h-[2px] rounded-full bg-gradient-to-l from-[#34dbe6] via-[#8fd8ff]/70 to-transparent"
                  />
                </span>{" "}
                هستم.
              </h2>

              {/* Professional Title */}
              <p
                data-intro-reveal
                className="mt-5 flex items-start gap-2.5 text-lg font-medium leading-8 text-[#a9d9e7]/90"
              >
                <span
                  aria-hidden="true"
                  className="mt-3 h-px w-6 shrink-0 bg-[#34dbe6]/65"
                />
                <span>مهندس نرم‌افزار و طراح محصولات دیجیتال</span>
              </p>
            </div>

            {/* 4. Portrait Frame */}
            <div
              data-intro-reveal
              className="col-span-5 col-start-8 row-span-2 row-start-1"
            >
              <div className="relative mx-auto w-full">
                {/* Minimal editorial corner accents */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-2 -top-2 z-10 h-5 w-5 border-r border-t border-[#34dbe6]/55"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-2 -left-2 z-10 h-5 w-5 border-b border-l border-[#34dbe6]/55"
                />

                {/* Subtle backdrop offset frame on desktop */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-3 -left-3 h-full w-full rounded-sm border border-white/[0.07] bg-white/[0.015]"
                />

                <figure className="relative overflow-hidden rounded-sm border border-white/12 bg-[#0d1620] shadow-[0_24px_60px_-20px_rgba(0,0,0,0.9)]">
                  <div className="relative aspect-[4/5] w-full overflow-hidden">
                    <Image
                      src="/images/portrait.webp"
                      alt="پرتره محمد پردل، مهندس نرم‌افزار و طراح محصولات دیجیتال"
                      fill
                      sizes="(max-width: 1023px) 42vw, 480px"
                      className="object-cover object-[50%_20%] transition-transform duration-700 ease-out hover:scale-[1.02]"
                    />
                    {/* Restrained edge vignette so the portrait blends naturally into the dark navy canvas */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0a1016]/65 via-transparent to-[#0a1016]/15"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/10"
                    />
                  </div>

                  {/* Editorial micro-label bar */}
                  <figcaption
                    dir="ltr"
                    className="flex items-center justify-between gap-2 whitespace-nowrap border-t border-white/10 bg-[#0a1016]/85 px-3.5 py-2.5 font-mono text-[9px] tracking-[0.14em] text-[#a9d9e7]/75 lg:px-4 lg:text-[10px] lg:tracking-[0.2em]"
                  >
                    <span className="flex items-center gap-2">
                      <span className="h-1 w-1 rounded-full bg-[#34dbe6]" aria-hidden="true" />
                      MOHAMMAD PORDEL
                    </span>
                    <span className="text-white/40">PORTRAIT // 01</span>
                  </figcaption>
                </figure>
              </div>
            </div>

            {/* 5–6. Description & CTAs */}
            <div className="col-span-7 col-start-1 row-start-2 self-start">
              <div
                aria-hidden="true"
                data-intro-reveal
                className="h-px w-20 bg-gradient-to-l from-[#34dbe6]/55 to-transparent"
              />

              <p
                data-intro-reveal
                className="mt-5 max-w-xl text-base leading-[1.95] text-[#9ab3bf] lg:text-[1.0625rem]"
              >
                تمرکز من بر مهندسی سیستم‌های وب مقیاس‌پذیر، طراحی رابط‌های کاربری دقیق و تبدیل ایده‌های پیچیده به محصولات دیجیتال ماندگار و کارآمد است.
              </p>

              {/* CTA Buttons */}
              <div
                data-intro-reveal
                className="mt-8 flex flex-row items-center gap-4"
              >
                <a
                  href="#work"
                  className="group inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#c5e7ef] px-7 text-sm font-semibold text-[#0b151b] transition-all duration-200 hover:bg-white hover:shadow-[0_0_28px_rgba(169,217,231,0.4)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#34dbe6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a1016]"
                >
                  <span>مشاهده پروژه‌ها</span>
                  <span
                    aria-hidden="true"
                    className="transition-transform duration-200 group-hover:-translate-x-0.5 group-hover:translate-y-0.5"
                  >
                    ↙
                  </span>
                </a>

                <a
                  href="/order-project"
                  className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-white/20 bg-white/[0.035] px-7 text-sm font-medium text-[#eef8fb] transition-all duration-200 hover:border-[#34dbe6]/60 hover:bg-white/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#34dbe6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a1016]"
                >
                  شروع همکاری
                </a>
              </div>

              {/* Subtle technical metadata strip on desktop */}
              <div
                data-intro-reveal
                dir="ltr"
                className="mt-8 hidden items-center gap-5 border-t border-white/[0.08] pt-5 font-mono text-[10px] tracking-[0.2em] text-white/40 lg:flex"
              >
                <span>PRODUCT ENGINEERING</span>
                <span aria-hidden="true" className="text-white/20">·</span>
                <span>UI ARCHITECTURE</span>
                <span aria-hidden="true" className="text-white/20">·</span>
                <span className="text-[#a9d9e7]/70">AVAILABLE FOR COLLABORATION</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
