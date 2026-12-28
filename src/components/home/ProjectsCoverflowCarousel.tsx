"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { A11y, EffectCoverflow, Keyboard } from "swiper/modules";
import type { Swiper as SwiperInstance } from "swiper";
import { FEATURED_PROJECTS, toPersianCounter } from "@/data/projects";
import ProjectPreview from "./ProjectPreview";

import "swiper/css";
import "swiper/css/effect-coverflow";

const INITIAL_SLIDE = Math.max(
  0,
  FEATURED_PROJECTS.findIndex((project) => project.isReal)
);

export default function ProjectsCoverflowCarousel() {
  const swiperRef = useRef<SwiperInstance | null>(null);
  const [activeIndex, setActiveIndex] = useState(INITIAL_SLIDE);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const applyPreference = () => setReduceMotion(mq.matches);

    applyPreference();
    mq.addEventListener("change", applyPreference);
    return () => mq.removeEventListener("change", applyPreference);
  }, []);

  const isBeginning = activeIndex === 0;
  const isEnd = activeIndex === FEATURED_PROJECTS.length - 1;

  const handlePrev = () => {
    if (!isBeginning) swiperRef.current?.slidePrev();
  };

  const handleNext = () => {
    if (!isEnd) swiperRef.current?.slideNext();
  };

  const handleGoTo = (index: number) => {
    swiperRef.current?.slideTo(index);
  };

  const totalFormatted = toPersianCounter(FEATURED_PROJECTS.length);
  const currentFormatted = toPersianCounter(activeIndex + 1);
  const activeProject = FEATURED_PROJECTS[activeIndex] ?? FEATURED_PROJECTS[INITIAL_SLIDE];

  return (
    <div className="relative">
      {/* Carousel Stage with Overlaid Circular Side Controls */}
      <div className="relative -mx-5 overflow-hidden px-2 sm:mx-0 sm:overflow-visible sm:px-0">
        <Swiper
          modules={[EffectCoverflow, Keyboard, A11y]}
          dir="rtl"
          effect="coverflow"
          centeredSlides
          slidesPerView="auto"
          grabCursor
          preventInteractionOnTransition={false}
          initialSlide={INITIAL_SLIDE}
          speed={reduceMotion ? 0 : 600}
          watchSlidesProgress
          keyboard={{ enabled: true, onlyInViewport: true }}
          a11y={{
            enabled: true,
            prevSlideMessage: "پروژه قبلی",
            nextSlideMessage: "پروژه بعدی",
            firstSlideMessage: "اولین پروژه",
            lastSlideMessage: "آخرین پروژه",
            paginationBulletMessage: "رفتن به پروژه {{index}}",
          }}
          coverflowEffect={{
            rotate: 10,
            stretch: 54,
            depth: 150,
            modifier: 1,
            slideShadows: false,
          }}
          breakpoints={{
            640: {
              coverflowEffect: {
                rotate: 11,
                stretch: 68,
                depth: 175,
                modifier: 1,
                slideShadows: false,
              },
            },
            1024: {
              coverflowEffect: {
                rotate: 12,
                stretch: 82,
                depth: 195,
                modifier: 1,
                slideShadows: false,
              },
            },
            1280: {
              coverflowEffect: {
                rotate: 12,
                stretch: 92,
                depth: 210,
                modifier: 1,
                slideShadows: false,
              },
            },
          }}
          onSwiper={(instance) => {
            swiperRef.current = instance;
            setActiveIndex(instance.activeIndex);
          }}
          onSlideChange={(instance) => {
            setActiveIndex(instance.activeIndex);
          }}
          className="projects-showcase-swiper"
          aria-label="گالری نمونه‌کارها"
        >
          {FEATURED_PROJECTS.map((project, index) => {
            const isActive = index === activeIndex;
            return (
              <SwiperSlide key={project.id}>
                <div className="relative py-2">
                  <Link
                    href={project.href}
                    prefetch={false}
                    tabIndex={isActive ? 0 : -1}
                    draggable={false}
                    aria-label={
                      isActive
                        ? `مشاهده جزئیات پروژه ${project.title}`
                        : `انتخاب پروژه ${project.title}`
                    }
                    onClick={(e) => {
                      if (!isActive) {
                        e.preventDefault();
                        handleGoTo(index);
                      }
                    }}
                    className="project-card-surface group/card relative block aspect-[4/5] w-full cursor-pointer overflow-hidden rounded-[22px] border border-white/[0.1] bg-[#0b141d] transition-[border-color,box-shadow,transform] duration-500 active:scale-[0.985] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#34dbe6]/80 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a1016] sm:rounded-[26px]"
                  >
                    {/* Primary Project Image */}
                    <ProjectPreview project={project} priority={index === INITIAL_SLIDE} />

                    {/* Top & bottom editorial scrims — seamless, no nested box clutter */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#050a0f]/75 via-[#050a0f]/30 to-transparent"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-[44%] bg-gradient-to-t from-[#050a0f]/95 via-[#050a0f]/58 to-transparent sm:h-[58%] sm:from-[#050a0f] sm:via-[#050a0f]/72"
                    />

                    {/* Subtle top highlight hairline on active card */}
                    <div
                      aria-hidden="true"
                      className="project-card-rim pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-l from-transparent via-[#34dbe6]/75 to-transparent opacity-0 transition-opacity duration-500"
                    />

                    {/* Minimal Top Chrome: consistent frosted pills across all cards */}
                    <div className="pointer-events-none absolute inset-x-3 top-3 flex items-center justify-between gap-2 sm:inset-x-4 sm:top-4">
                      <span className="inline-flex min-w-0 items-center gap-1.5 truncate rounded-full border border-white/[0.14] bg-[#070e15]/68 px-2.5 py-0.5 text-[9.5px] font-medium text-[#dce8ee] backdrop-blur-md sm:px-3 sm:py-1 sm:text-[10.5px]">
                        <span
                          className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                            project.status === "در حال توسعه"
                              ? "bg-amber-300 shadow-[0_0_8px_rgba(252,211,77,0.65)]"
                              : "bg-[#34dbe6] shadow-[0_0_8px_rgba(52,219,230,0.6)]"
                          }`}
                          aria-hidden="true"
                        />
                        <span className="truncate">{project.category}</span>
                      </span>

                      <span
                        className={`inline-flex shrink-0 items-center rounded-full border px-2 py-0.5 text-[10px] font-semibold backdrop-blur-md transition-colors duration-300 sm:px-2.5 sm:text-[11px] ${
                          isActive
                            ? "border-[#34dbe6]/35 bg-[#070e15]/75 text-[#eef4f7]"
                            : "border-white/[0.12] bg-[#070e15]/62 text-white/65"
                        }`}
                      >
                        {project.number}
                      </span>
                    </div>

                    {/* Bottom Editorial Content — clean gradient on mobile, structured frosted glass on desktop */}
                    <div className="project-card-panel absolute inset-x-0 bottom-0 p-3.5 sm:border-t sm:border-white/[0.12] sm:bg-[#071018]/72 sm:px-5 sm:py-4 sm:shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] sm:backdrop-blur-xl xl:px-6 xl:py-5">
                      {/* Row 1: Title (+ status on in-dev) aligned cleanly with circular CTA */}
                      <div className="flex items-center justify-between gap-2.5 sm:gap-3">
                        <div className="min-w-0 flex-1">
                          {project.status === "در حال توسعه" && (
                            <span className="mb-1 inline-flex items-center gap-1 text-[9.5px] font-medium text-amber-200/90 sm:hidden">
                              <span className="h-1.5 w-1.5 rounded-full bg-amber-300" aria-hidden="true" />
                              {project.status}
                            </span>
                          )}

                          <div className="flex items-center gap-2">
                            <h3 className="truncate text-[0.95rem] font-bold leading-snug tracking-[-0.015em] text-[#eef4f7] sm:text-[1.16rem] xl:text-[1.22rem]">
                              {project.title}
                            </h3>
                            {project.status === "در حال توسعه" && (
                              <span className="hidden shrink-0 items-center rounded-full border border-amber-300/30 bg-amber-300/10 px-2 py-0.5 text-[9.5px] font-medium text-amber-200 sm:inline-flex">
                                {project.status}
                              </span>
                            )}
                          </div>
                        </div>

                        <span
                          aria-hidden="true"
                          className="project-card-cta grid h-8 w-8 shrink-0 place-items-center rounded-full border border-white/25 bg-[#eef4f7] text-[#081016] shadow-[0_6px_18px_rgba(0,0,0,0.4)] transition-all duration-300 group-hover/card:border-[#34dbe6] group-hover/card:bg-[#34dbe6] group-hover/card:shadow-[0_0_22px_rgba(52,219,230,0.45)] sm:h-9 sm:w-9"
                        >
                          <svg
                            viewBox="0 0 16 16"
                            className="h-3.5 w-3.5 transition-transform duration-300 group-hover/card:-translate-x-0.5 group-hover/card:-translate-y-0.5"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.95"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M11.5 11.5 4.5 4.5" />
                            <path d="M4.5 10V4.5H10" />
                          </svg>
                        </span>
                      </div>

                      {/* Row 2: Full-width balanced description on desktop (fixed min-height keeps all cards aligned) */}
                      <p className="project-card-meta mt-2 hidden min-h-[2.6rem] line-clamp-2 text-[12px] leading-[1.7] text-[#c2d3dc] transition-all duration-500 sm:block xl:text-[12.5px]">
                        {project.description}
                      </p>

                      {/* Row 3: Clean single-line tech metadata + action cue */}
                      <div className="project-card-meta mt-3 hidden items-center justify-between gap-3 border-t border-white/[0.09] pt-2.5 transition-all duration-500 sm:flex">
                        <div className="flex min-w-0 items-center gap-1.5 overflow-hidden text-[10.5px] font-medium text-[#a3b9c4]">
                          {project.tags.slice(0, 3).map((tag, tagIdx) => (
                            <span key={tag.label} className="inline-flex min-w-0 items-center gap-1.5">
                              {tagIdx > 0 && (
                                <span className="h-1 w-1 shrink-0 rounded-full bg-white/25" aria-hidden="true" />
                              )}
                              <span
                                dir={tag.dir ?? "rtl"}
                                className={`truncate ${tag.dir === "ltr" ? "font-mono text-[10px]" : ""}`}
                              >
                                {tag.label}
                              </span>
                            </span>
                          ))}
                        </div>
                        <span className="inline-flex shrink-0 items-center gap-1 text-[10.5px] font-semibold text-[#8fcad6] transition-colors duration-300 group-hover/card:text-[#eef4f7]">
                          <span>جزئیات</span>
                          <svg
                            viewBox="0 0 12 12"
                            className="h-3 w-3 transition-transform duration-300 group-hover/card:-translate-x-0.5"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.6"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                          >
                            <path d="M7.5 2.5 4 6l3.5 3.5" />
                          </svg>
                        </span>
                      </div>
                    </div>
                  </Link>
                </div>
              </SwiperSlide>
            );
          })}
        </Swiper>

        {/* Overlaid Side Prev / Next Circular Buttons */}
        <button
          type="button"
          onClick={handlePrev}
          disabled={isBeginning}
          aria-label="پروژه قبلی"
          className="absolute right-2 top-[46%] z-20 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full border border-white/20 bg-[#091119]/82 text-[#eef4f7] shadow-[0_10px_28px_rgba(0,0,0,0.55)] backdrop-blur-md transition-all duration-200 hover:border-[#34dbe6]/60 hover:bg-[#0d1c27]/95 hover:text-white active:scale-95 disabled:pointer-events-none disabled:opacity-30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#34dbe6]/80 sm:right-2 sm:top-1/2 sm:h-11 sm:w-11 lg:-right-2 xl:right-1"
        >
          <svg
            viewBox="0 0 16 16"
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.85"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M6.25 3.75 10.5 8l-4.25 4.25" />
          </svg>
        </button>

        <button
          type="button"
          onClick={handleNext}
          disabled={isEnd}
          aria-label="پروژه بعدی"
          className="absolute left-2 top-[46%] z-20 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full border border-white/20 bg-[#091119]/82 text-[#eef4f7] shadow-[0_10px_28px_rgba(0,0,0,0.55)] backdrop-blur-md transition-all duration-200 hover:border-[#34dbe6]/60 hover:bg-[#0d1c27]/95 hover:text-white active:scale-95 disabled:pointer-events-none disabled:opacity-30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#34dbe6]/80 sm:left-2 sm:top-1/2 sm:h-11 sm:w-11 lg:-left-2 xl:left-1"
        >
          <svg
            viewBox="0 0 16 16"
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.85"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M9.75 3.75 5.5 8l4.25 4.25" />
          </svg>
        </button>
      </div>

      {/* Editorial Footer Bar: Bold Counter + Active Title (Right) & Line Pagination (Left) */}
      <div className="mt-2 flex items-center justify-between gap-3 px-1 sm:mt-4 sm:gap-4 sm:px-6 lg:px-4">
        <div aria-live="polite" className="flex min-w-0 items-center gap-2 text-right sm:gap-3">
          <div className="flex shrink-0 items-baseline gap-1 sm:gap-1.5">
            <span className="text-xl font-bold leading-none tracking-tight text-[#eef4f7] sm:text-2xl">
              {currentFormatted}
            </span>
            <span className="text-[11px] font-medium text-white/35 sm:text-xs">/ {totalFormatted}</span>
          </div>
          <span className="h-3.5 w-px shrink-0 bg-white/15" aria-hidden="true" />
          <span className="truncate text-[11.5px] font-medium text-[#9eb3be] sm:text-xs">
            {activeProject.title}
          </span>
        </div>

        <div role="tablist" aria-label="انتخاب پروژه" className="flex items-center gap-0.5">
          {FEATURED_PROJECTS.map((project, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={project.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`نمایش پروژه ${project.title}`}
                onClick={() => handleGoTo(index)}
                className="group flex h-9 min-w-[1.6rem] items-center justify-center px-0.5 focus-visible:rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#34dbe6]/75 sm:h-11 sm:min-w-[2.25rem] sm:px-1"
              >
                <span
                  className={`block h-[2.5px] rounded-full transition-all duration-300 ${
                    isActive
                      ? "w-6 bg-[#34dbe6] shadow-[0_0_12px_rgba(52,219,230,0.55)] sm:w-9"
                      : "w-2.5 bg-white/22 group-hover:bg-white/45 sm:w-4"
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
