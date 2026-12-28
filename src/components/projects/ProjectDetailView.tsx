import Image from "next/image";
import Link from "next/link";
import type { ProjectFeature, ProjectItem } from "@/data/projects";
import ProjectGalleryMockup from "./ProjectGalleryMockup";
import { ProjectReveal } from "./ProjectsMotion";

type ProjectDetailViewProps = {
  project: ProjectItem;
  prevProject: ProjectItem | null;
  nextProject: ProjectItem | null;
};

function FeatureIcon({ icon }: { icon: ProjectFeature["icon"] }) {
  const cls = "h-4.5 w-4.5";
  switch (icon) {
    case "speed":
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M13 2 3 14h7l-1 8 10-12h-7l1-8Z" />
        </svg>
      );
    case "shield":
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 3 5 6v6c0 4.5 3 7.8 7 9 4-1.2 7-4.5 7-9V6l-7-3Z" />
          <path d="m9.5 12 1.8 1.8L15 10" />
        </svg>
      );
    case "layers":
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="m12 3 9 4.5-9 4.5-9-4.5L12 3Z" />
          <path d="m3 12 9 4.5 9-4.5M3 16.5 12 21l9-4.5" />
        </svg>
      );
    case "chart":
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />
        </svg>
      );
    case "sparkles":
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 3l1.6 4.4L18 9l-4.4 1.6L12 15l-1.6-4.4L6 9l4.4-1.6L12 3Z" />
          <path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15Z" />
        </svg>
      );
    case "users":
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="9" cy="8" r="3.2" />
          <path d="M3 19a6 6 0 0 1 12 0M16 5.5a3 3 0 0 1 0 5.5M18 14a5 5 0 0 1 3 4.5" />
        </svg>
      );
    case "globe":
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
        </svg>
      );
    case "check":
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="m8.5 12.2 2.4 2.4 4.8-5.2" />
        </svg>
      );
  }
}

