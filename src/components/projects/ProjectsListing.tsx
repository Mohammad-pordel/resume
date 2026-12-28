import Link from "next/link";
import { PROJECTS, PROJECTS_PAGE_META, toPersianCounter } from "@/data/projects";
import ProjectCard from "./ProjectCard";
import { ProjectReveal } from "./ProjectsMotion";

export default function ProjectsListing() {
  const [first, ...rest] = PROJECTS;
  const last = rest.length > 0 && rest.length % 2 === 1 ? rest[rest.length - 1] : null;
  const middle = last ? rest.slice(0, -1) : rest;
  const middleRows: (typeof PROJECTS[number])[][] = [];
  for (let i = 0; i < middle.length; i += 2) {
    middleRows.push(middle.slice(i, i + 2));
  }
  const totalFormatted = toPersianCounter(PROJECTS.length);

  return (
    <div className="relative overflow-x-clip">
      {/* Architectural grid background consistent with site identity */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[560px] bg-[linear-gradient(to_right,rgba(143,202,214,0.034)_1px,transparent_1px),linear-gradient(to_bottom,rgba(143,202,214,0.034)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_78%_68%_at_50%_14%,#000_20%,transparent_84%)]"
      />

      {/* Ambient cyan studio glow behind page masthead */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-4 h-[22rem] w-[42rem] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(52,219,230,0.13)_0%,transparent_72%)] blur-3xl"
      />

      {/* 1. Editorial Page Introduction */}
      <section
        aria-labelledby="projects-page-heading"
        className="relative mx-auto max-w-6xl px-4 pb-8 pt-24 sm:px-5 sm:pb-12 sm:pt-28 md:px-10 md:pb-16 md:pt-36"
      >
        <ProjectReveal immediate>
          <div className="flex flex-col gap-4 sm:gap-6 md:flex-row md:items-end md:justify-between">
            <header className="max-w-3xl">
              <span
                data-project-reveal
                className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#8fcad6] sm:gap-2 sm:text-xs"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#34dbe6]" aria-hidden="true" />
                {PROJECTS_PAGE_META.eyebrow}
              </span>

              <h1
                id="projects-page-heading"
                data-project-reveal
                className="mt-2.5 text-[clamp(1.65rem,5.2vw,3.75rem)] font-bold leading-[1.2] tracking-[-0.03em] text-[#eef4f7] sm:mt-4 sm:leading-[1.15]"
              >
                {PROJECTS_PAGE_META.title}
              </h1>

              <p
                data-project-reveal
                className="mt-2 text-[0.9rem] font-medium leading-[1.6] text-[#8fcad6] sm:mt-3 sm:text-[clamp(1.05rem,2.1vw,1.38rem)] sm:leading-[1.55]"
              >
                {PROJECTS_PAGE_META.subtitle}
              </p>

              <p
                data-project-reveal
                className="mt-2.5 max-w-[58ch] text-[0.83rem] leading-[1.82] text-[#9eb3be] sm:mt-4 sm:text-[0.95rem] sm:leading-[1.92]"
              >
                {PROJECTS_PAGE_META.lead}
              </p>
            </header>

            {/* Minimal meta badge instead of bloated filters */}
            <div
              data-project-reveal
              className="flex shrink-0 flex-wrap items-center gap-2 sm:gap-2.5 md:flex-col md:items-end"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-white/[0.1] bg-white/[0.03] px-3 py-1.5 text-[11px] text-[#9eb3be] backdrop-blur-md sm:gap-2.5 sm:px-4 sm:py-2 sm:text-xs">
                <span className="text-sm font-bold leading-none text-[#eef4f7] tabular-nums sm:text-base">
                  {totalFormatted}
                </span>
                <span>پروژه منتخب</span>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#34dbe6]/22 bg-[#34dbe6]/[0.06] px-2.5 py-1 text-[10.5px] font-medium text-[#8fcad6] sm:px-3 sm:text-[11px]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#34dbe6]" aria-hidden="true" />
                پروژه‌های واقعی و نمونه‌های نمایشی
              </span>
            </div>
          </div>

          <div
            data-project-reveal
            className="mt-6 h-px w-full bg-gradient-to-l from-white/[0.12] via-white/[0.06] to-transparent sm:mt-8 md:mt-10"
          />
        </ProjectReveal>
      </section>

      {/* 2. Art-Directed Portfolio Showcase Composition */}
      <section aria-label="فهرست پروژه‌ها" className="relative mx-auto max-w-6xl px-4 pb-14 sm:px-5 sm:pb-20 md:px-10 md:pb-28">
        <div className="space-y-5 sm:space-y-8 md:space-y-10">
          {/* Spotlight Row 1: Featured Hero Project */}
          {first && (
            <ProjectReveal immediate stagger={0.06}>
              <ProjectCard project={first} variant="spotlight" priority />
            </ProjectReveal>
          )}

          {/* Gallery Rows: Balanced Two-Column Cards */}
          {middleRows.map((row, rowIndex) => (
            <ProjectReveal
              key={row.map((item) => item.id).join("-") || rowIndex}
              className="grid grid-cols-1 gap-5 sm:gap-7 md:grid-cols-2 md:gap-8"
            >
              {row.map((project) => (
                <ProjectCard key={project.id} project={project} variant="gallery" />
              ))}
            </ProjectReveal>
          ))}

          {/* Closing Spotlight Row when remaining count is odd */}
          {last && (
            <ProjectReveal>
              <ProjectCard project={last} variant="spotlight" reversed />
            </ProjectReveal>
          )}
        </div>

        {/* Quiet disclaimer */}
        {PROJECTS_PAGE_META.disclaimer && (
          <p className="mt-6 text-center text-[11px] leading-6 text-white/40 sm:mt-10 sm:text-xs">
            {PROJECTS_PAGE_META.disclaimer}
          </p>
        )}
      </section>

      {/* 3. Refined Closing Collaboration Strip */}
      <section className="relative border-t border-white/[0.06] bg-[linear-gradient(180deg,rgba(14,22,31,0.35)_0%,rgba(10,16,22,0.95)_100%)]">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-5 sm:py-16 md:px-10 md:py-20">
          <ProjectReveal>
            <div
              data-project-reveal
              className="relative overflow-hidden rounded-2xl border border-white/[0.09] bg-[#0c151e]/80 p-5 backdrop-blur-md sm:rounded-3xl sm:p-10"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-20 -top-24 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(52,219,230,0.16),transparent_70%)] blur-2xl"
              />

              <div className="relative flex flex-col items-start justify-between gap-5 sm:gap-6 md:flex-row md:items-center">
                <div className="max-w-xl">
                  <h2 className="text-[clamp(1.15rem,2.4vw,1.8rem)] font-bold leading-[1.35] tracking-[-0.02em] text-[#eef4f7]">
                    ایده یا نیازتان را مطرح کنید
                  </h2>
                  <p className="mt-2 text-[0.82rem] leading-[1.8] text-[#9eb3be] sm:text-[0.92rem] sm:leading-[1.85]">
                    چه ایده‌ای در مرحله اولیه دارید و می‌خواهید امکان‌سنجی و مسیر فنی آن را بررسی کنید، چه برای کسب‌وکارتان به وب‌سایت یا نرم‌افزار اختصاصی نیاز دارید، می‌توانیم درباره راهکار و روند اجرای آن گفتگو کنیم.
                  </p>
                </div>

                <div className="flex w-full flex-col gap-2.5 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
                  <Link
                    href="/assistant?intent=collaborate"
                    className="inline-flex h-10 w-full items-center justify-center rounded-full bg-[#e6eff3] px-5 text-[12.5px] font-semibold text-[#0a1016] shadow-[0_0_24px_rgba(52,219,230,0.18)] transition-all duration-200 hover:bg-white hover:shadow-[0_0_30px_rgba(52,219,230,0.32)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#34dbe6]/75 sm:h-11 sm:w-auto sm:px-6 sm:text-[13.5px]"
                  >
                    ثبت درخواست
                  </Link>
                  <Link
                    href="/about"
                    className="inline-flex h-10 w-full items-center justify-center rounded-full border border-white/[0.14] bg-white/[0.03] px-5 text-[12.5px] font-medium text-[#dce8ee] transition-colors duration-200 hover:border-white/30 hover:bg-white/[0.07] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#34dbe6]/75 sm:h-11 sm:w-auto sm:px-6 sm:text-[13.5px]"
                  >
                    آشنایی بیشتر با من
                  </Link>
                </div>
              </div>
            </div>
          </ProjectReveal>
        </div>
      </section>
    </div>
  );
}
