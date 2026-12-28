import Image from "next/image";
import type { ProjectItem } from "@/data/projects";

type ProjectPreviewProps = {
  project: ProjectItem;
  priority?: boolean;
};

function StorePreview() {
  return (
    <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-[#0f2936] via-[#0c1d27] to-[#081118]">
      {/* Ambient studio lighting */}
      <div
        aria-hidden="true"
        className="absolute -right-10 -top-12 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(52,219,230,0.22),transparent_68%)] blur-2xl"
      />
      <div
        aria-hidden="true"
        className="absolute -left-16 bottom-12 h-52 w-52 rounded-full bg-[radial-gradient(circle,rgba(120,185,220,0.16),transparent_68%)] blur-2xl"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(rgba(143,202,214,0.045)_1px,transparent_1px),linear-gradient(90deg,rgba(143,202,214,0.045)_1px,transparent_1px)] bg-[size:36px_36px] [mask-image:radial-gradient(ellipse_78%_70%_at_50%_38%,#000_25%,transparent_100%)]"
      />

      {/* Framed storefront UI mockup */}
      <div className="absolute inset-x-4 top-12 bottom-[38%] overflow-hidden rounded-2xl border border-white/[0.11] bg-[#0a161f]/80 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.8)] backdrop-blur-md sm:inset-x-5">
        {/* Mini browser/app header */}
        <div className="flex items-center justify-between border-b border-white/[0.07] bg-white/[0.025] px-3.5 py-2.5">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-1.5 w-1.5 rounded-full bg-white/25" />
            <span className="h-1.5 w-1.5 rounded-full bg-white/15" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#34dbe6]/60" />
          </div>
          <div className="h-2 w-24 rounded-full bg-white/[0.07]" />
          <div className="flex items-center gap-1.5">
            <span className="grid h-5 w-5 place-items-center rounded-md border border-[#34dbe6]/30 bg-[#34dbe6]/12 text-[9px] font-semibold text-[#8fcad6]">
              ۳
            </span>
          </div>
        </div>

        {/* Store body */}
        <div className="p-3 sm:p-3.5">
          {/* Featured hero banner */}
          <div className="relative overflow-hidden rounded-xl border border-white/[0.08] bg-gradient-to-l from-[#153a49]/90 via-[#102935]/90 to-[#0d2029]/90 p-3">
            <div
              aria-hidden="true"
              className="absolute -left-6 -top-6 h-24 w-24 rounded-full bg-[radial-gradient(circle,rgba(52,219,230,0.28),transparent_70%)]"
            />
            <div className="relative flex items-center justify-between gap-3">
              <div className="space-y-1.5">
                <div className="h-1.5 w-12 rounded-full bg-[#34dbe6]/65" />
                <div className="h-2.5 w-28 rounded-full bg-white/80" />
                <div className="h-1.5 w-20 rounded-full bg-white/30" />
              </div>
              <div className="relative grid h-12 w-16 shrink-0 place-items-center rounded-lg border border-white/[0.12] bg-white/[0.06]">
                <svg viewBox="0 0 24 24" className="h-6 w-6 text-[#8fcad6]" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
                  <path d="M6 8h12l-1 11H7L6 8Z" />
                  <path d="M9 8a3 3 0 0 1 6 0" />
                </svg>
              </div>
            </div>
          </div>

          {/* Product grid */}
          <div className="mt-2.5 grid grid-cols-3 gap-2">
            {[
              { active: false, accent: "from-[#1a3f50] to-[#0f2430]" },
              { active: true, accent: "from-[#1e4d5a] to-[#112c38]" },
              { active: false, accent: "from-[#183847] to-[#0f222d]" },
            ].map((item, idx) => (
              <div
                key={idx}
                className={`rounded-xl border p-1.5 transition-colors ${
                  item.active
                    ? "border-[#34dbe6]/35 bg-white/[0.06]"
                    : "border-white/[0.06] bg-white/[0.025]"
                }`}
              >
                <div
                  className={`relative h-14 overflow-hidden rounded-lg bg-gradient-to-br sm:h-16 ${item.accent}`}
                >
                  <div className="absolute inset-x-2 bottom-2 h-1 rounded-full bg-white/15" />
                  {item.active && (
                    <span className="absolute left-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-[#34dbe6] shadow-[0_0_8px_#34dbe6]" />
                  )}
                </div>
                <div className="mt-2 flex items-center justify-between gap-1 px-0.5">
                  <div className="space-y-1">
                    <div className="h-1.5 w-9 rounded-full bg-white/45" />
                    <div className="h-1 w-6 rounded-full bg-[#8fcad6]/55" />
                  </div>
                  <span
                    className={`h-3.5 w-3.5 shrink-0 rounded-full border ${
                      item.active
                        ? "border-[#34dbe6]/55 bg-[#34dbe6]/20"
                        : "border-white/15 bg-white/[0.05]"
                    }`}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Floating checkout summary badge */}
      <div className="absolute left-5 top-[50%] flex items-center gap-2 rounded-full border border-[#34dbe6]/30 bg-[#0a141c]/85 px-3 py-1.5 shadow-[0_12px_30px_rgba(0,0,0,0.55)] backdrop-blur-md">
        <span className="h-2 w-2 rounded-full bg-[#34dbe6] shadow-[0_0_10px_#34dbe6]" />
        <span className="h-1.5 w-12 rounded-full bg-white/60" />
      </div>
    </div>
  );
}

function MapPreview() {
  return (
    <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-[#0c2135] via-[#0a1724] to-[#070f18]">
      {/* Topographic grid */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(rgba(143,202,214,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(143,202,214,0.08)_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_90%_75%_at_50%_40%,#000_30%,transparent_95%)]"
      />
      {/* Cyan radar glow */}
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-[38%] h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(52,219,230,0.24),rgba(52,219,230,0.06)_44%,transparent_72%)] blur-xl"
      />

      {/* Interactive map vector canvas */}
      <svg
        viewBox="0 0 360 320"
        className="absolute inset-x-0 top-0 h-[76%] w-full"
        fill="none"
        aria-hidden="true"
      >
        {/* Subtle contour curves */}
        <path
          d="M-10 92 C 60 54, 130 130, 210 86 S 330 62, 380 105"
          stroke="#8fcad6"
          strokeOpacity="0.14"
          strokeWidth="1.2"
        />
        <path
          d="M-20 185 C 55 152, 135 232, 228 168 S 325 142, 385 182"
          stroke="#8fcad6"
          strokeOpacity="0.12"
          strokeWidth="1.2"
        />
        <path
          d="M15 246 C 95 215, 175 268, 255 218 S 335 202, 375 232"
          stroke="#8fcad6"
          strokeOpacity="0.09"
          strokeWidth="1"
        />

        {/* Secondary dashed network lines */}
        <path
          d="M68 188 Q 140 120, 206 138 T 304 88"
          stroke="#8fcad6"
          strokeOpacity="0.38"
          strokeWidth="1.5"
          strokeDasharray="5 5"
        />
        <path
          d="M112 96 Q 170 156, 206 138 Q 252 178, 286 202"
          stroke="#34dbe6"
          strokeOpacity="0.35"
          strokeWidth="1.4"
        />

        {/* Primary glowing route */}
        <path
          d="M48 214 C 96 146, 152 210, 206 138 C 242 92, 276 106, 304 88"
          stroke="url(#routeGrad)"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M48 214 C 96 146, 152 210, 206 138 C 242 92, 276 106, 304 88"
          stroke="#34dbe6"
          strokeOpacity="0.24"
          strokeWidth="9"
          strokeLinecap="round"
        />

        {/* Data cluster nodes */}
        {[
          { cx: 48, cy: 214, r: 5 },
          { cx: 112, cy: 96, r: 4 },
          { cx: 286, cy: 202, r: 4.5 },
          { cx: 304, cy: 88, r: 5 },
        ].map((node, i) => (
          <g key={i}>
            <circle cx={node.cx} cy={node.cy} r={node.r + 7} fill="#34dbe6" fillOpacity="0.1" />
            <circle cx={node.cx} cy={node.cy} r={node.r + 3} stroke="#8fcad6" strokeOpacity="0.4" strokeWidth="1" />
            <circle cx={node.cx} cy={node.cy} r={node.r - 1} fill="#eef4f7" />
          </g>
        ))}

        {/* Cluster pill bubbles */}
        <g>
          <circle cx="96" cy="156" r="13" fill="#0d2534" stroke="#34dbe6" strokeOpacity="0.45" strokeWidth="1.2" />
          <circle cx="96" cy="156" r="4" fill="#8fcad6" fillOpacity="0.85" />
        </g>
        <g>
          <circle cx="252" cy="152" r="11" fill="#0d2534" stroke="#8fcad6" strokeOpacity="0.35" strokeWidth="1.2" />
          <circle cx="252" cy="152" r="3.5" fill="#8fcad6" fillOpacity="0.7" />
        </g>

        {/* Active focal marker */}
        <g>
          <circle cx="206" cy="138" r="34" stroke="#34dbe6" strokeOpacity="0.2" strokeWidth="1" />
          <circle cx="206" cy="138" r="21" fill="#34dbe6" fillOpacity="0.14" stroke="#34dbe6" strokeOpacity="0.55" strokeWidth="1.2" />
          <circle cx="206" cy="138" r="8" fill="#34dbe6" />
          <circle cx="206" cy="138" r="3.5" fill="#eef4f7" />
        </g>

        <defs>
          <linearGradient id="routeGrad" x1="48" y1="214" x2="304" y2="88" gradientUnits="userSpaceOnUse">
            <stop stopColor="#8fcad6" stopOpacity="0.5" />
            <stop offset="0.55" stopColor="#34dbe6" />
            <stop offset="1" stopColor="#eef4f7" />
          </linearGradient>
        </defs>
      </svg>

      {/* Floating glass layer/filter chip */}
      <div className="absolute right-4 top-14 flex items-center gap-2 rounded-xl border border-white/[0.11] bg-[#0a141d]/75 px-3 py-2 backdrop-blur-md sm:right-5">
        <span className="h-2 w-2 rounded-full bg-[#34dbe6]" />
        <div className="space-y-1">
          <div className="h-1.5 w-14 rounded-full bg-white/65" />
          <div className="h-1 w-9 rounded-full bg-[#8fcad6]/55" />
        </div>
      </div>

      {/* Mini zoom control stack */}
      <div className="absolute left-4 top-14 flex flex-col gap-1 rounded-xl border border-white/[0.1] bg-[#0a141d]/70 p-1 backdrop-blur-md sm:left-5" aria-hidden="true">
        <span className="grid h-5 w-5 place-items-center rounded-md bg-white/[0.06] text-[11px] leading-none text-[#c5d7e0]">+</span>
        <span className="grid h-5 w-5 place-items-center rounded-md bg-white/[0.03] text-[11px] leading-none text-[#94a8b3]">−</span>
      </div>
    </div>
  );
}

function BookingPreview() {
  const days = Array.from({ length: 21 }, (_, i) => i);
  const activeDay = 9;
  const availableDays = new Set([3, 4, 8, 9, 10, 14, 16, 17]);

  return (
    <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-[#0c2b31] via-[#0b1b22] to-[#081016]">
      {/* Soft aurora glow */}
      <div
        aria-hidden="true"
        className="absolute left-1/4 top-10 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(52,219,230,0.22),transparent_68%)] blur-2xl"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(rgba(143,202,214,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(143,202,214,0.04)_1px,transparent_1px)] bg-[size:34px_34px] [mask-image:radial-gradient(ellipse_80%_72%_at_50%_38%,#000_25%,transparent_100%)]"
      />

      {/* Calendar & booking panel */}
      <div className="absolute inset-x-4 top-12 bottom-[38%] overflow-hidden rounded-2xl border border-white/[0.11] bg-[#0a151b]/80 p-3.5 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.8)] backdrop-blur-md sm:inset-x-5">
        {/* Header bar */}
        <div className="flex items-center justify-between border-b border-white/[0.07] pb-2.5">
          <div className="flex items-center gap-2">
            <span className="h-6 w-6 rounded-full border border-[#34dbe6]/35 bg-gradient-to-br from-[#34dbe6]/25 to-white/5" />
            <div className="space-y-1">
              <div className="h-2 w-16 rounded-full bg-white/75" />
              <div className="flex items-center gap-0.5" aria-hidden="true">
                {[0, 1, 2, 3, 4].map((s) => (
                  <span key={s} className="h-1 w-1 rounded-full bg-[#34dbe6]/80" />
                ))}
              </div>
            </div>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full border border-[#34dbe6]/30 bg-[#34dbe6]/12 px-2 py-0.5 text-[9px] font-medium text-[#8fcad6]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#34dbe6]" />
            هوشمند
          </span>
        </div>

        {/* Calendar grid */}
        <div className="mt-3 grid grid-cols-7 gap-1.5">
          {days.map((day) => {
            const isSelected = day === activeDay;
            const isOpen = availableDays.has(day);
            return (
              <div
                key={day}
                className={`grid aspect-square place-items-center rounded-lg border transition-colors ${
                  isSelected
                    ? "border-[#34dbe6]/75 bg-[#34dbe6]/25 shadow-[0_0_16px_rgba(52,219,230,0.35)]"
                    : isOpen
                    ? "border-white/[0.09] bg-white/[0.045]"
                    : "border-transparent bg-white/[0.015]"
                }`}
              >
                <span
                  className={`rounded-full ${
                    isSelected
                      ? "h-2 w-2 bg-[#eef4f7]"
                      : isOpen
                      ? "h-1.5 w-1.5 bg-[#8fcad6]/55"
                      : "h-1 w-1 bg-white/15"
                  }`}
                />
              </div>
            );
          })}
        </div>

        {/* Time slots row */}
        <div className="mt-3 grid grid-cols-3 gap-2">
          {[false, true, false].map((active, i) => (
            <div
              key={i}
              className={`flex h-7 items-center justify-center rounded-lg border ${
                active
                  ? "border-[#34dbe6]/55 bg-[#34dbe6]/18"
                  : "border-white/[0.08] bg-white/[0.03]"
              }`}
            >
              <span
                className={`h-1.5 w-9 rounded-full ${
                  active ? "bg-[#eef4f7]/85" : "bg-white/30"
                }`}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Floating review/confirmation indicator */}
      <div className="absolute right-5 top-[51%] flex items-center gap-2 rounded-full border border-white/[0.12] bg-[#0a151b]/88 px-3 py-1.5 shadow-[0_12px_30px_rgba(0,0,0,0.55)] backdrop-blur-md">
        <svg viewBox="0 0 16 16" className="h-3 w-3 text-[#34dbe6]" fill="currentColor" aria-hidden="true">
          <path d="M8 1.5 9.8 5.2 14 5.8l-3 2.9.7 4.1L8 10.8 4.3 12.8 5 8.7 2 5.8l4.2-.6L8 1.5Z" />
        </svg>
        <div className="h-1.5 w-14 rounded-full bg-white/55" />
      </div>
    </div>
  );
}

export default function ProjectPreview({ project, priority = false }: ProjectPreviewProps) {
  if (project.imageSrc) {
    return (
      <div className="relative h-full w-full overflow-hidden bg-[#0b151e]">
        <Image
          src={project.imageSrc}
          alt={project.imageAlt ?? project.title}
          fill
          priority={priority}
          sizes="(max-width: 640px) 78vw, (max-width: 1280px) 340px, 380px"
          className="object-cover object-center transition-transform duration-500 ease-out will-change-transform group-hover/card:scale-[1.03]"
        />
      </div>
    );
  }

  switch (project.kind) {
    case "store":
      return <StorePreview />;
    case "map":
      return <MapPreview />;
    case "booking":
      return <BookingPreview />;
    default:
      return <StorePreview />;
  }
}
