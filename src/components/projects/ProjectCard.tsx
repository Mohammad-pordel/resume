import Image from "next/image";
import Link from "next/link";
import type { ProjectItem } from "@/data/projects";

type ProjectCardProps = {
  project: ProjectItem;
  variant?: "spotlight" | "gallery";
  reversed?: boolean;
  priority?: boolean;
  className?: string;
};

function StatusBadge({ status }: { status: ProjectItem["status"] }) {
  const isWip = status === "در حال توسعه";
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10.5px] font-medium backdrop-blur-md ${
        isWip
          ? "border-amber-300/30 bg-[#141718]/75 text-amber-200/90"
          : "border-white/[0.12] bg-[#080f16]/75 text-[#b9ccd5]"
      }`}
    >
      <span
        aria-hidden="true"
        className={`h-1.5 w-1.5 rounded-full ${isWip ? "bg-amber-300" : "bg-[#34dbe6]"}`}
      />
      {status}
    </span>
  );
}

function OpenArrowIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M11.5 11.5 4.5 4.5" />
      <path d="M4.5 10V4.5H10" />
    </svg>
  );
}

export default function ProjectCard({
  project,
  variant = "gallery",
  reversed = false,
  priority = false,
  className = "",
}: ProjectCardProps) {
  const ambientGlow =
    project.accentTone === "sky"
      ? "rgba(86, 196, 240, 0.16)"
      : project.accentTone === "teal"
        ? "rgba(45, 212, 191, 0.16)"
        : "rgba(52, 219, 230, 0.18)";

  if (variant === "spotlight") {
    return (
      <Link
        href={project.href}
        prefetch={false}
        aria-label={`مشاهده جزئیات پروژه ${project.title}`}
        data-project-reveal
        className={`group relative block overflow-hidden rounded-[28px] border border-white/[0.1] bg-[linear-gradient(155deg,rgba(255,255,255,0.032)_0%,rgba(12,20,28,0.82)_42%,rgba(7,12,18,0.96)_100%)] shadow-[0_32px_80px_-38px_rgba(0,0,0,0.95)] transition-all duration-500 hover:border-[#34dbe6]/38 hover:shadow-[0_36px_90px_-34px_rgba(0,0,0,0.95),0_0_52px_-20px_rgba(52,219,230,0.28)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#34dbe6]/75 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a1016] ${className}`}
      >
        {/* Top subtle cyan specular edge */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-12 top-0 z-20 h-px bg-gradient-to-l from-transparent via-[#34dbe6]/45 to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-100"
        />

        {/* Ambient lighting glow */}
        <div
          aria-hidden="true"
          style={{ background: `radial-gradient(circle, ${ambientGlow} 0%, transparent 70%)` }}
          className={`pointer-events-none absolute -top-24 h-80 w-80 rounded-full blur-3xl transition-opacity duration-500 group-hover:opacity-100 opacity-70 ${
            reversed ? "-left-16" : "-right-16"
          }`}
        />

        <div className="grid grid-cols-1 items-stretch lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)]">
          {/* Dominant Project Visual */}
          <div
            className={`relative min-h-[290px] overflow-hidden bg-[#070d14] sm:min-h-[380px] lg:min-h-[450px] ${
              reversed ? "lg:order-2" : "lg:order-1"
            }`}
          >
            <Image
              src={project.imageSrc}
              alt={project.imageAlt}
              fill
              priority={priority}
              sizes="(max-width: 1024px) 100vw, 56vw"
              className="object-cover object-center transition-transform duration-700 ease-out will-change-transform group-hover:scale-[1.04]"
            />

            {/* Soft directional vignette blending screenshot seamlessly into editorial panel */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-0 hidden lg:block ${
                reversed
                  ? "bg-gradient-to-r from-[#0a121b]/88 via-transparent to-transparent"
                  : "bg-gradient-to-l from-[#0a121b]/88 via-transparent to-transparent"
              }`}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#081018]/90 via-[#081018]/30 to-transparent lg:hidden"
            />

            {/* Minimal floating index & status */}
            <div className="pointer-events-none absolute inset-x-4 top-4 flex items-center justify-between gap-2 sm:inset-x-5 sm:top-5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.14] bg-[#080f16]/75 px-3 py-1 text-[11px] font-medium text-[#d5e3ea] backdrop-blur-md">
                <span className="h-1.5 w-1.5 rounded-full bg-[#34dbe6]" aria-hidden="true" />
                {project.category}
              </span>
              <StatusBadge status={project.status} />
            </div>
          </div>

          {/* Editorial Content Panel */}
          <div
            className={`relative flex flex-col justify-between p-6 sm:p-8 lg:p-10 xl:p-12 ${
              reversed ? "lg:order-1" : "lg:order-2"
            }`}
          >
            <div>
              <div className="flex items-center justify-between gap-4">
                <span className="font-mono text-xs tracking-wider text-[#8fcad6]/80">
                  {project.isReal
                    ? project.status === "در حال توسعه"
                      ? "پروژه مستقل • در حال توسعه"
                      : "پروژه واقعی"
                    : "پروژه ویژه"}
                </span>
                <span className="text-[2.2rem] font-bold leading-none tracking-tight text-white/[0.12] transition-colors duration-300 group-hover:text-[#34dbe6]/35 sm:text-[2.6rem]">
                  {project.number}
                </span>
              </div>

              <h2 className="mt-4 text-[clamp(1.7rem,2.8vw,2.35rem)] font-bold leading-[1.26] tracking-[-0.025em] text-[#eef4f7] transition-colors duration-200 group-hover:text-white">
                {project.title}
              </h2>

              <p className="mt-2 text-[0.98rem] font-medium leading-[1.6] text-[#8fcad6]">
                {project.tagline}
              </p>

              <p className="mt-4 max-w-[46ch] text-[0.93rem] leading-[1.9] text-[#9eb3be]">
                {project.description}
              </p>

              {/* Tech Stack Badges */}
              <ul
                aria-label={`فناوری‌های ${project.title}`}
                className="mt-6 flex flex-wrap items-center gap-1.5"
              >
                {project.tags.map((tag) => (
                  <li
                    key={tag.label}
                    dir={tag.dir ?? "rtl"}
                    className={`rounded-full border border-white/[0.1] bg-white/[0.035] px-3 py-1 text-[11px] font-medium text-[#c9dae2] transition-colors duration-200 group-hover:border-white/[0.16] ${
                      tag.dir === "ltr" ? "font-mono" : ""
                    }`}
                  >
                    {tag.label}
                  </li>
                ))}
              </ul>
            </div>

            {/* Bottom Meta & Open Cue */}
            <div className="mt-8 flex items-center justify-between gap-4 border-t border-white/[0.07] pt-5">
              <div className="flex items-center gap-3 text-xs text-[#8ea3af]">
                {project.year || project.duration ? (
                  <>
                    {project.year && <span>{project.year}</span>}
                    {project.year && project.duration && (
                      <span aria-hidden="true" className="h-1 w-1 rounded-full bg-white/25" />
                    )}
                    {project.duration && <span>{project.duration}</span>}
                  </>
                ) : (
                  <span>{project.role}</span>
                )}
              </div>

              <span className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#eef4f7] transition-colors duration-200 group-hover:text-[#34dbe6]">
                <span>مشاهده مطالعه موردی</span>
                <span className="grid h-8 w-8 place-items-center rounded-full border border-white/[0.14] bg-white/[0.05] text-[#eef4f7] transition-all duration-300 group-hover:border-[#34dbe6]/55 group-hover:bg-[#34dbe6]/15 group-hover:text-[#34dbe6]">
                  <OpenArrowIcon className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </span>
            </div>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link
      href={project.href}
      prefetch={false}
      aria-label={`مشاهده جزئیات پروژه ${project.title}`}
      data-project-reveal
      className={`group relative flex h-full flex-col overflow-hidden rounded-[26px] border border-white/[0.1] bg-[linear-gradient(165deg,rgba(255,255,255,0.03)_0%,rgba(11,19,27,0.84)_48%,rgba(7,12,18,0.96)_100%)] shadow-[0_26px_68px_-34px_rgba(0,0,0,0.92)] transition-all duration-500 hover:-translate-y-1 hover:border-[#34dbe6]/38 hover:shadow-[0_32px_78px_-30px_rgba(0,0,0,0.95),0_0_46px_-22px_rgba(52,219,230,0.3)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#34dbe6]/75 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a1016] ${className}`}
    >
      {/* Subtle top cyan edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-10 top-0 z-20 h-px bg-gradient-to-l from-transparent via-[#34dbe6]/40 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
      />

      {/* Dominant Screenshot Stage */}
      <div
        className={`relative w-full overflow-hidden bg-[#070d14] ${
          project.isPortraitCover ? "aspect-[3/4]" : "aspect-[4/3.6]"
        }`}
      >
        <Image
          src={project.imageSrc}
          alt={project.imageAlt}
          fill
          priority={priority}
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 560px"
          className={`transition-transform duration-700 ease-out will-change-transform group-hover:scale-[1.035] ${
            project.isPortraitCover ? "object-cover object-top" : "object-cover object-center"
          }`}
        />

        {/* Readability vignettes keeping the middle artwork pure */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#060b11]/72 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#091119] via-[#091119]/35 to-transparent"
        />

        {/* Top Badges */}
        <div className="pointer-events-none absolute inset-x-4 top-4 flex items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.14] bg-[#080f16]/75 px-2.5 py-1 text-[10.5px] font-medium text-[#d5e3ea] backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-[#34dbe6]" aria-hidden="true" />
              {project.category}
            </span>
            {project.status === "در حال توسعه" && (
              <StatusBadge status={project.status} />
            )}
          </div>
          <span className="inline-flex items-center rounded-full border border-white/[0.14] bg-[#080f16]/75 px-2.5 py-0.5 text-[11px] font-semibold text-[#eef4f7] backdrop-blur-md">
            {project.number}
          </span>
        </div>
      </div>

      {/* Clean Editorial Footer */}
      <div className="relative flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h2 className="truncate text-[1.35rem] font-bold leading-snug tracking-[-0.02em] text-[#eef4f7] transition-colors duration-200 group-hover:text-white sm:text-[1.45rem]">
                {project.title}
              </h2>
              <p className="mt-1 text-xs font-medium text-[#8fcad6]/90">
                {project.tagline}
              </p>
            </div>

            <span
              aria-hidden="true"
              className="mt-0.5 grid h-10 w-10 shrink-0 place-items-center rounded-2xl border border-white/[0.12] bg-white/[0.04] text-[#dce8ee] transition-all duration-300 group-hover:border-[#34dbe6]/50 group-hover:bg-[#34dbe6] group-hover:text-[#071018] group-hover:shadow-[0_0_22px_rgba(52,219,230,0.38)]"
            >
              <OpenArrowIcon className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </div>

          <p className="mt-3.5 text-[0.9rem] leading-[1.82] text-[#9eb3be]">
            {project.description}
          </p>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.07] pt-4">
          <ul aria-label={`فناوری‌های ${project.title}`} className="flex flex-wrap items-center gap-1.5">
            {project.tags.slice(0, 3).map((tag) => (
              <li
                key={tag.label}
                dir={tag.dir ?? "rtl"}
                className={`rounded-full border border-white/[0.09] bg-white/[0.03] px-2.5 py-0.5 text-[10.5px] font-medium text-[#c5d7e0] ${
                  tag.dir === "ltr" ? "font-mono" : ""
                }`}
              >
                {tag.label}
              </li>
            ))}
          </ul>

          <span className="text-[11px] font-medium text-[#8ea3af] transition-colors duration-200 group-hover:text-[#34dbe6]">
            جزئیات پروژه
          </span>
        </div>
      </div>
    </Link>
  );
}
