"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";

type PersonalIntroductionProps = {
  /**
   * "hero" renders inside the pinned ScrollExperience stage at scroll 0,
   * exposing data attributes so the parent GSAP timeline orchestrates the
   * portrait blend, halos, and parallax text exit.
   */
  variant?: "standalone" | "hero";
  /**
   * When variant="hero", allows layering the portrait behind the 3D WebGL canvas
   * and keeping the interactive copy/CTAs crisp above it.
   */
  part?: "full" | "portrait" | "content";
};

export default function PersonalIntroduction({
  variant = "standalone",
  part = "full",
}: PersonalIntroductionProps) {
  const isHero = variant === "hero";
  const showPortrait = part === "full" || part === "portrait";
  const showContent = part === "full" || part === "content";
  const sectionRef = useRef<HTMLElement>(null);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    if (isHero) return;
    const section = sectionRef.current;
    if (!section) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const targets = gsap.utils.toArray<HTMLElement>("[data-intro-reveal]", section);

    if (prefersReducedMotion || !targets.length || hasAnimatedRef.current) {
      gsap.set(targets, { clearProps: "transform,opacity" });
      return;
    }

    let tween: gsap.core.Tween | null = null;
    gsap.set(targets, { opacity: 0, y: 18 });

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || hasAnimatedRef.current) return;
        observer.disconnect();

        tween = gsap.to(targets, {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform,opacity",
          onComplete: () => {
            hasAnimatedRef.current = true;
          },
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -32px 0px" }
    );

    observer.observe(section);
    return () => {
      observer.disconnect();
      tween?.kill();
      gsap.set(targets, { clearProps: "transform,opacity" });
    };
  }, [isHero]);

  const innerContent = (
    <>
      {/* Mobile Layout (< md) */}
      <div
        className={`relative flex w-full flex-col justify-between overflow-hidden md:hidden ${
          isHero ? "h-full" : "min-h-[max(600px,90svh)]"
        }`}
      >
        {showPortrait && (
          <div
            data-hero-portrait="mobile"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 origin-[26%_40%] will-change-transform"
          >
            <Image
              src="/images/Gemini_Generated_Image_7cdee45a633821d6.webp"
              alt=""
              fill
              priority={isHero}
              sizes="100vw"
              className="object-cover object-[24%_28%]"
            />
            <div
              data-hero-portrait-halo="mobile"
              className="absolute inset-0 bg-[radial-gradient(ellipse_64%_46%_at_26%_42%,rgba(52,219,230,0.28),rgba(143,216,255,0.1)_46%,transparent_72%)] opacity-0 will-change-[opacity,transform]"
            />
            <div
              data-hero-scrim
              className="absolute inset-0"
            >
              <div className="absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-[#0a1016] via-[#0a1016]/55 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-l from-[#0a1016]/60 via-[#0a1016]/12 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 h-[56%] bg-gradient-to-t from-[#0a1016] via-[#0a1016]/92 via-44% to-transparent" />
            </div>
          </div>
        )}

        {showContent && (
          <>
            <div
              data-hero-intro-top
              className={`pointer-events-auto relative z-10 px-5 will-change-transform ${
                isHero ? "pt-[calc(6.5rem+env(safe-area-inset-top))]" : "pt-12"
              }`}
            >
              <span
                data-intro-reveal
                data-hero-intro-item
                className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#8fcad6] will-change-transform"
              >
                <span className="h-1 w-1 rounded-full bg-[#34dbe6]" aria-hidden="true" />
                {isHero ? "۰۱ · معرفی" : "درباره من"}
              </span>

              {isHero ? (
                <h1
                  data-intro-reveal
                  data-hero-intro-item
                  className="mt-2 text-[clamp(1.45rem,5.8vw,1.9rem)] font-bold leading-[1.28] tracking-[-0.02em] text-[#eef4f7] will-change-transform"
                >
                  سلام، من <span className="text-[#8fcad6]">محمد</span> هستم.
                </h1>
              ) : (
                <h2
                  data-intro-reveal
                  className="mt-2 text-[clamp(1.45rem,5.8vw,1.9rem)] font-bold leading-[1.28] tracking-[-0.02em] text-[#eef4f7]"
                >
                  سلام، من <span className="text-[#8fcad6]">محمد</span> هستم.
                </h2>
              )}

              <p
                data-intro-reveal
                data-hero-intro-item
                className="mt-1.5 text-[0.8125rem] font-medium leading-6 text-[#c5d7e0] sm:text-[0.875rem] will-change-transform"
              >
                مهندس نرم‌افزار و طراح محصولات دیجیتال
              </p>
            </div>

            <div className={`relative z-10 flex-1 ${isHero ? "min-h-[100px]" : "min-h-[200px]"}`} aria-hidden="true" />

            <div
              data-hero-intro-bottom
              className={`pointer-events-auto relative z-10 px-5 will-change-transform ${
                isHero ? "pb-[calc(4rem+env(safe-area-inset-bottom))]" : "pb-10"
              }`}
            >
              <p
                data-intro-reveal
                data-hero-intro-item
                className="max-w-[40ch] text-[0.8125rem] leading-[1.85] text-[#a7bac5] sm:text-[0.875rem] will-change-transform"
              >
                برای ایده‌های محصولات دیجیتال و نیازهای نرم‌افزاری کسب‌وکارها، از بررسی راهکار فنی تا طراحی و توسعه وب‌سایت و وب‌اپلیکیشن همراهتان هستم.
              </p>

              <div
                data-intro-reveal
                data-hero-intro-item
                className="mt-4 flex flex-col gap-2 min-[360px]:flex-row min-[360px]:gap-2.5 will-change-transform"
              >
                <a
                  href="/assistant?intent=collaborate"
                  className="group inline-flex h-10 shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-[#e6eff3] px-4 text-[12px] font-semibold text-[#0a1016] transition-colors duration-200 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#34dbe6]/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a1016] min-[360px]:flex-[1.6] min-[400px]:gap-2 min-[400px]:text-[12.5px] sm:h-11 sm:px-6 sm:text-[13.5px]"
                >
                  <span className="whitespace-nowrap">درخواست مشاوره</span>
                  <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover:-translate-x-0.5" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M12.5 8h-9" />
                    <path d="M7.5 4L3.5 8l4 4" />
                  </svg>
                </a>

                <a
                  href="/about"
                  className="inline-flex h-10 shrink-0 items-center justify-center whitespace-nowrap rounded-full border border-white/15 bg-[#0a1016]/60 px-4 text-[12px] font-medium text-[#eef4f7] backdrop-blur-sm transition-colors duration-200 hover:border-white/35 hover:bg-white/[0.07] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#34dbe6]/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a1016] min-[360px]:flex-1 min-[400px]:text-[12.5px] sm:h-11 sm:px-6 sm:text-[13.5px]"
                >
                  درباره من
                </a>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Desktop & Tablet Layout (md+) */}
      <div
        className={`relative hidden w-full items-center overflow-hidden md:flex ${
          isHero ? "h-full" : "min-h-[max(640px,84vh)] lg:min-h-[max(700px,88vh)]"
        }`}
      >
        {showPortrait && (
          <div
            data-hero-portrait="desktop"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 origin-[30%_32%] will-change-transform"
          >
            <Image
              src="/images/Gemini_Generated_Image_9a5ef824e1e7b219.webp"
              alt=""
              fill
              priority={isHero}
              sizes="100vw"
              className="object-cover object-[28%_18%]"
            />
            <div
              data-hero-portrait-halo="desktop"
              className="absolute inset-0 bg-[radial-gradient(ellipse_40%_58%_at_32%_34%,rgba(52,219,230,0.28),rgba(143,216,255,0.1)_46%,transparent_74%)] opacity-0 will-change-[opacity,transform]"
            />
            <div data-hero-scrim className="absolute inset-0">
              <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#0a1016] via-[#0a1016]/45 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#0a1016] via-[#0a1016]/50 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-l from-[#0a1016]/90 via-[#0a1016]/52 via-48% to-transparent" />
            </div>
          </div>
        )}

        {showContent && (
          <div className="relative z-10 mx-auto w-full max-w-6xl px-10 py-24 lg:py-28">
            <div className="grid grid-cols-12 items-center">
              <div
                data-hero-intro-desktop
                className="pointer-events-auto col-span-7 col-start-1 will-change-transform lg:col-span-6"
              >
                <span
                  data-intro-reveal
                  data-hero-intro-item
                  className="inline-flex items-center gap-2 text-xs font-medium text-[#8fcad6] will-change-transform"
                >
                  <span className="h-1 w-1 rounded-full bg-[#34dbe6]" aria-hidden="true" />
                  {isHero ? "۰۱ · معرفی" : "درباره من"}
                </span>

                {isHero ? (
                  <h1
                    data-intro-reveal
                    data-hero-intro-item
                    className="mt-4 text-[clamp(2.2rem,4vw,3.25rem)] font-bold leading-[1.2] tracking-[-0.02em] text-[#eef4f7] will-change-transform"
                  >
                    سلام، من <span className="text-[#8fcad6]">محمد</span> هستم.
                  </h1>
                ) : (
                  <h2
                    id="about-heading"
                    data-intro-reveal
                    className="mt-4 text-[clamp(2.2rem,4vw,3.25rem)] font-bold leading-[1.2] tracking-[-0.02em] text-[#eef4f7]"
                  >
                    سلام، من <span className="text-[#8fcad6]">محمد</span> هستم.
                  </h2>
                )}

                <p
                  data-intro-reveal
                  data-hero-intro-item
                  className="mt-4 text-lg font-medium leading-8 text-[#c5d7e0] will-change-transform"
                >
                  مهندس نرم‌افزار و طراح محصولات دیجیتال
                </p>

                <p
                  data-intro-reveal
                  data-hero-intro-item
                  className="mt-5 max-w-[44ch] text-[1rem] leading-[1.9] text-[#a7bac5] will-change-transform"
                >
                  برای ایده‌های محصولات دیجیتال و نیازهای نرم‌افزاری کسب‌وکارها، از بررسی راهکار فنی تا طراحی و توسعه وب‌سایت و وب‌اپلیکیشن همراهتان هستم.
                </p>

                <div
                  data-intro-reveal
                  data-hero-intro-item
                  className="mt-8 flex flex-row items-center gap-3 will-change-transform"
                >
                  <a
                    href="/assistant?intent=collaborate"
                    className="group inline-flex h-11 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#e6eff3] px-6 text-[13.5px] font-semibold text-[#0a1016] transition-colors duration-200 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#34dbe6]/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a1016]"
                  >
                    <span className="whitespace-nowrap">درخواست مشاوره</span>
                    <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover:-translate-x-0.5" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M12.5 8h-9" />
                      <path d="M7.5 4L3.5 8l4 4" />
                    </svg>
                  </a>

                  <a
                    href="/about"
                    className="inline-flex h-11 shrink-0 items-center justify-center whitespace-nowrap rounded-full border border-white/15 bg-[#0a1016]/50 px-6 text-[13.5px] font-medium text-[#eef4f7] backdrop-blur-sm transition-colors duration-200 hover:border-white/35 hover:bg-white/[0.07] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#34dbe6]/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a1016]"
                  >
                    درباره من
                  </a>
                </div>

                <div
                  data-intro-reveal
                  data-hero-intro-item
                  className="mt-9 flex items-center gap-4 border-t border-white/[0.08] pt-5 text-xs text-white/50 will-change-transform"
                >
                  <span>مهندسی محصول</span>
                  <span aria-hidden="true" className="text-white/20">·</span>
                  <span>معماری رابط کاربری</span>
                  <span aria-hidden="true" className="text-white/20">·</span>
                  <span className="inline-flex items-center gap-1.5 text-[#8fcad6]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#34dbe6]" aria-hidden="true" />
                    آماده بررسی ایده و پروژه
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );

  if (isHero) {
    return (
      <div
        data-hero-intro-root={part}
        dir="rtl"
        className="pointer-events-none absolute inset-0 h-full w-full text-[#eef4f7]"
      >
        {innerContent}
      </div>
    );
  }

  return (
    <section
      ref={sectionRef}
      id="about"
      aria-label="درباره من"
      dir="rtl"
      className="relative scroll-mt-16 overflow-hidden border-t border-white/[0.06] bg-[#0a1016] text-[#eef4f7]"
    >
      {innerContent}
    </section>
  );
}
