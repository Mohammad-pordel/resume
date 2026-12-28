import Image from "next/image";
import {
  INTRO_DATA,
  OVERVIEW_DATA,
  PAGE_HEADER_DATA,
  PROFILE_DATA,
  type DetailItem,
  type OverviewItem,
} from "@/data/about";
import { RevealGroup } from "./AboutMotion";

function DetailIcon({ name }: { name: DetailItem["icon"] }) {
  const cls = "h-3.5 w-3.5 shrink-0";
  switch (name) {
    case "location":
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 21s7-4.5 7-11a7 7 0 1 0-14 0c0 6.5 7 11 7 11Z" />
          <circle cx="12" cy="10" r="2.5" />
        </svg>
      );
    case "age":
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l3 2" />
        </svg>
      );
    case "calendar":
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="5" width="18" height="16" rx="2.5" />
          <path d="M16 3v4M8 3v4M3 10h18" />
        </svg>
      );
    case "user":
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="8" r="4" />
          <path d="M4.5 20a7.5 7.5 0 0 1 15 0" />
        </svg>
      );
    case "ring":
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="13" r="6" />
          <path d="M9 5h6l-1.5 2h-3L9 5Z" />
        </svg>
      );
    case "shield":
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 3 5 6v6c0 4.5 3 7.8 7 9 4-1.2 7-4.5 7-9V6l-7-3Z" />
          <path d="m9.5 12 1.8 1.8L15 10" />
        </svg>
      );
  }
}

function OverviewIcon({ name }: { name: OverviewItem["icon"] }) {
  const cls = "h-4 w-4 shrink-0";
  switch (name) {
    case "briefcase":
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="7" width="18" height="13" rx="2.5" />
          <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18" />
        </svg>
      );
    case "clock":
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l3.5 2" />
        </svg>
      );
    case "layers":
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="m12 3 9 4.5-9 4.5-9-4.5L12 3Z" />
          <path d="m3 12 9 4.5 9-4.5M3 16.5 12 21l9-4.5" />
        </svg>
      );
    case "users":
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="9" cy="8" r="3.2" />
          <path d="M3 19a6 6 0 0 1 12 0" />
          <path d="M16 5.5a3 3 0 0 1 0 5.5M18 14a5 5 0 0 1 3 4.5" />
        </svg>
      );
    case "code":
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="m8 9-4 3 4 3M16 9l4 3-4 3M14 5l-4 14" />
        </svg>
      );
    case "server":
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="4" y="4" width="16" height="6" rx="1.8" />
          <rect x="4" y="14" width="16" height="6" rx="1.8" />
          <path d="M8 7h.01M8 17h.01" />
        </svg>
      );
    case "sparkles":
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 3l1.6 4.4L18 9l-4.4 1.6L12 15l-1.6-4.4L6 9l4.4-1.6L12 3Z" />
          <path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15Z" />
        </svg>
      );
  }
}

