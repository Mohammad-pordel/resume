"use client";

import { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { gsap } from "gsap";
import { FEATURED_PROJECTS, toPersianCounter } from "@/data/projects";
import ProjectPreview from "./ProjectPreview";

const INITIAL_SLIDE = Math.max(
  0,
  FEATURED_PROJECTS.findIndex((project) => project.isReal)
);

function CarouselFallback() {
  const initial = FEATURED_PROJECTS[INITIAL_SLIDE];
  const totalFormatted = toPersianCounter(FEATURED_PROJECTS.length);
  const currentFormatted = toPersianCounter(INITIAL_SLIDE + 1);

  return (
    <div aria-hidden="true">
      <div className="flex justify-center py-5 sm:py-7">
        <div className="relative aspect-[4/5] w-[min(74vw,272px)] overflow-hidden rounded-[22px] border border-[#34dbe6]/35 bg-[#0b141d] shadow-[0_30px_68px_-22px_rgba(0,0,0,0.92),0_0_40px_-14px_rgba(52,219,230,0.28)] sm:w-[324px] sm:rounded-[26px] lg:w-[320px] xl:w-[360px]">
          <ProjectPreview project={initial} priority />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[44%] bg-gradient-to-t from-[#050a0f]/95 via-[#050a0f]/58 to-transparent sm:h-[58%] sm:from-[#050a0f] sm:via-[#050a0f]/72" />
        </div>
      </div>
      <div className="mt-2 flex items-center justify-between gap-3 px-1 sm:gap-4 sm:px-6 lg:px-4">
        <div className="flex items-baseline gap-2 sm:gap-2.5">
          <span className="text-xl font-bold leading-none text-[#eef4f7] sm:text-2xl">{currentFormatted}</span>
          <span className="text-[11px] text-white/35 sm:text-xs">/ {totalFormatted}</span>
          <span className="text-[11.5px] text-[#8ea3af] sm:text-xs">{initial.title}</span>
        </div>
        <div className="flex items-center gap-1">
          {FEATURED_PROJECTS.map((project, index) => (
            <span
              key={project.id}
              className={`h-[2.5px] rounded-full ${
                index === INITIAL_SLIDE ? "w-6 bg-[#34dbe6]/70 sm:w-9" : "w-3 bg-white/22 sm:w-4"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

// Client-only dynamic import prevents Swiper's internal `new Date()` timestamps from breaking Next.js 16 Cache Components prerendering.
const ProjectsCoverflowCarousel = dynamic(() => import("./ProjectsCoverflowCarousel"), {
  ssr: false,
  loading: () => <CarouselFallback />,
});

export default function ProjectsShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const hasAnimatedRef = useRef(false);

  // Subtle viewport entrance animation matching site conventions
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const targets = gsap.utils.toArray<HTMLElement>("[data-showcase-reveal]", section);

    if (prefersReduced || !targets.length || hasAnimatedRef.current) {
      gsap.set(targets, { clearProps: "transform,opacity" });
      return;
    }

    let tween: gsap.core.Tween | null = null;
    gsap.set(targets, { opacity: 0, y: 22 });

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || hasAnimatedRef.current) return;
        observer.disconnect();

        tween = gsap.to(targets, {
          opacity: 1,
          y: 0,
          duration: 0.75,
          stagger: 0.09,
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

  const totalFormatted = toPersianCounter(FEATURED_PROJECTS.length);

  return (
    <section
      ref={sectionRef}
      id="work"
      dir="rtl"
      aria-labelledby="projects-showcase-heading"
      className="relative scroll-mt-16 overflow-x-clip border-t border-white/[0.06] bg-[#0a1016] px-5 py-14 text-[#eef4f7] sm:py-16 md:px-10 md:py-28"
    >
      {/* Subtle architectural background texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(143,202,214,0.032)_1px,transparent_1px),linear-gradient(to_bottom,rgba(143,202,214,0.032)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_75%_65%_at_30%_50%,#000_18%,transparent_80%)]"
      />

      <div className="relative mx-auto max-w-6xl">
        <div className="grid grid-cols-1 items-center gap-8 sm:gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-10 xl:gap-14">
          {/* Right Column (40–45% in RTL): Editorial Persian Introduction */}
          <div className="relative z-10 flex flex-col items-start text-right">
            <span
              data-showcase-reveal
              className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#8fcad6] md:gap-2 md:text-xs will-change-transform"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#34dbe6]" aria-hidden="true" />
              نمونه‌کارهای منتخب
            </span>

            <h2
              id="projects-showcase-heading"
              data-showcase-reveal
              className="mt-3 text-balance text-[clamp(1.375rem,5vw,1.8rem)] font-bold leading-[1.36] tracking-[-0.02em] text-[#eef4f7] md:mt-4 md:text-[clamp(1.75rem,3.1vw,2.45rem)] md:leading-[1.32] md:tracking-[-0.025em] will-change-transform"
            >
              از ایده تا محصول؛
              <span className="mt-0.5 block md:mt-1">
                اینجا <span className="whitespace-nowrap text-[#8fcad6]">نتیجه‌ی ساختن</span> را ببینید.
              </span>
            </h2>

            <p
              data-showcase-reveal
              className="mt-3.5 max-w-[42ch] text-[0.8125rem] leading-[1.85] text-[#94a8b3] sm:text-[0.875rem] md:mt-5 md:text-[clamp(0.92rem,1.4vw,1.02rem)] md:leading-[1.9] will-change-transform"
            >
              نمونه‌هایی از وب‌سایت‌ها، وب‌اپلیکیشن‌ها و راهکارهای دیجیتال که با تمرکز بر سرعت، ساختار منسجم و حل نیازهای واقعی طراحی و پیاده‌سازی شده‌اند.
            </p>

            {/* Total projects meta & CTA */}
            <div
              data-showcase-reveal
              className="mt-5 flex flex-wrap items-center gap-2.5 md:mt-8 md:gap-4 will-change-transform"
            >
              <Link
                href="/projects"
                prefetch={false}
                className="group inline-flex h-10 items-center justify-center gap-2 rounded-full bg-[#e6eff3] px-5 text-[12.5px] font-semibold text-[#0a1016] shadow-[0_0_24px_rgba(52,219,230,0.2)] transition-all duration-200 hover:bg-white hover:shadow-[0_0_32px_rgba(52,219,230,0.34)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#34dbe6]/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a1016] md:h-11 md:gap-2.5 md:px-7 md:text-[13.5px]"
              >
                <span>مشاهده همه پروژه‌ها</span>
                <svg
                  viewBox="0 0 16 16"
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-1"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12.5 8h-9" />
                  <path d="M7.5 4 3.5 8l4 4" />
                </svg>
              </Link>

              <div className="inline-flex h-10 items-center gap-1.5 rounded-full border border-white/[0.08] bg-white/[0.025] px-3.5 text-[11px] text-[#9eb3be] md:h-11 md:gap-2 md:px-4 md:text-xs">
                <span className="font-semibold text-[#eef4f7]">{totalFormatted}</span>
                <span>پروژه منتخب</span>
              </div>
            </div>
          </div>

          {/* Left Column (55–60% in RTL): Layered Swiper Coverflow Carousel */}
          <div data-showcase-reveal className="relative min-w-0 will-change-transform">
            {/* Soft cyan radial lighting behind the active card */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-[44%] h-[16rem] w-[16rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(52,219,230,0.18)_0%,rgba(52,219,230,0.05)_42%,transparent_72%)] blur-2xl sm:h-[29rem] sm:w-[29rem] lg:h-[32rem] lg:w-[32rem]"
            />

            <ProjectsCoverflowCarousel />
          </div>
        </div>
      </div>
    </section>
  );
}
