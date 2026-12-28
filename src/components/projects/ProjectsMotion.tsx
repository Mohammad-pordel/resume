"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { gsap } from "gsap";

type ProjectRevealProps = {
  children: ReactNode;
  className?: string;
  stagger?: number;
  immediate?: boolean;
};

/**
 * Subtle GSAP viewport reveal for the Projects pages.
 * Honors prefers-reduced-motion automatically.
 */
export function ProjectReveal({
  children,
  className,
  stagger = 0.08,
  immediate = false,
}: ProjectRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const targets = gsap.utils.toArray<HTMLElement>("[data-project-reveal]", el);
    if (!targets.length) return;

    if (prefersReduced) {
      gsap.set(targets, { opacity: 1, y: 0 });
      return;
    }

    let hasAnimated = false;
    let tween: gsap.core.Tween | null = null;

    const animate = () => {
      if (hasAnimated) return;
      hasAnimated = true;
      tween = gsap.to(targets, {
        opacity: 1,
        y: 0,
        duration: 0.72,
        stagger,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });
    };

    gsap.set(targets, { opacity: 0, y: 20 });

    if (immediate) {
      const raf = requestAnimationFrame(animate);
      return () => {
        cancelAnimationFrame(raf);
        tween?.kill();
        gsap.set(targets, { clearProps: "transform,opacity" });
      };
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        animate();
      },
      { threshold: 0.1, rootMargin: "0px 0px -32px 0px" }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      tween?.kill();
      gsap.set(targets, { clearProps: "transform,opacity" });
    };
  }, [immediate, stagger]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