export default function AboutProfile() {
  return (
    <section
      aria-labelledby="about-page-heading"
      className="relative overflow-x-clip pt-[4.75rem] pb-12 sm:pt-20 sm:pb-16 md:pt-28 md:pb-24"
    >
      {/* Architectural grid background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(143,202,214,0.036)_1px,transparent_1px),linear-gradient(to_bottom,rgba(143,202,214,0.036)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_80%_62%_at_50%_12%,#000_20%,transparent_82%)]"
      />

      {/* Restrained top ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-8 h-[16rem] w-[22rem] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(52,219,230,0.12)_0%,transparent_70%)] blur-2xl sm:h-[22rem] sm:w-[36rem]"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-5 md:px-10">
        {/* 1. Main Page Title & Identity Masthead */}
        <RevealGroup immediate>
          <header className="max-w-3xl pb-4 sm:pb-6 md:pb-10">
            <p
              data-about-reveal
              className="mt-2 text-[0.98rem] font-medium leading-[1.55] text-[#8fcad6] sm:mt-3 sm:text-[clamp(1.1rem,2.2vw,1.42rem)] sm:leading-[1.5]"
            >
              {PAGE_HEADER_DATA.subtitle}
            </p>
          </header>

          {/* 2. Prominent Two-Column Profile Composition */}
          <div className="grid grid-cols-1 items-start gap-8 sm:gap-10 lg:grid-cols-[minmax(0,370px)_minmax(0,1fr)] lg:gap-12 xl:grid-cols-[minmax(0,390px)_minmax(0,1fr)] xl:gap-14">
            {/* RIGHT COLUMN (RTL): Personal Identity Dossier */}
            <aside
              data-about-reveal
              aria-label="اطلاعات شخصی"
              className="relative overflow-hidden rounded-2xl border border-white/[0.1] bg-[linear-gradient(165deg,rgba(255,255,255,0.035)_0%,rgba(14,22,31,0.55)_45%,rgba(10,16,22,0.85)_100%)] p-5 shadow-[0_28px_70px_-34px_rgba(0,0,0,0.9)] backdrop-blur-md sm:rounded-3xl sm:p-7 lg:sticky lg:top-24"
            >
              {/* Subtle top cyan rim */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-l from-transparent via-[#34dbe6]/55 to-transparent"
              />

              {/* Portrait + Full Name */}
              <div className="flex flex-col items-center text-center">
                <div className="relative p-1.5 sm:p-2">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(52,219,230,0.2)_0%,transparent_72%)] blur-lg"
                  />
                  <div className="relative h-24 w-24 overflow-hidden rounded-full border border-[#34dbe6]/35 bg-[#0e161f] p-1 sm:h-32 sm:w-32 md:h-36 md:w-36">
                    <div className="relative h-full w-full overflow-hidden rounded-full">
                      <Image
                        src={PROFILE_DATA.avatarSrc}
                        alt={PROFILE_DATA.avatarAlt}
                        fill
                        priority
                        sizes="(max-width: 640px) 96px, (max-width: 768px) 128px, 144px"
                        className="object-cover object-top"
                      />
                    </div>
                  </div>
                </div>

                <h2 className="mt-3 text-[1.18rem] font-bold tracking-[-0.02em] text-[#eef4f7] sm:mt-4 sm:text-[1.4rem]">
                  {PROFILE_DATA.fullName}
                </h2>
                <p
                  dir="ltr"
                  className="mt-0.5 font-mono text-[11px] tracking-wide text-[#8ea3af] sm:text-xs"
                >
                  {PROFILE_DATA.englishName}
                </p>

                <div className="mt-2.5 inline-flex items-center gap-1.5 rounded-full border border-[#34dbe6]/25 bg-[#34dbe6]/[0.07] px-3 py-0.5 text-[11px] font-medium text-[#8fcad6] sm:mt-3.5 sm:gap-2 sm:px-3.5 sm:py-1 sm:text-xs">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#34dbe6]" aria-hidden="true" />
                  <span dir="ltr">{PROFILE_DATA.roleEnglish}</span>
                </div>
              </div>

              {/* Primary Personal Details — Prominent 2×2 Hairline Grid */}
              <dl className="mt-5 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-white/[0.08] bg-white/[0.07] sm:mt-7 sm:rounded-2xl">
                {PROFILE_DATA.primaryDetails.map((item) => (
                  <div
                    key={item.id}
                    className="flex flex-col gap-1 bg-[#0c141d] px-3 py-2.5 sm:gap-1.5 sm:px-3.5 sm:py-3.5"
                  >
                    <dt className="flex items-center gap-1.5 text-[10.5px] font-medium text-[#8ea3af] sm:text-[11px]">
                      <span className="text-[#8fcad6]/80">
                        <DetailIcon name={item.icon} />
                      </span>
                      <span>{item.label}</span>
                    </dt>
                    <dd
                      dir={item.dir}
                      className="text-[0.82rem] font-semibold text-[#eef4f7] tabular-nums sm:text-[0.9rem]"
                    >
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>

              {/* Secondary Personal Details — Discreet Metadata Footer */}
              <dl className="mt-3.5 flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5 border-t border-white/[0.07] px-1 pt-3.5 text-[11px] sm:mt-4 sm:gap-x-4 sm:gap-y-2 sm:pt-4 sm:text-[11.5px]">
                {PROFILE_DATA.secondaryDetails.map((item) => (
                  <div key={item.id} className="inline-flex items-center gap-1.5">
                    <span className="text-white/35">
                      <DetailIcon name={item.icon} />
                    </span>
                    <dt className="text-white/45">{item.label}:</dt>
                    <dd className="font-medium text-[#9eb3be]">{item.value}</dd>
                  </div>
                ))}
              </dl>
            </aside>

            {/* LEFT COLUMN (RTL): Editorial Introduction + Quick Professional Overview */}
            <div className="min-w-0 space-y-8 sm:space-y-10 md:space-y-12">
              {/* 3. Professional Introduction */}
              <div data-about-reveal>
                <h2 className="flex items-center gap-2 text-[1.2rem] font-bold tracking-[-0.02em] text-[#eef4f7] sm:gap-2.5 sm:text-[clamp(1.4rem,2.4vw,1.75rem)]">
                  <span
                    aria-hidden="true"
                    className="h-4 w-1 rounded-full bg-[#34dbe6] sm:h-5"
                  />
                  <span>{INTRO_DATA.title}</span>
                </h2>

                <div className="mt-4 space-y-3 sm:mt-6 sm:space-y-4">
                  {INTRO_DATA.paragraphs.map((paragraph, index) => (
                    <p
                      key={index}
                      className={`max-w-[64ch] leading-[1.85] sm:leading-[1.98] ${
                        index === 0
                          ? "text-[0.92rem] font-medium text-[#e2ecf1] sm:text-[1.06rem]"
                          : "text-[0.84rem] text-[#9eb3be] sm:text-[0.96rem]"
                      }`}
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>

              {/* 4. Quick Professional Overview — Visually distinct hairline grid */}
              <div
                data-about-reveal
                className="border-t border-white/[0.08] pt-7 sm:pt-10"
              >
                <div className="flex items-center justify-between gap-4">
                  <h2 className="text-[1.02rem] font-bold tracking-[-0.015em] text-[#eef4f7] sm:text-[1.15rem]">
                    {OVERVIEW_DATA.title}
                  </h2>
                  <span className="text-[11px] text-white/40 sm:text-xs">خلاصه مسیر فعلی</span>
                </div>

                <dl className="mt-4 grid grid-cols-1 gap-x-8 gap-y-0.5 sm:mt-6 sm:grid-cols-2 sm:gap-y-1">
                  {OVERVIEW_DATA.items.map((item) => {
                    const isLastFull = item.id === "learning-path";
                    const iconColor =
                      item.accent === "cyan"
                        ? "border-[#34dbe6]/30 bg-[#34dbe6]/[0.08] text-[#34dbe6]"
                        : item.accent === "amber"
                          ? "border-amber-300/30 bg-amber-300/[0.08] text-amber-200/90"
                          : "border-white/[0.1] bg-white/[0.03] text-[#9eb3be]";

                    return (
                      <div
                        key={item.id}
                        className={`flex items-center gap-3 border-b border-white/[0.06] py-2.5 sm:gap-3.5 sm:py-3.5 ${
                          isLastFull ? "sm:col-span-2" : ""
                        }`}
                      >
                        <span
                          className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg border sm:h-9 sm:w-9 sm:rounded-xl ${iconColor}`}
                        >
                          <OverviewIcon name={item.icon} />
                        </span>
                        <div className="min-w-0 flex-1">
                          <dt className="text-[10.5px] font-medium text-[#8ea3af] sm:text-[11.5px]">
                            {item.label}
                          </dt>
                          <dd
                            dir={item.dir}
                            className={`mt-0.5 text-[0.84rem] font-semibold text-[#eef4f7] sm:text-[0.92rem] ${
                              item.dir === "ltr"
                                ? "text-right font-mono text-[0.78rem] sm:text-[0.86rem]"
                                : ""
                            }`}
                          >
                            {item.value}
                          </dd>
                        </div>
                      </div>
                    );
                  })}
                </dl>
              </div>
            </div>
          </div>
        </RevealGroup>
      </div>
    </section>
  );
}
