"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const LINKS = [
  { label: "خانه", href: "/" },
  { label: "درباره من", href: "/about" },
  { label: "پروژه‌ها", href: "/projects" },
  { label: "تماس", href: "/contact" },
  { label: "دستیار هوشمند", href: "/assistant" },
] as const;

export default function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const y = window.scrollY;
      setScrolled(y > 20);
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
      className={`fixed inset-x-0 top-0 z-50 pt-[env(safe-area-inset-top)] transition-[background-color,backdrop-filter,border-color] duration-200 ${
        solid
          ? "border-b border-white/[0.08] bg-[#0a1016]/85 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div
        className={`mx-auto flex max-w-6xl items-center justify-between px-5 transition-[height] duration-200 md:grid md:grid-cols-[1fr_auto_1fr] md:px-10 ${
          scrolled ? "h-14 md:h-16" : "h-16 md:h-[4.25rem]"
        }`}
      >
        {/* Brand (consistent across mobile & desktop) */}
        <Link
          href="/"
          className="group flex items-center gap-2.5 md:col-start-1 md:justify-self-start"
          aria-label="محمد پردل — صفحه اصلی"
        >
          <span className="relative h-8 w-8 shrink-0 overflow-hidden rounded-full border border-white/15 bg-[#0e161f] md:h-9 md:w-9">
            <Image
              src="/images/logo.png"
              alt="محمد پردل"
              width={72}
              height={72}
              priority
              className="h-full w-full object-contain"
            />
          </span>
          <span className="text-[14px] font-semibold tracking-[-0.01em] text-[#eef4f7] transition-colors group-hover:text-white md:text-[15px]">
            محمد پردل
          </span>
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="ناوبری اصلی" className="hidden md:col-start-2 md:block md:justify-self-center">
          <ul className="flex items-center gap-1">
            {LINKS.map((l) => {
              const isActive =
                l.href === "/" ? pathname === "/" : pathname === l.href || pathname.startsWith(`${l.href}/`);
              return (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    aria-current={isActive ? "page" : undefined}
                    className={`rounded-full px-3.5 py-1.5 text-[13.5px] font-medium transition-colors duration-200 ${
                      isActive
                        ? "bg-white/[0.08] text-[#eef4f7]"
                        : "text-[#8ea3af] hover:text-[#eef4f7]"
                    }`}
                  >
                    {l.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Desktop CTA */}
        <div className="hidden items-center md:col-start-3 md:flex md:justify-self-end">
          <Link
            href="/assistant?intent=collaborate"
            className="inline-flex h-9 items-center justify-center rounded-full bg-[#e6eff3] px-4.5 text-[13px] font-semibold text-[#0a1016] transition-colors duration-200 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#34dbe6]/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a1016]"
          >
            ایده یا نیازتان را مطرح کنید
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "بستن منو" : "باز کردن منو"}
          className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/12 bg-white/[0.04] text-[#eef4f7] transition-colors hover:border-white/25 hover:bg-white/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#34dbe6]/70 md:hidden"
        >
          <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" aria-hidden="true">
            {open ? (
              <>
                <path d="M6 6l12 12" />
                <path d="M18 6L6 18" />
              </>
            ) : (
              <>
                <path d="M4 7.5h16" />
                <path d="M4 12h16" />
                <path d="M4 16.5h16" />
              </>
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu panel */}
      <div
        id="mobile-menu"
        className={`absolute inset-x-0 top-full border-b border-white/[0.08] bg-[#0a1016]/95 backdrop-blur-xl transition-all duration-200 md:hidden ${
          open ? "pointer-events-auto translate-y-0 opacity-100" : "pointer-events-none -translate-y-2 opacity-0"
        }`}
        aria-hidden={!open}
      >
        <nav aria-label="ناوبری موبایل" className="mx-auto max-w-6xl px-5 pb-6 pt-2">
          <ul className="divide-y divide-white/[0.06]">
            {LINKS.map((l) => {
              const isActive =
                l.href === "/" ? pathname === "/" : pathname === l.href || pathname.startsWith(`${l.href}/`);
              return (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    aria-current={isActive ? "page" : undefined}
                    tabIndex={open ? 0 : -1}
                    onClick={() => setOpen(false)}
                    className={`flex min-h-[46px] items-center justify-between text-[14px] font-medium transition-colors ${
                      isActive ? "text-[#eef4f7]" : "text-[#8ea3af] hover:text-[#eef4f7]"
                    }`}
                  >
                    <span>{l.label}</span>
                    {isActive && (
                      <span className="h-1.5 w-1.5 rounded-full bg-[#34dbe6]" aria-hidden="true" />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
          <Link
            href="/assistant?intent=collaborate"
            tabIndex={open ? 0 : -1}
            onClick={() => setOpen(false)}
            className="mt-4 inline-flex h-10 w-full items-center justify-center rounded-full bg-[#e6eff3] text-[13px] font-semibold text-[#0a1016] transition-colors active:bg-white"
          >
            ایده یا نیازتان را مطرح کنید
          </Link>
        </nav>
      </div>

      {/* Subtle scroll progress line */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-px">
        <div
          ref={barRef}
          className="h-full origin-right scale-x-0 bg-[#34dbe6]/55"
        />
      </div>
    </header>
  );
}