export default function ProjectDetailView({
  project,
  prevProject,
  nextProject,
}: ProjectDetailViewProps) {
  const isWip = project.status === "در حال توسعه";

  return (
    <article dir="rtl" className="relative overflow-x-clip">
      {/* Architectural grid backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[620px] bg-[linear-gradient(to_right,rgba(143,202,214,0.032)_1px,transparent_1px),linear-gradient(to_bottom,rgba(143,202,214,0.032)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_78%_70%_at_50%_18%,#000_20%,transparent_84%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-8 h-[24rem] w-[42rem] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(52,219,230,0.14)_0%,transparent_72%)] blur-3xl"
      />

      {/* 1. Case Study Hero Section */}
      <section className="relative mx-auto max-w-6xl px-5 pb-10 pt-24 md:px-10 md:pb-14 md:pt-32">
        <ProjectReveal immediate>
          {/* Back link */}
          <div data-project-reveal>
            <Link
              href="/projects"
              className="group inline-flex items-center gap-2 text-xs font-medium text-[#8ea3af] transition-colors duration-200 hover:text-[#34dbe6]"
            >
              <svg
                viewBox="0 0 16 16"
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M3.5 8h9" />
                <path d="M8.5 4l4 4-4 4" />
              </svg>
              <span>بازگشت به همه پروژه‌ها</span>
            </Link>
          </div>

          <div className="mt-7 grid grid-cols-1 items-end gap-8 lg:mt-9 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-14">
            {/* Hero Title & Summary */}
            <div>
              <div data-project-reveal className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.1] bg-white/[0.03] px-2.5 py-1 text-[11px] font-medium text-[#d5e3ea]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#34dbe6]" aria-hidden="true" />
                  {project.category}
                </span>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium ${
                    isWip
                      ? "border-amber-300/30 bg-amber-300/[0.07] text-amber-200"
                      : "border-[#34dbe6]/25 bg-[#34dbe6]/[0.06] text-[#8fcad6]"
                  }`}
                >
                  {project.status}
                </span>
                <span className="hidden font-mono text-xs text-white/35 sm:inline">{project.number}</span>
              </div>

              <h1
                data-project-reveal
                className="mt-4 text-[clamp(1.75rem,4vw,3.15rem)] font-bold leading-[1.28] tracking-[-0.03em] text-[#eef4f7] md:mt-5 md:leading-[1.2]"
              >
                {project.detailTitle ?? project.title}
              </h1>

              <p
                data-project-reveal
                className="mt-3 text-[clamp(0.95rem,1.8vw,1.2rem)] font-medium leading-[1.65] text-[#8fcad6]"
              >
                {project.tagline}
              </p>

              <p
                data-project-reveal
                className="mt-3 max-w-[54ch] text-[0.9rem] leading-[1.9] text-[#9eb3be] md:mt-4 md:text-[0.95rem]"
              >
                {project.description}
              </p>

              {/* External Demo & GitHub Links */}
              <div data-project-reveal className="mt-6 flex flex-col gap-3 sm:mt-7 sm:flex-row sm:flex-wrap sm:items-center">
                {project.links.liveUrl ? (
                  <a
                    href={project.links.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[#e6eff3] px-6 text-[13.5px] font-semibold text-[#0a1016] shadow-[0_0_24px_rgba(52,219,230,0.18)] transition-all duration-200 hover:bg-white hover:shadow-[0_0_32px_rgba(52,219,230,0.32)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#34dbe6]/75 sm:w-auto"
                  >
                    <span>
                      {project.ctaLabel ??
                        (project.isReal ? "مشاهده نسخه آنلاین" : "مشاهده نسخه نمایشی")}
                    </span>
                    <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M11.5 11.5 4.5 4.5" />
                      <path d="M4.5 10V4.5H10" />
                    </svg>
                  </a>
                ) : (
                  project.deployments &&
                  project.deployments.length > 0 && (
                    <a
                      href="#deployments"
                      className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[#e6eff3] px-6 text-[13.5px] font-semibold text-[#0a1016] shadow-[0_0_24px_rgba(52,219,230,0.18)] transition-all duration-200 hover:bg-white hover:shadow-[0_0_32px_rgba(52,219,230,0.32)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#34dbe6]/75 sm:w-auto"
                    >
                      <span>مشاهده نمونه‌های زنده</span>
                      <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M8 3.5v9" />
                        <path d="m4.5 9 3.5 3.5L11.5 9" />
                      </svg>
                    </a>
                  )
                )}

                {project.links.githubUrl && (
                  <a
                    href={project.links.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full border border-white/[0.15] bg-white/[0.035] px-6 text-[13.5px] font-medium text-[#eef4f7] transition-colors duration-200 hover:border-white/30 hover:bg-white/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#34dbe6]/75 sm:w-auto"
                  >
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
                      <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.18-3.37-1.18-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.35 1.09 2.92.83.09-.65.35-1.09.64-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.56 9.56 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
                    </svg>
                    <span>مخزن GitHub</span>
                  </a>
                )}
              </div>

              {project.links.isSampleLinks && (
                <p data-project-reveal className="mt-3 text-[11px] text-white/40">
                  این پروژه و لینک‌های آن صرفاً نمونه فرضی و نمایشی هستند.
                </p>
              )}
            </div>

            {/* Minimal Hairline Meta Dossier */}
            <dl
              data-project-reveal
              className="grid grid-cols-2 gap-x-6 gap-y-4 border-t border-white/[0.08] pt-6 lg:border-r lg:border-t-0 lg:pr-8 lg:pt-0"
            >
              {(project.heroMeta
                ? project.heroMeta
                : project.isReal
                  ? [
                      { label: "نقش در پروژه", value: project.role, dir: "rtl" as const },
                      { label: "دسته‌بندی", value: project.category, dir: "rtl" as const },
                      { label: "نوع پروژه", value: "Web Platform", dir: "ltr" as const },
                      { label: "وضعیت", value: project.status, dir: "rtl" as const },
                    ]
                  : [
                      { label: "نقش در پروژه", value: project.role, dir: "rtl" as const },
                      { label: "دسته‌بندی", value: project.category, dir: "rtl" as const },
                      { label: "سال اجرا (نمونه)", value: project.year, dir: "rtl" as const },
                      { label: "مدت تخمینی", value: project.duration, dir: "rtl" as const },
                    ]
              ).map((meta) => (
                <div key={meta.label}>
                  <dt className="text-[11px] font-medium text-[#7e95a2]">{meta.label}</dt>
                  <dd
                    dir={meta.dir ?? "rtl"}
                    className={`mt-1 text-[0.88rem] font-semibold leading-snug text-[#eef4f7] md:text-[0.92rem] ${
                      meta.dir === "ltr" ? "font-mono text-right" : ""
                    }`}
                  >
                    {meta.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </ProjectReveal>
      </section>

      {/* 2. Dominant Hero Visual Showcase */}
      <section className="relative mx-auto max-w-6xl px-5 pb-12 md:px-10 md:pb-20">
        <ProjectReveal immediate>
          <div
            data-project-reveal
            className={`relative overflow-hidden rounded-2xl border border-white/[0.1] bg-[#070d14] p-1.5 shadow-[0_28px_80px_-34px_rgba(0,0,0,0.92)] md:rounded-[28px] md:p-2.5 ${
              project.isPortraitCover && !project.detailDesktopImageSrc ? "mx-auto max-w-[460px]" : ""
            }`}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-12 top-0 z-10 h-px bg-gradient-to-l from-transparent via-[#34dbe6]/55 to-transparent"
            />
            <div
              className={`relative w-full overflow-hidden rounded-[12px] bg-[#060c12] md:rounded-[20px] ${
                project.isPortraitCover && !project.detailDesktopImageSrc
                  ? "aspect-[3/4]"
                  : "aspect-[4/3] max-h-[600px] md:aspect-[16/10]"
              }`}
            >
              {project.detailDesktopImageSrc ? (
                <>
                  <Image
                    src={project.imageSrc}
                    alt={project.imageAlt}
                    fill
                    priority
                    sizes="100vw"
                    className="object-cover object-center md:hidden"
                  />
                  <Image
                    src={project.detailDesktopImageSrc}
                    alt={project.imageAlt}
                    fill
                    priority
                    sizes="(max-width: 1280px) 100vw, 1152px"
                    className="hidden object-cover object-top md:block"
                  />
                </>
              ) : (
                <Image
                  src={project.imageSrc}
                  alt={project.imageAlt}
                  fill
                  priority
                  sizes={
                    project.isPortraitCover
                      ? "(max-width: 640px) 92vw, 460px"
                      : "(max-width: 1280px) 100vw, 1152px"
                  }
                  className={
                    project.isPortraitCover
                      ? "object-cover object-center"
                      : "object-cover object-center"
                  }
                />
              )}
            </div>
          </div>

          {/* Minimal Hairline Highlights Strip */}
          <div
            data-project-reveal
            className="mt-6 grid grid-cols-3 divide-x divide-x-reverse divide-white/[0.08] border-y border-white/[0.08] py-4 md:mt-8 md:py-5"
          >
            {project.metrics.map((metric) => (
              <div
                key={metric.label}
                className="flex flex-col items-center px-2 text-center md:px-5"
              >
                <span className="text-[1rem] font-bold tracking-tight text-[#eef4f7] sm:text-[1.25rem] md:text-[1.5rem]">
                  {metric.value}
                </span>
                <span className="mt-1 text-[10.5px] leading-snug text-[#7e95a2] sm:text-xs">
                  {metric.label}
                </span>
              </div>
            ))}
          </div>
        </ProjectReveal>
      </section>

      {/* 2.5 Optional Development Status Banner */}
      {project.devStatusNote && (
        <section className="relative mx-auto max-w-6xl px-5 pb-6 md:px-10 md:pb-8">
          <ProjectReveal immediate>
            <div
              data-project-reveal
              className="flex flex-col gap-3 rounded-2xl border border-amber-300/25 bg-[linear-gradient(155deg,rgba(251,191,36,0.06)_0%,rgba(14,19,22,0.88)_60%,rgba(8,12,16,0.95)_100%)] p-5 sm:flex-row sm:items-start sm:gap-4 sm:p-6"
            >
              <span className="inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full border border-amber-300/35 bg-amber-300/10 px-3 py-1 text-[11px] font-semibold text-amber-200">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-300" aria-hidden="true" />
                {project.status}
              </span>
              <p className="text-[0.88rem] leading-[1.85] text-[#cbd6dc] md:text-[0.92rem]">
                {project.devStatusNote}
              </p>
            </div>
          </ProjectReveal>
        </section>
      )}

      {/* 3. Project Overview / About & Goals */}
      <section className="relative py-12 md:py-20">
        <div className="mx-auto max-w-6xl px-5 md:px-10">
          <ProjectReveal className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:gap-16">
            <div data-project-reveal>
              <span className="text-xs font-medium text-[#8fcad6]">
                {project.isReal ? "معرفی پروژه" : "مرور کلی"}
              </span>
              <h2 className="mt-2 flex items-center gap-2.5 text-[clamp(1.3rem,2.4vw,1.75rem)] font-bold tracking-[-0.02em] text-[#eef4f7]">
                <span aria-hidden="true" className="h-5 w-1 rounded-full bg-[#34dbe6]" />
                <span>{project.aboutHeading ?? "مرور کلی پروژه"}</span>
              </h2>
              {project.aboutParagraphs && project.aboutParagraphs.length > 0 ? (
                <div className="mt-4 max-w-[60ch] space-y-3.5 text-[0.92rem] leading-[1.95] text-[#a7bac4] md:mt-5 md:text-[0.97rem] md:leading-[2]">
                  {project.aboutParagraphs.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>
              ) : (
                <p className="mt-4 max-w-[60ch] text-[0.92rem] leading-[1.95] text-[#a7bac4] md:mt-5 md:text-[0.97rem] md:leading-[2]">
                  {project.overview}
                </p>
              )}
            </div>

            <div data-project-reveal>
              <h2 className="flex items-center gap-2.5 text-[clamp(1.25rem,2.2vw,1.55rem)] font-bold tracking-[-0.02em] text-[#eef4f7] lg:mt-6">
                <span aria-hidden="true" className="h-5 w-1 rounded-full bg-[#8fcad6]" />
                <span>اهداف کلیدی</span>
              </h2>
              <ul className="mt-4 divide-y divide-white/[0.06] border-y border-white/[0.06] md:mt-5">
                {project.goals.map((goal, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 py-3.5 text-[0.9rem] leading-[1.78] text-[#c5d7e0] md:py-4 md:text-[0.93rem]"
                  >
                    <span className="mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#34dbe6]/12 text-[#34dbe6]">
                      <svg viewBox="0 0 12 12" className="h-2.5 w-2.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="m2.5 6.2 2.2 2.2 4.8-4.8" />
                      </svg>
                    </span>
                    <span>{goal}</span>
                  </li>
                ))}
              </ul>
            </div>
          </ProjectReveal>
        </div>
      </section>

      {/* 3.5 Dedicated Role Section (for real-world projects) */}
      {project.roleSection && (
        <section className="relative border-t border-white/[0.06] bg-[#080e14]/70 py-12 md:py-20">
          <div className="mx-auto max-w-6xl px-5 md:px-10">
            <ProjectReveal>
              <div
                data-project-reveal
                className="relative overflow-hidden rounded-2xl border border-[#34dbe6]/18 bg-[linear-gradient(155deg,rgba(52,219,230,0.05)_0%,rgba(11,20,29,0.9)_45%,rgba(7,12,18,0.96)_100%)] p-5 sm:p-7 md:rounded-[28px] lg:p-10"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full bg-[radial-gradient(circle,rgba(52,219,230,0.12),transparent_70%)] blur-2xl"
                />
                <div className="relative grid grid-cols-1 gap-7 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-12">
                  <div>
                    <span className="inline-flex items-center gap-2 text-xs font-medium text-[#8fcad6]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#34dbe6]" aria-hidden="true" />
                      {project.roleSection.eyebrow ?? "مشارکت تخصصی"}
                    </span>
                    <h2 className="mt-2 text-[clamp(1.3rem,2.4vw,1.8rem)] font-bold tracking-[-0.02em] text-[#eef4f7]">
                      {project.roleSection.title}
                    </h2>
                    <div className="mt-3.5 space-y-3 text-[0.9rem] leading-[1.9] text-[#b4c6cf] md:text-[0.95rem] md:leading-[1.95]">
                      {project.roleSection.paragraphs.map((paragraph, idx) => (
                        <p key={idx}>{paragraph}</p>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xs font-semibold text-[#8fcad6] md:text-sm md:text-[#dce8ee]">
                      {project.roleSection.contributionsHeading ?? "محورهای اصلی همکاری در بخش Front-End"}
                    </h3>
                    <ul className="mt-3 divide-y divide-white/[0.06] border-y border-white/[0.06] md:mt-4">
                      {project.roleSection.contributions.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 py-2.5 text-[0.87rem] leading-[1.7] text-[#d5e3ea] md:py-3 md:text-[0.9rem]"
                        >
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#34dbe6]" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </ProjectReveal>
          </div>
        </section>
      )}

      {/* 3.6 Real-World Client Deployments (for reusable commercial products) */}
      {project.deployments && project.deployments.length > 0 && (
        <section
          id="deployments"
          className="relative scroll-mt-20 border-t border-white/[0.06] py-12 md:py-20"
        >
          <div className="mx-auto max-w-6xl px-5 md:px-10">
            <ProjectReveal>
              <div data-project-reveal className="max-w-2xl">
                <span className="text-xs font-medium text-[#8fcad6]">استقرارهای تجاری</span>
                <h2 className="mt-1.5 text-[clamp(1.35rem,2.5vw,1.9rem)] font-bold tracking-[-0.02em] text-[#eef4f7]">
                  {project.deploymentsHeading ?? "نمونه‌های واقعی راه‌اندازی‌شده"}
                </h2>
                {project.deploymentsLead && (
                  <p className="mt-2.5 text-[0.9rem] leading-[1.85] text-[#9eb3be] md:text-[0.94rem]">
                    {project.deploymentsLead}
                  </p>
                )}
              </div>

              <div className="mt-7 grid grid-cols-1 gap-4 sm:mt-9 md:grid-cols-2 md:gap-6">
                {project.deployments.map((deployment) => (
                  <a
                    key={deployment.id}
                    href={deployment.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-project-reveal
                    className="group flex flex-col justify-between rounded-2xl border border-white/[0.09] bg-[linear-gradient(155deg,rgba(255,255,255,0.03),rgba(9,16,24,0.9))] p-5 transition-all duration-300 hover:border-[#34dbe6]/38 hover:shadow-[0_24px_60px_-28px_rgba(0,0,0,0.9),0_0_32px_-18px_rgba(52,219,230,0.3)] sm:p-6"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <h3 className="text-[1.08rem] font-bold text-[#eef4f7] transition-colors group-hover:text-white sm:text-[1.18rem]">
                            {deployment.name}
                          </h3>
                          <span dir="ltr" className="mt-0.5 block font-mono text-[11px] text-[#8fcad6]/80">
                            {deployment.englishName}
                          </span>
                        </div>
                        <span
                          aria-hidden="true"
                          className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-white/[0.12] bg-white/[0.04] text-[#dce8ee] transition-all duration-300 group-hover:border-[#34dbe6]/50 group-hover:bg-[#34dbe6] group-hover:text-[#071018]"
                        >
                          <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M11.5 11.5 4.5 4.5" />
                            <path d="M4.5 10V4.5H10" />
                          </svg>
                        </span>
                      </div>
                      <p className="mt-3 text-[0.87rem] leading-[1.82] text-[#9eb3be] sm:text-[0.9rem]">
                        {deployment.description}
                      </p>
                    </div>

                    <div className="mt-5 flex items-center justify-between gap-2 border-t border-white/[0.07] pt-3.5 text-xs">
                      <span dir="ltr" className="truncate font-mono text-[#7e95a2]">
                        {deployment.liveUrl.replace(/^https?:\/\//, "")}
                      </span>
                      <span className="shrink-0 font-semibold text-[#34dbe6]">
                        مشاهده وب‌سایت
                      </span>
                    </div>
                  </a>
                ))}
              </div>
            </ProjectReveal>
          </div>
        </section>
      )}

      {/* 4. Key Features */}
      {project.features.length > 0 && (
        <section className={`relative border-t border-white/[0.06] py-12 md:py-20 ${project.roleSection ? "" : "bg-[#080e14]/70"}`}>
          <div className="mx-auto max-w-6xl px-5 md:px-10">
            <ProjectReveal>
              <div data-project-reveal className="max-w-2xl">
                <span className="text-xs font-medium text-[#8fcad6]">قابلیت‌های اصلی</span>
                <h2 className="mt-2 text-[clamp(1.35rem,2.5vw,1.9rem)] font-bold tracking-[-0.02em] text-[#eef4f7]">
                  {project.featuresHeading ?? "ویژگی‌هایی که این محصول را متمایز می‌کند"}
                </h2>
              </div>

              <div className={`mt-7 grid grid-cols-1 divide-y divide-white/[0.07] sm:mt-9 sm:grid-cols-2 sm:gap-5 sm:divide-y-0 ${project.features.length >= 5 ? "lg:grid-cols-3" : ""}`}>
                {project.features.map((feature) => (
                  <div
                    key={feature.title}
                    data-project-reveal
                    className="flex items-start gap-3.5 py-4 sm:block sm:rounded-2xl sm:border sm:border-white/[0.08] sm:bg-white/[0.02] sm:p-5 sm:transition-colors sm:duration-300 sm:hover:border-[#34dbe6]/30 md:p-6"
                  >
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-[#34dbe6]/24 bg-[#34dbe6]/[0.07] text-[#34dbe6] sm:h-11 sm:w-11 sm:rounded-2xl">
                      <FeatureIcon icon={feature.icon} />
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-[0.98rem] font-bold text-[#eef4f7] sm:mt-4 sm:text-[1.05rem]">
                        {feature.title}
                      </h3>
                      <p className="mt-1 text-[0.86rem] leading-[1.8] text-[#9eb3be] sm:mt-2 sm:text-[0.9rem]">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </ProjectReveal>
          </div>
        </section>
      )}

      {/* 5. Visual Gallery (Horizontal swipe on mobile, 3-col grid on desktop) */}
      {project.gallery.length > 0 && (
        <section className="relative border-t border-white/[0.06] bg-[#080e14]/70 py-12 md:py-20">
          <div className="mx-auto max-w-6xl px-5 md:px-10">
            <ProjectReveal>
              <div data-project-reveal className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
                <div>
                  <span className="text-xs font-medium text-[#8fcad6]">گالری بصری</span>
                  <h2 className="mt-1.5 text-[clamp(1.35rem,2.5vw,1.9rem)] font-bold tracking-[-0.02em] text-[#eef4f7]">
                    نگاهی نزدیک به رابط کاربری
                  </h2>
                </div>
                <span className="text-[11px] text-white/40 sm:text-xs">
                  {project.galleryNote ?? "ماکاپ‌های نمایشی طراحی‌شده"}
                </span>
              </div>

              <div className="-mx-5 mt-7 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:mx-0 lg:mt-9 lg:grid lg:grid-cols-3 lg:gap-6 lg:overflow-visible lg:px-0 lg:pb-0">
                {project.gallery.map((item) => (
                  <figure
                    key={item.id}
                    data-project-reveal
                    className="flex w-[84vw] max-w-[340px] shrink-0 snap-center flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0b141d]/75 p-3.5 transition-colors duration-300 hover:border-white/[0.16] lg:w-auto lg:max-w-none lg:p-4"
                  >
                    <div className="flex-1">
                      <ProjectGalleryMockup variant={item.variant} />
                    </div>
                    <figcaption className="mt-3.5 px-1">
                      <h3 className="text-[0.94rem] font-bold text-[#eef4f7]">{item.title}</h3>
                      <p className="mt-1 text-[0.82rem] leading-[1.7] text-[#8ea3af]">
                        {item.caption}
                      </p>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </ProjectReveal>
          </div>
        </section>
      )}

      {/* 5.5 Structured Project Information (Minimal Hairline Table) */}
      {project.projectInfo && project.projectInfo.length > 0 && (
        <section className="relative border-t border-white/[0.06] py-12 md:py-20">
          <div className="mx-auto max-w-6xl px-5 md:px-10">
            <ProjectReveal>
              <div data-project-reveal className="max-w-2xl">
                <span className="text-xs font-medium text-[#8fcad6]">مشخصات پروژه</span>
                <h2 className="mt-1.5 text-[clamp(1.35rem,2.5vw,1.9rem)] font-bold tracking-[-0.02em] text-[#eef4f7]">
                  اطلاعات پروژه
                </h2>
              </div>

              <dl className="mt-7 grid grid-cols-1 divide-y divide-white/[0.07] border-y border-white/[0.07] sm:mt-9 sm:grid-cols-2 sm:gap-x-8 sm:divide-y-0 lg:grid-cols-3">
                {project.projectInfo.map((info) => (
                  <div
                    key={info.label}
                    data-project-reveal
                    className="flex items-center justify-between gap-4 py-3.5 sm:block sm:border-b sm:border-white/[0.07] sm:py-5"
                  >
                    <dt className="shrink-0 text-xs font-medium text-[#7e95a2]">{info.label}</dt>
                    <dd
                      dir={info.dir ?? "rtl"}
                      className={`text-[0.88rem] font-semibold text-[#eef4f7] sm:mt-1.5 sm:text-[0.95rem] ${
                        info.dir === "ltr" ? "font-mono text-left sm:text-right" : ""
                      }`}
                    >
                      {info.href ? (
                        <a
                          href={info.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#34dbe6] underline decoration-[#34dbe6]/35 underline-offset-4 transition-colors hover:text-white"
                        >
                          {info.value}
                        </a>
                      ) : (
                        info.value
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </ProjectReveal>
          </div>
        </section>
      )}

      {/* 6. Technologies Used (only rendered when explicitly verified/provided) */}
      {project.techStack.length > 0 && (
        <section className="relative border-t border-white/[0.06] bg-[#080e14]/70 py-16 md:py-24">
          <div className="mx-auto max-w-6xl px-5 md:px-10">
            <ProjectReveal>
              <div data-project-reveal className="max-w-2xl">
                <span className="text-xs font-medium text-[#8fcad6]">پشته فنی</span>
                <h2 className="mt-2 text-[clamp(1.5rem,2.6vw,2rem)] font-bold tracking-[-0.02em] text-[#eef4f7]">
                  فناوری‌های به‌کاررفته
                </h2>
              </div>

              <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {project.techStack.map((tech) => (
                  <div
                    key={tech.name}
                    data-project-reveal
                    className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        dir={tech.dir ?? "ltr"}
                        className="font-mono text-[0.95rem] font-semibold text-[#eef4f7]"
                      >
                        {tech.name}
                      </span>
                      <span className="rounded-full border border-white/[0.09] bg-white/[0.04] px-2.5 py-0.5 text-[10.5px] text-[#8fcad6]">
                        {tech.category}
                      </span>
                    </div>
                    <p className="mt-3 text-[0.86rem] leading-[1.8] text-[#9eb3be]">
                      {tech.role}
                    </p>
                  </div>
                ))}
              </div>
            </ProjectReveal>
          </div>
        </section>
      )}

      {/* 7. Technical Challenges & Solutions */}
      {project.challenges.length > 0 && (
        <section className="relative border-t border-white/[0.06] py-16 md:py-24">
          <div className="mx-auto max-w-6xl px-5 md:px-10">
            <ProjectReveal>
              <div data-project-reveal className="max-w-2xl">
                <span className="text-xs font-medium text-[#8fcad6]">تجربه مهندسی</span>
                <h2 className="mt-2 text-[clamp(1.5rem,2.6vw,2rem)] font-bold tracking-[-0.02em] text-[#eef4f7]">
                  چالش‌های فنی و راه‌حل‌ها
                </h2>
              </div>

              <div className="mt-10 space-y-5">
                {project.challenges.map((item, idx) => (
                  <div
                    key={item.title}
                    data-project-reveal
                    className="overflow-hidden rounded-3xl border border-white/[0.09] bg-[#0b131c]/80"
                  >
                    <div className="flex items-center gap-3 border-b border-white/[0.07] px-6 py-4">
                      <span className="grid h-7 w-7 place-items-center rounded-full border border-[#34dbe6]/35 bg-[#34dbe6]/10 font-mono text-xs font-semibold text-[#34dbe6]">
                        {idx + 1}
                      </span>
                      <h3 className="text-[1.06rem] font-bold text-[#eef4f7]">{item.title}</h3>
                    </div>

                    <div className="grid grid-cols-1 divide-y divide-white/[0.06] md:grid-cols-2 md:divide-x md:divide-y-0 md:divide-x-reverse">
                      <div className="p-6">
                        <span className="text-[11px] font-semibold text-white/50">چالش</span>
                        <p className="mt-2 text-[0.92rem] leading-[1.9] text-[#a7bac4]">
                          {item.problem}
                        </p>
                      </div>
                      <div className="bg-[#34dbe6]/[0.03] p-6">
                        <span className="text-[11px] font-semibold text-[#34dbe6]">راه‌حل</span>
                        <p className="mt-2 text-[0.92rem] leading-[1.9] text-[#d5e3ea]">
                          {item.solution}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </ProjectReveal>
          </div>
        </section>
      )}

      {/* 7.5 Final Call to Action (for real-world projects) */}
      {project.isReal && (
        <section className="relative border-t border-white/[0.06] py-12 md:py-20">
          <div className="mx-auto max-w-6xl px-5 md:px-10">
            <ProjectReveal>
              <div
                data-project-reveal
                className="relative overflow-hidden rounded-2xl border border-white/[0.09] bg-[#0c151e]/80 p-6 backdrop-blur-md md:rounded-3xl sm:p-10"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -left-20 -top-24 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(52,219,230,0.14),transparent_70%)] blur-2xl"
                />
                <div className="relative flex flex-col items-start justify-between gap-5 md:flex-row md:items-center md:gap-6">
                  <div className="max-w-xl">
                    <h2 className="text-[clamp(1.25rem,2.4vw,1.75rem)] font-bold tracking-[-0.02em] text-[#eef4f7]">
                      پروژه بعدی شما چه خواهد بود؟
                    </h2>
                    <p className="mt-2 text-[0.88rem] leading-[1.85] text-[#9eb3be] md:text-[0.92rem]">
                      اگر ایده‌ای برای ساخت یک محصول دیجیتال دارید یا برای کسب‌وکارتان به یک وب‌سایت یا راهکار نرم‌افزاری نیاز دارید، می‌توانید جزئیات آن را با من مطرح کنید تا درباره راهکارهای مناسب و مسیر اجرا گفت‌وگو کنیم.
                    </p>
                  </div>
                  <Link
                    href="/assistant?intent=collaborate"
                    className="inline-flex h-11 w-full shrink-0 items-center justify-center rounded-full bg-[#e6eff3] px-6 text-[13.5px] font-semibold text-[#0a1016] shadow-[0_0_24px_rgba(52,219,230,0.18)] transition-all duration-200 hover:bg-white hover:shadow-[0_0_30px_rgba(52,219,230,0.32)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#34dbe6]/75 sm:w-auto"
                  >
                    ایده یا نیازتان را مطرح کنید
                  </Link>
                </div>
              </div>
            </ProjectReveal>
          </div>
        </section>
      )}

      {/* 8. Previous & Next Project Navigation */}
      {(prevProject || nextProject) && (
        <section className="relative border-t border-white/[0.06] bg-[#080e14]/85 py-14 md:py-20">
          <div className="mx-auto max-w-6xl px-5 md:px-10">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {prevProject && (
                <Link
                  href={prevProject.href}
                  prefetch={false}
                  className="group flex items-center gap-4 overflow-hidden rounded-3xl border border-white/[0.09] bg-[#0b141d] p-3.5 transition-all duration-300 hover:border-[#34dbe6]/38 hover:bg-[#0e1924]"
                >
                  <div className="relative h-20 w-24 shrink-0 overflow-hidden rounded-2xl bg-[#070d14]">
                    <Image
                      src={prevProject.imageSrc}
                      alt={prevProject.imageAlt}
                      fill
                      sizes="96px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="text-[11px] font-medium text-[#8ea3af]">پروژه قبلی</span>
                    <div className="mt-1 truncate text-[1.05rem] font-bold text-[#eef4f7] group-hover:text-white">
                      {prevProject.title}
                    </div>
                    <span className="mt-0.5 block text-xs text-[#8fcad6]/80">
                      {prevProject.category}
                    </span>
                  </div>
                </Link>
              )}

              {nextProject && (
                <Link
                  href={nextProject.href}
                  prefetch={false}
                  className="group flex items-center justify-between gap-4 overflow-hidden rounded-3xl border border-white/[0.09] bg-[#0b141d] p-3.5 text-left transition-all duration-300 hover:border-[#34dbe6]/38 hover:bg-[#0e1924]"
                >
                  <div className="min-w-0 flex-1">
                    <span className="text-[11px] font-medium text-[#8ea3af]">پروژه بعدی</span>
                    <div className="mt-1 truncate text-[1.05rem] font-bold text-[#eef4f7] group-hover:text-white">
                      {nextProject.title}
                    </div>
                    <span className="mt-0.5 block text-xs text-[#8fcad6]/80">
                      {nextProject.category}
                    </span>
                  </div>
                  <div className="relative h-20 w-24 shrink-0 overflow-hidden rounded-2xl bg-[#070d14]">
                    <Image
                      src={nextProject.imageSrc}
                      alt={nextProject.imageAlt}
                      fill
                      sizes="96px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                </Link>
              )}
            </div>

            <div className="mt-10 text-center">
              <Link
                href="/projects"
                className="inline-flex h-11 items-center justify-center rounded-full border border-white/[0.14] bg-white/[0.03] px-7 text-[13.5px] font-medium text-[#eef4f7] transition-colors duration-200 hover:border-[#34dbe6]/40 hover:bg-white/[0.07]"
              >
                مشاهده همه پروژه‌ها
              </Link>
            </div>
          </div>
        </section>
      )}
    </article>
  );
}
