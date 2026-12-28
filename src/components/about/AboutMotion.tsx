"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { gsap } from "gsap";
import { toPersianCounter } from "@/data/projects";

type RevealGroupProps = {
  children: ReactNode;
  className?: string;
  stagger?: number;
  immediate?: boolean;
};

/**
 * Lightweight viewport reveal wrapper matching the site's GSAP conventions.
 * Automatically respects prefers-reduced-motion.
 */
export function RevealGroup({
  children,
  className,
  stagger = 0.075,
  immediate = false,
}: RevealGroupProps) {
  const ref = useRef<HTMLDivElement>(null);
  const doneRef = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const targets = gsap.utils.toArray<HTMLElement>("[data-about-reveal]", el);
    if (!targets.length) return;

    if (prefersReduced || doneRef.current) {
      gsap.set(targets, { clearProps: "transform,opacity" });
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
        onComplete: () => {
          doneRef.current = true;
        },
      });
    };

    gsap.set(targets, { opacity: 0, y: 18 });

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
      { threshold: 0.12, rootMargin: "0px 0px -28px 0px" }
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

type CountUpNumberProps = {
  value: number;
  suffix?: string;
};

/**
 * Subtle Persian-numeral count-up animation triggered once on viewport entry.
 */
export function CountUpNumber({ value, suffix = "" }: CountUpNumberProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState<string>(() => toPersianCounter(value, 1));
  const startedRef = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || startedRef.current) {
      return;
    }

    let tween: gsap.core.Tween | null = null;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || startedRef.current) return;
        observer.disconnect();

        const counter = { val: 0 };
        tween = gsap.to(counter, {
          val: value,
          duration: 1.05,
          ease: "power2.out",
          onUpdate: () => {
            setDisplay(toPersianCounter(Math.round(counter.val), 1));
          },
          onComplete: () => {
            startedRef.current = true;
            setDisplay(toPersianCounter(value, 1));
          },
        });
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (tween) {
        tween.kill();
        setDisplay(toPersianCounter(value, 1));
      }
    };
  }, [value]);

  return (
    <span ref={ref} className="tabular-nums">
      {display}
      {suffix}
    </span>
  );
}
