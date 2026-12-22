"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

/* Header in the same language as the hero: deep navy base, ice-white + teal accents,
   mono micro-labels, glass surfaces. Transparent over the hero, turns into frosted glass on scroll. */

const LINKS = [
  { id: "home", label: "خانه", href: "#home" },
  { id: "work", label: "پروژه‌ها", href: "#work" },
  { id: "process", label: "فرآیند", href: "#process" },
  { id: "contact", label: "تماس", href: "#contact" },
  { id: null, label: "رزومه", href: "/resume" },
] as const;

const SPY_IDS = ["home", "work", "process", "contact"] as const;

export default function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("home");
  const barRef = useRef<HTMLDivElement>(null);

  /* frosted glass + page progress hairline (no re-render per scroll tick) */
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const y = window.scrollY;
      setScrolled(y > 24);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  /* highlight the section that crosses the middle of the viewport */
  useEffect(() => {
    const els = SPY_IDS.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    if (!els.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  /* mobile menu: lock scroll, close on Escape / when growing to desktop */
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onResize = () => window.innerWidth >= 768 && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  const solid = scrolled || open;

  return (
    <header
      dir="rtl"
      className={`fixed inset-x-0 top-0 z-50 pt-[env(safe-area-inset-top)] transition-[background-color,backdrop-filter,border-color,box-shadow] duration-300 ${
        solid
          ? "border-b border-white/10 bg-[#0a1016]/80 shadow-[0_12px_36px_-18px_rgba(0,0,0,0.85)] backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between px-5 transition-[height] duration-300 md:grid md:grid-cols-[1fr_auto_1fr] md:px-16 ${
          scrolled ? "h-14 md:h-16" : "h-16 md:h-[4.75rem]"
        }`}
      >
        {/* Mobile right: hamburger menu button */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "بستن منو" : "باز کردن منو"}
          className={`relative grid h-10 w-10 shrink-0 place-items-center rounded-full border backdrop-blur-md transition-all duration-300 md:hidden ${
            open
              ? "border-[#34dbe6]/60 bg-[#34dbe6]/12 shadow-[0_0_20px_rgba(52,219,230,0.28)]"
              : "border-white/15 bg-white/[0.05] hover:border-white/30"
          }`}
        >
          <span className="relative block h-3 w-[18px]" aria-hidden="true">
            <span
              className={`absolute inset-x-0 h-[1.5px] rounded-full bg-[#eef8fb] transition-all duration-300 ${
                open ? "top-1/2 -translate-y-1/2 rotate-45 bg-[#dff4ff]" : "top-0"
              }`}
            />
            <span
              className={`absolute right-0 top-1/2 h-[1.5px] -translate-y-1/2 rounded-full bg-[#34dbe6] transition-all duration-200 ${
                open ? "w-0 opacity-0" : "w-3 opacity-100"
              }`}
            />
            <span
              className={`absolute inset-x-0 h-[1.5px] rounded-full bg-[#eef8fb] transition-all duration-300 ${
                open ? "top-1/2 -translate-y-1/2 -rotate-45 bg-[#dff4ff]" : "bottom-0"
              }`}
            />
          </span>
        </button>

        {/* Brand:
            - On mobile: placed on the LEFT side (end in RTL) with icon on the outer-left edge + animated English "Mohammad Pordel"
            - On desktop: placed on the RIGHT side (start in RTL) following RTL convention: icon on the outer-right edge + Persian name */}
        <a
          href="#home"
          className="group animate-brand-in flex flex-row-reverse items-center gap-2.5 md:col-start-1 md:flex-row md:justify-self-start md:gap-3"
          aria-label="Mohammad Pordel — صفحه اصلی"
        >
          {/* Animated logo badge */}
          <div className="relative grid h-9 w-9 shrink-0 place-items-center md:h-11 md:w-11">
            <span
              aria-hidden="true"
              className="animate-logo-ring absolute inset-0 rounded-full bg-[conic-gradient(from_0deg,rgba(52,219,230,0.85),transparent_35%,rgba(169,217,231,0.55)_60%,transparent_85%,rgba(52,219,230,0.85))] p-[1.5px] opacity-80 transition-opacity duration-300 group-hover:opacity-100"
            />
            <div className="relative h-[calc(100%-3px)] w-[calc(100%-3px)] overflow-hidden rounded-full bg-[#071426] ring-1 ring-white/10">
              <Image
                src="/images/logo.png"
                alt="Mohammad Pordel"
                width={96}
                height={96}
                priority
                className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
              />
            </div>
          </div>

          {/* Mobile: English animated name */}
          <span dir="ltr" className="flex flex-col leading-none md:hidden">
            <span className="animate-brand-shimmer bg-gradient-to-r from-[#eef8fb] via-[#8fd8ff] to-[#34dbe6] bg-clip-text text-[14px] font-semibold tracking-[0.02em] text-transparent">
              Mohammad Pordel
            </span>
            <span className="mt-1 font-mono text-[8px] uppercase tracking-[0.22em] text-[#8fa6b2]">
              Product Dev
            </span>
          </span>

          {/* Desktop: Persian name + mono subtitle */}
          <span className="hidden leading-tight md:block">
            <span className="block text-[15px] font-semibold text-[#eef8fb] transition-colors group-hover:text-white">
              محمد پردل
            </span>
            <span
              dir="ltr"
              className="hidden font-mono text-[9px] tracking-[0.2em] text-white/45 transition-colors group-hover:text-[#a9d9e7]/80 lg:block"
            >
              MOHAMMAD PORDEL
            </span>
          </span>
        </a>

        {/* Desktop nav: frosted glass pill with glowing active indicator */}
        <nav aria-label="ناوبری اصلی" className="hidden md:col-start-2 md:block md:justify-self-center">
          <ul className="flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] p-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-md">
            {LINKS.map((l) => {
              const isActive = l.id === active;
              return (
                <li key={l.href}>
                  <a
                    href={l.href}
                    aria-current={isActive ? "true" : undefined}
                    className={`relative flex items-center gap-2 rounded-full px-4 py-2 text-[13px] font-medium transition-all duration-200 ${
                      isActive
                        ? "bg-white/10 text-[#eef8fb] shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]"
                        : "text-[#8fa6b2] hover:bg-white/[0.04] hover:text-[#eef8fb]"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`h-1.5 w-1.5 rounded-full bg-[#34dbe6] transition-all duration-300 ${
                        isActive
                          ? "scale-100 opacity-100 shadow-[0_0_10px_rgba(52,219,230,0.9)]"
                          : "-ms-3.5 scale-0 opacity-0"
                      }`}
                    />
                    {l.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Desktop left: primary CTA */}
        <div className="hidden items-center gap-3 md:col-start-3 md:flex md:justify-self-end">
          <a
            href="/order-project"
            className="group inline-flex h-10 items-center gap-2 rounded-full bg-[#c5e7ef] px-5 text-[13px] font-semibold text-[#0b151b] transition-all duration-200 hover:bg-white hover:shadow-[0_0_28px_rgba(169,217,231,0.45)]"
          >
            شروع همکاری
            <span
              aria-hidden="true"
              className="transition-transform duration-200 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5"
            >
              ↗
            </span>
          </a>
        </div>
      </div>

      {/* Mobile menu panel */}
      <div
        id="mobile-menu"
        className={`absolute inset-x-0 top-full border-b border-white/10 bg-[#0a1016]/95 backdrop-blur-2xl transition-all duration-300 md:hidden ${
          open ? "pointer-events-auto translate-y-0 opacity-100" : "pointer-events-none -translate-y-3 opacity-0"
        }`}
        aria-hidden={!open}
      >
        <nav aria-label="ناوبری موبایل" className="mx-auto max-w-7xl px-5 pb-6 pt-3">
          <ul>
            {LINKS.map((l, i) => {
              const isActive = l.id === active;
              return (
                <li
                  key={l.href}
                  style={{ transitionDelay: open ? `${i * 45}ms` : "0ms" }}
                  className={`border-b border-white/[0.07] transition-all duration-300 ${
                    open ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
                  }`}
                >
                  <a
                    href={l.href}
                    tabIndex={open ? 0 : -1}
                    onClick={() => setOpen(false)}
                    className={`flex items-center justify-between py-4 text-[17px] font-medium transition-colors ${
                      isActive ? "text-[#eef8fb]" : "text-[#8fa6b2] hover:text-[#eef8fb]"
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <span
                        aria-hidden="true"
                        className={`h-1.5 w-1.5 rounded-full transition-all duration-300 ${
                          isActive ? "bg-[#34dbe6] shadow-[0_0_10px_rgba(52,219,230,0.9)]" : "bg-white/20"
                        }`}
                      />
                      {l.label}
                    </span>
                    <span dir="ltr" className="font-mono text-[10px] tracking-[0.2em] text-white/35">
                      0{i + 1}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
          <a
            href="/order-project"
            tabIndex={open ? 0 : -1}
            onClick={() => setOpen(false)}
            style={{ transitionDelay: open ? "220ms" : "0ms" }}
            className={`mt-5 flex h-12 items-center justify-center gap-2 rounded-full bg-[#c5e7ef] text-sm font-semibold text-[#0b151b] transition-all duration-300 active:bg-white ${
              open ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
            }`}
          >
            شروع همکاری <span aria-hidden="true">↗</span>
          </a>
        </nav>
      </div>

      {/* Page progress hairline */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-white/[0.04]">
        <div
          ref={barRef}
          className="h-full origin-right scale-x-0 bg-gradient-to-l from-[#dff4ff] via-[#8fd8ff] to-[#34dbe6] shadow-[0_0_10px_rgba(52,219,230,0.6)]"
        />
      </div>
    </header>
  );
}
