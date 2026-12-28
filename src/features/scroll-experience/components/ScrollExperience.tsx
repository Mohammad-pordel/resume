"use client";

import { Component, useEffect, useRef, useState, type ReactNode } from "react";
import dynamic from "next/dynamic";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import PersonalIntroduction from "@/components/home/PersonalIntroduction";
import { TECH_STACK } from "./TechIcons";

const Scene = dynamic(() => import("./Scene"), {
  ssr: false,
  loading: () => <div className="h-full w-full" aria-hidden="true" />,
});

// If WebGL fails at runtime, the page keeps its background and text instead of crashing.
class SceneBoundary extends Component<{ children: ReactNode; fallback?: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? (this.props.fallback ?? null) : this.props.children;
  }
}

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

const stages = [
  { id: "۰۱", label: "معرفی" },
  { id: "۰۲", label: "مهندسی" },
  { id: "۰۳", label: "محصول" },
];

export default function ScrollExperience() {
  const sectionRef = useRef<HTMLElement>(null);
  const engineeringRef = useRef<HTMLDivElement>(null);
  const productRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const cueRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const secondaryGlowRef = useRef<HTMLDivElement>(null);
  const haloRingRef = useRef<HTMLDivElement>(null);
  const stageBarRef = useRef<HTMLDivElement>(null);
  const mobileBackdropRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef({ progress: 0 });
  const [active, setActive] = useState(true);
  const [webgl, setWebgl] = useState(true);
  const [reduceMotion, setReduceMotion] = useState(false);

  // Capability checks: skip the 3D scene on software-rendered / WebGL-less devices, honour reduced motion.
  useEffect(() => {
    try {
      const probe = document.createElement("canvas");
      const gl = (probe.getContext("webgl2", { failIfMajorPerformanceCaveat: true }) ||
        probe.getContext("webgl", { failIfMajorPerformanceCaveat: true })) as WebGLRenderingContext | null;
      if (!gl) setWebgl(false);
      else gl.getExtension("WEBGL_lose_context")?.loseContext();
    } catch {
      setWebgl(false);
    }
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduceMotion(mq.matches);
    const onChange = () => setReduceMotion(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const observer = new IntersectionObserver(
      ([entry]) => setActive(entry.isIntersecting),
      { rootMargin: "100px 0px" }
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const isTouchViewport = window.innerWidth < 768;

    const context = gsap.context(() => {
      const fills = gsap.utils.toArray<HTMLElement>("[data-progress-fill]", section);
      const labels = gsap.utils.toArray<HTMLElement>("[data-stage-label]", section);
      gsap.set(fills, { scaleX: 0, transformOrigin: "right center" });

      const desktopPortrait = section.querySelector<HTMLElement>('[data-hero-portrait="desktop"]');
      const mobilePortrait = section.querySelector<HTMLElement>('[data-hero-portrait="mobile"]');
      const desktopPortraitHalo = section.querySelector<HTMLElement>('[data-hero-portrait-halo="desktop"]');
      const mobilePortraitHalo = section.querySelector<HTMLElement>('[data-hero-portrait-halo="mobile"]');
      const desktopIntroItems = gsap.utils.toArray<HTMLElement>(
        "[data-hero-intro-desktop] [data-hero-intro-item]",
        section
      );
      const desktopIntroWrap = section.querySelector<HTMLElement>("[data-hero-intro-desktop]");
      const mobileIntroTop = section.querySelector<HTMLElement>("[data-hero-intro-top]");
      const mobileIntroBottom = section.querySelector<HTMLElement>("[data-hero-intro-bottom]");

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${Math.round(window.innerHeight * 3.35)}`,
          scrub: isTouchViewport ? 0.45 : 0.65,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (progressRef.current) {
              const value = Math.round(self.progress * 100);
              progressRef.current.textContent = value >= 99 ? "پایان معرفی" : `برای ادامه اسکرول کنید · ${value}٪`;
            }
            if (cueRef.current) {
              const fade = Math.max(0, 1 - self.progress * 7);
              cueRef.current.style.opacity = String(fade);
            }
          },
        },
      });

      // Master 3D progress driver (0 -> 1 over the full 3.4s timeline)
      timeline.to(animationRef.current, { progress: 1, duration: 3.4, ease: "none" }, 0);

      // Stage header bar starts ultra-subtle at scroll 0 so PersonalIntroduction stays clean.
      if (stageBarRef.current) {
        timeline.fromTo(
          stageBarRef.current,
          { opacity: 0.34, y: -4 },
          { opacity: 1, y: 0, duration: 0.38, ease: "power2.out" },
          0.04
        );
      }

      // Portrait seamlessly scales, drifts toward the 3D focal point, and dissolves into the spark & network.
      if (desktopPortrait) {
        timeline.fromTo(
          desktopPortrait,
          { scale: 1, xPercent: 0, yPercent: 0, opacity: 1 },
          { scale: 1.07, xPercent: -2.2, yPercent: -1, opacity: 0.32, duration: 0.72, ease: "power2.inOut" },
          0.04
        );
        timeline.to(
          desktopPortrait,
          { scale: 1.13, xPercent: -3.5, opacity: 0, duration: 0.68, ease: "power2.out" },
          0.76
        );
      }
      if (mobilePortrait) {
        timeline.fromTo(
          mobilePortrait,
          { scale: 1, yPercent: 0, opacity: 1 },
          { scale: 1.09, yPercent: -6.5, opacity: 0.28, duration: 0.68, ease: "power2.inOut" },
          0.04
        );
        timeline.to(
          mobilePortrait,
          { scale: 1.15, yPercent: -10, opacity: 0, duration: 0.64, ease: "power2.out" },
          0.72
        );
      }

      // Localized cyan-ice halo ignites behind Mohammad's portrait as scrolling begins.
      if (desktopPortraitHalo) {
        timeline.fromTo(
          desktopPortraitHalo,
          { opacity: 0, scale: 0.85 },
          { opacity: 1, scale: 1.18, duration: 0.42, ease: "power2.out" },
          0.03
        );
        timeline.to(desktopPortraitHalo, { opacity: 0, scale: 1.45, duration: 0.6, ease: "power1.in" }, 0.46);
      }
      if (mobilePortraitHalo) {
        timeline.fromTo(
          mobilePortraitHalo,
          { opacity: 0, scale: 0.85 },
          { opacity: 1, scale: 1.2, duration: 0.42, ease: "power2.out" },
          0.03
        );
        timeline.to(mobilePortraitHalo, { opacity: 0, scale: 1.45, duration: 0.56, ease: "power1.in" }, 0.46);
      }

      // Expanding luminous ring bridges the 2D portrait to the 3D spark & wireframe.
      if (haloRingRef.current) {
        timeline.fromTo(
          haloRingRef.current,
          { opacity: 0, scale: 0.35, rotate: -18 },
          { opacity: 0.9, scale: 1.1, rotate: 24, duration: 0.52, ease: "power2.out" },
          0.06
        );
        timeline.to(
          haloRingRef.current,
          { opacity: 0, scale: 2.15, rotate: 68, duration: 0.58, ease: "power2.in" },
          0.58
        );
      }

      // Ambient radial halos drift with parallax for rich 3D depth.
      if (glowRef.current) {
        timeline.fromTo(
          glowRef.current,
          { opacity: 0.32, scale: 0.88, xPercent: 0 },
          { opacity: 1, scale: 1.12, xPercent: isTouchViewport ? 0 : -4, duration: 1.1, ease: "power1.out" },
          0.04
        );
        timeline.to(
          glowRef.current,
          { opacity: 0.88, scale: 1.02, xPercent: isTouchViewport ? 0 : -2, duration: 1.6, ease: "none" },
          1.5
        );
      }
      if (secondaryGlowRef.current) {
        timeline.fromTo(
          secondaryGlowRef.current,
          { opacity: 0, scale: 0.8, yPercent: 8 },
          { opacity: 0.72, scale: 1.1, yPercent: -6, duration: 1.25, ease: "power1.out" },
          0.2
        );
        timeline.to(
          secondaryGlowRef.current,
          { opacity: 0.42, scale: 1, yPercent: 2, duration: 1.5, ease: "none" },
          1.85
        );
      }

      // Blueprint grid blends with the photo's grid at 0, brightens during sketch draw, then recedes.
      if (gridRef.current) {
        timeline.fromTo(gridRef.current, { opacity: 0.16 }, { opacity: 0.95, duration: 0.55, ease: "none" }, 0.08);
        timeline.to(gridRef.current, { opacity: 0.26, duration: 0.95, ease: "none" }, 1.12);
      }

      // Mobile lower text backing fades in only after the portrait intro exits.
      if (mobileBackdropRef.current) {
        timeline.fromTo(
          mobileBackdropRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.36, ease: "power2.out" },
          0.68
        );
      }

      // Stage 01 — PersonalIntroduction copy glides out with staggered parallax depth.
      if (desktopIntroItems.length) {
        timeline.to(
          desktopIntroItems,
          {
            autoAlpha: 0,
            y: -30,
            x: 18,
            duration: 0.38,
            stagger: 0.045,
            ease: "power2.in",
          },
          0.08
        );
      }
      if (desktopIntroWrap) {
        timeline.to(desktopIntroWrap, { autoAlpha: 0, duration: 0.08, ease: "none" }, 0.68);
      }
      if (mobileIntroTop) {
        timeline.to(
          mobileIntroTop,
          { autoAlpha: 0, y: -32, duration: 0.38, ease: "power2.in" },
          0.06
        );
      }
      if (mobileIntroBottom) {
        timeline.to(
          mobileIntroBottom,
          { autoAlpha: 0, y: 28, duration: 0.38, ease: "power2.in" },
          0.06
        );
      }

      // Stage progress fills & labels
      fills.forEach((fill, index) => {
        const start = [0, 1.0, 2.34][index];
        const duration = [1.0, 1.34, 1.06][index];
        timeline.to(fill, { scaleX: 1, duration, ease: "none" }, start);
      });
      labels.forEach((label, index) => {
        timeline.fromTo(
          label,
          { opacity: 0.36 },
          { opacity: 1, duration: 0.22, ease: "none" },
          [0, 1.0, 2.34][index]
        );
      });

      // Stage 02 — Engineering & Tech Stack
      timeline.fromTo(
        engineeringRef.current,
        { autoAlpha: 0, y: 32, scale: 0.96 },
        { autoAlpha: 1, y: 0, scale: 1, duration: 0.44, ease: "power3.out" },
        1.0
      );
      const techItems = gsap.utils.toArray<HTMLElement>("[data-tech-item]", section);
      if (techItems.length) {
        gsap.set(techItems, { autoAlpha: 0, y: 20, scale: 0.82, transformOrigin: "center center" });
        timeline.to(
          techItems,
          {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            duration: 0.34,
            stagger: 0.06,
            ease: "back.out(1.45)",
          },
          1.14
        );
        timeline.to(
          techItems,
          {
            autoAlpha: 0,
            y: -12,
            scale: 0.9,
            duration: 0.24,
            stagger: { each: 0.025, from: "end" },
            ease: "power2.in",
          },
          1.92
        );
      }
      timeline.to(
        engineeringRef.current,
        { autoAlpha: 0, y: -24, scale: 0.98, duration: 0.34, ease: "power2.in" },
        1.98
      );

      // Stage 03 — Final Product Reveal
      timeline.fromTo(
        productRef.current,
        { autoAlpha: 0, y: 32, scale: 0.97 },
        { autoAlpha: 1, y: 0, scale: 1, duration: 0.46, ease: "power3.out" },
        2.34
      );
    }, section);

    return () => context.revert();
  }, []);

  const staticSpark = (
    <div className="absolute left-1/2 top-[30%] h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(169,217,231,0.22),transparent_65%)] md:left-[28%] md:top-1/2 md:h-[28rem] md:w-[28rem]" />
  );

  const layerClass =
    "pointer-events-none absolute inset-0 flex items-end px-5 pb-[calc(4.4rem+env(safe-area-inset-bottom))] md:items-center md:px-10 md:pb-0";
  const contentClass = "pointer-events-auto relative w-full will-change-transform md:w-[44%] md:max-w-[480px]";
  const titleClass =
    "mt-2.5 text-[clamp(1.5rem,6vw,1.95rem)] font-bold leading-[1.28] tracking-[-0.02em] text-[#eef4f7] md:mt-4 md:text-[clamp(2.5rem,4.4vw,3.5rem)] md:leading-[1.18]";
  const paragraphClass =
    "mt-2.5 max-w-[42ch] max-md:line-clamp-3 text-[0.8125rem] leading-[1.85] text-[#94a8b3] sm:text-[0.875rem] md:mt-5 md:text-[1rem] md:leading-[1.9]";

  return (
    <section
      ref={sectionRef}
      id="home"
      aria-label="معرفی محمد پردل"
      dir="rtl"
      className="relative h-[100svh] min-h-[580px] w-full overflow-hidden bg-[#0a1016] text-white"
    >
      {/* Layer 0: PersonalIntroduction portrait backdrop (shown cleanly at scroll 0, blends into 3D scene on scroll). */}
      <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
        <PersonalIntroduction variant="hero" part="portrait" />
      </div>

      {/* Layer 1: Unified atmospheric halos, expanding bridge ring, and faint blueprint grid. */}
      <div className="pointer-events-none absolute inset-0 z-[1] overflow-hidden" aria-hidden="true">
        <div
          ref={glowRef}
          className="absolute inset-0 will-change-transform bg-[radial-gradient(ellipse_75%_68%_at_31%_38%,rgba(52,219,230,0.14),transparent_68%),radial-gradient(ellipse_90%_75%_at_50%_30%,rgba(70,125,165,0.14),transparent_75%)] opacity-35"
        />
        <div
          ref={secondaryGlowRef}
          className="absolute -left-24 top-1/4 h-[26rem] w-[26rem] rounded-full bg-[radial-gradient(circle,rgba(143,216,255,0.14),transparent_68%)] opacity-0 will-change-transform md:h-[34rem] md:w-[34rem]"
        />
        <div
          ref={haloRingRef}
          className="absolute left-1/2 top-[34%] h-52 w-52 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#34dbe6]/35 bg-[radial-gradient(circle,rgba(52,219,230,0.12)_0%,transparent_58%)] shadow-[0_0_60px_rgba(52,219,230,0.18),inset_0_0_40px_rgba(143,216,255,0.12)] opacity-0 will-change-transform md:left-[30%] md:top-[44%] md:h-[24rem] md:w-[24rem]"
        />
        <div
          ref={gridRef}
          className="absolute inset-0 bg-[linear-gradient(rgba(169,217,231,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(169,217,231,0.05)_1px,transparent_1px)] bg-[size:56px_56px] opacity-15 [mask-image:linear-gradient(to_bottom,transparent,black_20%,black_80%,transparent)]"
        />
      </div>

      {/* Layer 2: 3D WebGL Scene — renders directly over the dissolving portrait. */}
      <div className="pointer-events-none absolute inset-0 z-[2]" aria-hidden="true">
        {webgl ? (
          <SceneBoundary fallback={staticSpark}>
            <Scene
              animationRef={animationRef}
              active={active}
              reduceMotion={reduceMotion}
              portraitSrc="/images/portrait.webp"
            />
          </SceneBoundary>
        ) : (
          staticSpark
        )}
      </div>

      {/* Mobile text backing for Stages 02 & 03 */}
      <div
        ref={mobileBackdropRef}
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-[50%] bg-gradient-to-t from-[#0a1016] via-[#0a1016]/90 to-transparent opacity-0 md:hidden"
      />

      {/* Layer 3: Interactive Stage 01 (PersonalIntroduction content at scroll 0) */}
      <div className="pointer-events-none absolute inset-0 z-10">
        <PersonalIntroduction variant="hero" part="content" />
      </div>

      {/* Layer 3: Stages 02 & 03 */}
      <div className="pointer-events-none relative z-10 mx-auto h-full max-w-6xl">
        <div ref={engineeringRef} className={layerClass} style={{ opacity: 0, visibility: "hidden" }}>
          <div className={contentClass}>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#8fcad6] md:gap-2 md:text-xs">
              <span className="h-1 w-1 rounded-full bg-[#34dbe6]" aria-hidden="true" />
              ۰۲ · مهندسی
            </span>
            <h2 className={titleClass}>
              معماری دقیق،
              <span className="block text-[#8fcad6]">اجرای تمیز.</span>
            </h2>
            <p className={paragraphClass}>
              ایده را به ساختاری منسجم از منطق، داده و تعامل تبدیل می‌کنم؛ کدی پایدار، سریع و آماده رشد در مقیاس واقعی.
            </p>
            <div
              dir="ltr"
              aria-label="تکنولوژی‌های اصلی"
              className="mt-4 grid grid-cols-3 gap-1.5 sm:max-w-[372px] sm:gap-2 md:mt-6 md:gap-2.5"
            >
              {TECH_STACK.map((tech) => (
                <div
                  key={tech.id}
                  data-tech-item
                  className="group relative flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-white/[0.03] px-2 py-1.5 backdrop-blur-sm transition-colors duration-200 hover:border-white/20 hover:bg-white/[0.06] sm:gap-2 sm:px-2.5 sm:py-2 will-change-transform"
                >
                  <span className="grid h-5 w-5 shrink-0 place-items-center rounded-md bg-[#0a1016]/75 ring-1 ring-white/[0.08] sm:h-6 sm:w-6">
                    {tech.icon}
                  </span>
                  <span className="truncate font-mono text-[9.5px] font-medium text-[#dce8ee] sm:text-[10px] md:text-[11px]">
                    {tech.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div ref={productRef} className={layerClass} style={{ opacity: 0, visibility: "hidden" }}>
          <div className={contentClass}>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#8fcad6] md:gap-2 md:text-xs">
              <span className="h-1 w-1 rounded-full bg-[#34dbe6]" aria-hidden="true" />
              ۰۳ · محصول
            </span>
            <h2 className={titleClass}>
              از ایده تا
              <span className="block text-[#8fcad6]">محصول واقعی.</span>
            </h2>
            <p className={paragraphClass}>
              نتیجه، یک محصول یکپارچه، سریع و آماده انتشار است؛ تجربه‌ای دیجیتال که مسئله‌ای واقعی را حل می‌کند و ارزش می‌آفریند.
            </p>
            <div className="mt-5 flex flex-row gap-2.5 md:mt-7 md:gap-3">
              <a
                href="#work"
                className="group inline-flex h-10 max-md:flex-1 items-center justify-center gap-1.5 rounded-full bg-[#e6eff3] px-4 text-[12.5px] font-semibold text-[#0a1016] transition-colors duration-200 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#34dbe6]/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a1016] md:h-11 md:gap-2 md:px-6 md:text-[13.5px]"
              >
                <span>مشاهده پروژه‌ها</span>
                <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-y-0.5" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M8 3.5v9" />
                  <path d="M4.5 9L8 12.5 11.5 9" />
                </svg>
              </a>
              <a
                href="/contact"
                className="inline-flex h-10 max-md:flex-1 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] px-4 text-[12.5px] font-medium text-[#eef4f7] backdrop-blur-sm transition-colors duration-200 hover:border-white/35 hover:bg-white/[0.07] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#34dbe6]/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a1016] md:h-11 md:px-6 md:text-[13.5px]"
              >
                تماس با من
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Layer 4: Stage Progress Bar */}
      <div
        ref={stageBarRef}
        className="pointer-events-none absolute inset-x-0 top-0 z-20 px-5 pt-[calc(4.35rem+env(safe-area-inset-top))] opacity-35 will-change-[opacity,transform] md:px-10 md:pt-[5.5rem]"
      >
        <div className="mx-auto grid max-w-6xl grid-cols-3 gap-2.5 md:gap-5">
          {stages.map((stage) => (
            <div key={stage.id}>
              <div className="h-[1.5px] overflow-hidden rounded-full bg-white/10">
                <div
                  data-progress-fill
                  className="h-full w-full origin-right rounded-full bg-[#34dbe6]/80"
                />
              </div>
              <div
                data-stage-label
                className="mt-1.5 flex items-center gap-1 text-[10px] font-medium text-white/60 md:mt-2.5 md:gap-1.5 md:text-xs"
              >
                <span className="text-[#78c8d4]">{stage.id}</span>
                <span>{stage.label}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Layer 4: Scroll Cue */}
      <div className="pointer-events-none absolute inset-x-0 bottom-[calc(0.85rem+env(safe-area-inset-bottom))] z-20 flex flex-col items-center gap-1.5 md:bottom-5">
        <div
          ref={cueRef}
          aria-hidden="true"
          className="relative h-5 w-px overflow-hidden bg-white/15 transition-opacity duration-300 md:h-6"
        >
          <span className="animate-scroll-cue block h-full w-full bg-[#34dbe6]/85" />
        </div>
        <span ref={progressRef} className="text-[10px] font-medium text-white/45 md:text-[11px]">
          برای ادامه اسکرول کنید · ۰٪
        </span>
      </div>
    </section>
  );
}
