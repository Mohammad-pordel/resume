"use client";

import { Component, useEffect, useRef, useState, type ReactNode } from "react";
import dynamic from "next/dynamic";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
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
  { id: "01", label: "VISION" },
  { id: "02", label: "ENGINEERING" },
  { id: "03", label: "PRODUCT" },
];

export default function ScrollExperience() {
  const sectionRef = useRef<HTMLElement>(null);
  const visionRef = useRef<HTMLDivElement>(null);
  const engineeringRef = useRef<HTMLDivElement>(null);
  const productRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const cueRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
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

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${Math.round(window.innerHeight * 3.1)}`,
          scrub: isTouchViewport ? 0.45 : 0.65,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (progressRef.current) {
              const value = Math.round(self.progress * 100);
              progressRef.current.textContent = value >= 99 ? "EXPERIENCE COMPLETE" : `SCROLL TO EXPLORE  /  ${value}%`;
            }
            if (cueRef.current) {
              const fade = Math.max(0, 1 - self.progress * 7);
              cueRef.current.style.opacity = String(fade);
            }
          },
        },
      });

      timeline.to(animationRef.current, { progress: 1, duration: 3, ease: "none" }, 0);
      // Blueprint grid brightens while the sketch is drawn, then recedes behind the product.
      if (gridRef.current) {
        timeline.fromTo(gridRef.current, { opacity: 0.45 }, { opacity: 0.95, duration: 0.6, ease: "none" }, 0);
        timeline.to(gridRef.current, { opacity: 0.28, duration: 0.9, ease: "none" }, 1.0);
      }
      // Ambient radial backdrop subtly shifts in intensity to echo the 3D scene energy.
      if (glowRef.current) {
        timeline.fromTo(glowRef.current, { opacity: 0.75, scale: 0.94 }, { opacity: 1, scale: 1.06, duration: 1.2, ease: "none" }, 0);
        timeline.to(glowRef.current, { opacity: 0.85, scale: 1, duration: 1.4, ease: "none" }, 1.6);
      }
      fills.forEach((fill, index) => {
        const start = [0, 0.9, 2.1][index];
        const duration = [0.9, 1.2, 0.9][index];
        timeline.to(fill, { scaleX: 1, duration, ease: "none" }, start);
      });
      labels.forEach((label, index) => {
        timeline.fromTo(
          label,
          { opacity: 0.36 },
          { opacity: 1, duration: 0.2, ease: "none" },
          [0, 0.9, 2.1][index]
        );
      });

      timeline.to(visionRef.current, { autoAlpha: 0, y: -20, duration: 0.32, ease: "power2.in" }, 0.66);
      timeline.fromTo(
        engineeringRef.current,
        { autoAlpha: 0, y: 26 },
        { autoAlpha: 1, y: 0, duration: 0.38, ease: "power3.out" },
        0.94
      );
      const techItems = gsap.utils.toArray<HTMLElement>("[data-tech-item]", section);
      if (techItems.length) {
        gsap.set(techItems, { autoAlpha: 0, y: 18, scale: 0.82, transformOrigin: "center center" });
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
          1.06
        );
        timeline.to(
          techItems,
          {
            autoAlpha: 0,
            y: -10,
            scale: 0.9,
            duration: 0.22,
            stagger: { each: 0.025, from: "end" },
            ease: "power2.in",
          },
          1.78
        );
      }
      timeline.to(engineeringRef.current, { autoAlpha: 0, y: -20, duration: 0.32, ease: "power2.in" }, 1.83);
      timeline.fromTo(
        productRef.current,
        { autoAlpha: 0, y: 26 },
        { autoAlpha: 1, y: 0, duration: 0.42, ease: "power3.out" },
        2.14
      );
    }, section);

    return () => context.revert();
  }, []);

  const staticSpark = (
    <div className="absolute left-1/2 top-[30%] h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(169,217,231,0.22),transparent_65%)] md:left-[20%] md:top-1/2 md:h-[28rem] md:w-[28rem]" />
  );

  const layerClass =
    "pointer-events-none absolute inset-0 flex items-end px-6 pb-[calc(5rem+env(safe-area-inset-bottom))] md:items-center md:px-16 md:pb-0";
  const contentClass = "pointer-events-auto relative w-full md:w-[42%] md:max-w-[520px]";
  const titleClass =
    "mt-5 text-[clamp(2rem,9.5vw,2.45rem)] font-semibold leading-[1.2] tracking-[-0.015em] text-[#eef8fb] md:text-[4.25rem] md:leading-[1.16]";
  const paragraphClass = "mt-4 max-w-lg max-md:line-clamp-3 text-sm leading-7 text-[#9ab3bf] md:mt-6 md:text-base md:leading-8";

  return (
    <section
      ref={sectionRef}
      id="home"
      dir="rtl"
      className="relative h-[100svh] min-h-[640px] w-full overflow-hidden bg-[#0a1016] text-white"
    >
      {/* Unified backdrop for the hero: soft ambient glow and faint blueprint grid. */}
      <div
        ref={glowRef}
        className="pointer-events-none absolute inset-0 will-change-transform bg-[radial-gradient(ellipse_90%_75%_at_38%_42%,rgba(52,219,230,0.09),transparent_68%),radial-gradient(ellipse_100%_80%_at_50%_30%,rgba(70,125,165,0.12),transparent_75%)]"
      />
      <div
        ref={gridRef}
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(169,217,231,0.045)_1px,transparent_1px),linear-gradient(90deg,rgba(169,217,231,0.045)_1px,transparent_1px)] bg-[size:56px_56px] opacity-45 [mask-image:linear-gradient(to_bottom,transparent,black_20%,black_80%,transparent)]"
      />

      <div className="absolute inset-0 z-0" aria-hidden="true">
        {webgl ? (
          <SceneBoundary fallback={staticSpark}>
            <Scene animationRef={animationRef} active={active} reduceMotion={reduceMotion} portraitSrc="/images/portrait.webp" />
          </SceneBoundary>
        ) : (
          staticSpark
        )}
      </div>

      {/* Mobile text backing keeps the copy readable without obscuring the object. */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-[48%] bg-gradient-to-t from-[#0a1016] via-[#0a1016]/88 to-transparent md:hidden" />

      <div className="pointer-events-none absolute inset-x-0 top-0 z-20 px-6 pt-[calc(4.9rem+env(safe-area-inset-top))] md:px-16 md:pt-[6.25rem]">
        <div className="mx-auto grid max-w-7xl grid-cols-3 gap-3 md:gap-5">
          {stages.map((stage) => (
            <div key={stage.id}>
              <div className="h-[2px] overflow-hidden rounded-full bg-white/15">
                <div
                  data-progress-fill
                  className="h-full w-full origin-right rounded-full bg-gradient-to-l from-[#dff4ff] via-[#8fd8ff] to-[#34dbe6] shadow-[0_0_12px_rgba(52,219,230,0.65)]"
                />
              </div>
              <div
                data-stage-label
                dir="ltr"
                className="mt-2.5 flex items-center gap-2 font-mono text-[9px] tracking-[0.2em] text-white/70 md:mt-3 md:text-[10px]"
              >
                <span className="text-[#34dbe6]">{stage.id}</span>
                {stage.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="relative z-10 mx-auto h-full max-w-7xl">
        <div ref={visionRef} className={layerClass}>
          <div className={contentClass}>
            <span dir="ltr" className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.24em] text-[#a9d9e7] md:text-xs">
              <span className="h-1.5 w-1.5 rounded-full bg-[#34dbe6] shadow-[0_0_10px_rgba(52,219,230,0.9)]" aria-hidden="true" />
              THE VISION / 01
            </span>
            <h1 className={titleClass}>
              محمد پردل
              <span className="mt-3 block text-[1.15rem] font-normal leading-snug tracking-normal text-[#a9d9e7]/85 md:text-[1.55rem]">
                توسعه‌دهنده محصولات دیجیتال
              </span>
            </h1>
            <p className={paragraphClass}>
              هر محصول دیجیتال از یک جرقه شروع می‌شود؛ من آن جرقه را به تجربه‌ای واقعی، سریع و قابل‌استفاده تبدیل می‌کنم.
            </p>
          </div>
        </div>

        <div ref={engineeringRef} className={layerClass} style={{ opacity: 0, visibility: "hidden" }}>
          <div className={contentClass}>
            <span dir="ltr" className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.24em] text-[#a9d9e7] md:text-xs">
              <span className="h-1.5 w-1.5 rounded-full bg-[#34dbe6] shadow-[0_0_10px_rgba(52,219,230,0.9)]" aria-hidden="true" />
              THE ENGINEERING / 02
            </span>
            <h2 className={titleClass}>
              ساختار،
              <span className="block bg-gradient-to-l from-[#eef8fb] to-[#8fd8ff] bg-clip-text text-transparent">منطق،</span>
              محصول.
            </h2>
            <p className={paragraphClass}>
              ایده به یک شبکه‌ی زنده از منطق، داده و تعامل تبدیل می‌شود؛ لایه‌ها به هم متصل می‌شوند تا معماری یک محصول شکل بگیرد.
            </p>
            <div
              dir="ltr"
              aria-label="تکنولوژی‌های اصلی"
              className="mt-5 grid grid-cols-3 gap-2.5 sm:max-w-[390px] md:mt-7 md:gap-3"
            >
              {TECH_STACK.map((tech) => (
                <div
                  key={tech.id}
                  data-tech-item
                  className="group relative flex items-center gap-2 rounded-xl border border-white/12 bg-white/[0.045] px-3 py-2.5 backdrop-blur-md transition-[border-color,background-color,transform] duration-300 hover:-translate-y-0.5 hover:border-white/25 hover:bg-white/[0.08] will-change-transform"
                  style={{ boxShadow: `inset 0 1px 0 rgba(255,255,255,0.06), 0 8px 24px -12px ${tech.glow}` }}
                >
                  <span
                    className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-[#0a1016]/80 ring-1 ring-white/10 transition-transform duration-300 group-hover:scale-110"
                  >
                    {tech.icon}
                  </span>
                  <span className="truncate font-mono text-[10px] font-medium tracking-wide text-[#eef8fb]/90 md:text-[11px]">
                    {tech.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div ref={productRef} className={layerClass} style={{ opacity: 0, visibility: "hidden" }}>
          <div className={contentClass}>
            <span dir="ltr" className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.24em] text-[#a9d9e7] md:text-xs">
              <span className="h-1.5 w-1.5 rounded-full bg-[#34dbe6] shadow-[0_0_10px_rgba(52,219,230,0.9)]" aria-hidden="true" />
              THE PRODUCT / 03
            </span>
            <h2 className={titleClass}>
              از ایده
              <span className="block bg-gradient-to-l from-[#dff4ff] via-[#8fd8ff] to-[#34dbe6] bg-clip-text text-transparent">
                تا محصول واقعی.
              </span>
            </h2>
            <p className={paragraphClass}>
              این شبکه در نهایت به یک محصول منسجم تبدیل می‌شود؛ تجربه‌ای دیجیتال که مسئله‌ای واقعی را حل می‌کند.
            </p>
            <div className="mt-6 flex flex-row gap-3 md:mt-8">
              <a
                href="/resume"
                className="group inline-flex h-11 max-md:flex-1 items-center justify-center gap-2 rounded-full bg-[#c5e7ef] px-6 text-sm font-semibold text-[#0b151b] transition-all duration-200 hover:bg-white hover:shadow-[0_0_28px_rgba(169,217,231,0.45)] md:h-12"
              >
                مشاهده رزومه
                <span aria-hidden="true" className="transition-transform duration-200 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5">
                  ↗
                </span>
              </a>
              <a
                href="/order-project"
                className="inline-flex h-11 max-md:flex-1 items-center justify-center rounded-full border border-white/20 bg-white/[0.04] px-6 text-sm font-medium text-[#eef8fb] backdrop-blur-sm transition-all duration-200 hover:border-[#34dbe6]/60 hover:bg-white/[0.08] md:h-12"
              >
                شروع همکاری
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-[calc(0.9rem+env(safe-area-inset-bottom))] z-20 flex flex-col items-center gap-2 md:bottom-6">
        <div
          ref={cueRef}
          aria-hidden="true"
          className="relative h-6 w-px overflow-hidden bg-white/15 transition-opacity duration-300 md:h-7"
        >
          <span className="animate-scroll-cue block h-full w-full bg-gradient-to-b from-transparent via-[#34dbe6] to-[#dff4ff]" />
        </div>
        <span ref={progressRef} dir="ltr" className="font-mono text-[9px] tracking-[0.22em] text-white/45 md:text-[10px]">
          SCROLL TO EXPLORE / 0%
        </span>
      </div>
    </section>
  );
}
