import type { ReactNode } from "react";

/* Sections that continue the hero: same dark base (#0a1016), same ice-white + teal accents,
   same mono labels. Server component: no client JS, hover effects are pure CSS. */

type Project = {
  title: string;
  desc: string;
  tags: string[];
  kind: "store" | "map" | "booking";
  href?: string; // add a real link per project when you have it
};

const projects: Project[] = [
  {
    title: "فروشگاه آنلاین",
    desc: "تجربه خرید سریع با سبد خرید، پنل مدیریت و پرداخت.",
    tags: ["React", "Supabase", "Tailwind"],
    kind: "store",
  },
  {
    title: "نقشه تعاملی",
    desc: "نمایش داده‌های حجیم روی نقشه با بارگذاری تدریجی و روان.",
    tags: ["Next.js", "Map", "TypeScript"],
    kind: "map",
  },
  {
    title: "پلتفرم رزرو",
    desc: "رزرو آنلاین با پروفایل، نظرات و امکانات هوش مصنوعی.",
    tags: ["Next.js", "Supabase", "AI"],
    kind: "booking",
  },
];

const steps = [
  { id: "01", label: "VISION", title: "ایده و هدف", text: "مسئله را دقیق تعریف می‌کنیم و مسیر رسیدن به یک محصول قابل‌استفاده را روشن می‌کنیم." },
  { id: "02", label: "ENGINEERING", title: "ساختار و منطق", text: "رابط کاربری، داده و منطق سرور را به‌صورت یک معماری منسجم و قابل‌توسعه می‌سازیم." },
  { id: "03", label: "PRODUCT", title: "محصول واقعی", text: "نسخه سریع، تمیز و آماده انتشار را تحویل می‌دهیم و بعد از آن هم کنارش می‌مانیم." },
];

const stack = ["React", "Next.js", "TypeScript", "Supabase", "Tailwind CSS", "Node.js", "AI"];

function Label({ children }: { children: ReactNode }) {
  return (
    <span dir="ltr" className="font-mono text-[10px] tracking-[0.24em] text-[#a9d9e7] md:text-xs">
      {children}
    </span>
  );
}

function Thumb({ kind }: { kind: Project["kind"] }) {
  const base = "relative h-40 overflow-hidden rounded-xl border border-white/10 md:h-44";
  if (kind === "store") {
    return (
      <div className={`${base} bg-gradient-to-br from-[#34dbe6]/80 to-[#12405a]`}>
        <div className="absolute inset-x-5 top-6 grid grid-cols-3 gap-3">
          {[0, 1, 2].map((i) => (
            <div key={i} className="rounded-lg bg-white/20 p-2">
              <div className="h-12 rounded bg-white/25" />
              <div className="mt-2 h-1.5 w-2/3 rounded-full bg-white/50" />
            </div>
          ))}
        </div>
      </div>
    );
  }
  if (kind === "map") {
    return (
      <div className={`${base} bg-gradient-to-br from-[#8fd8ff]/80 to-[#1d3f7a]`}>
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.14)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.14)_1px,transparent_1px)] bg-[size:28px_28px]" />
        <svg viewBox="0 0 200 100" className="absolute inset-0 h-full w-full" fill="none" aria-hidden="true">
          <path d="M14 78 C 60 20, 100 96, 168 34" stroke="white" strokeOpacity="0.8" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="168" cy="34" r="6" fill="white" />
          <circle cx="168" cy="34" r="12" stroke="white" strokeOpacity="0.35" />
        </svg>
      </div>
    );
  }
  return (
    <div className={`${base} bg-gradient-to-br from-[#a8e4f4]/80 to-[#16556a]`}>
      <div className="absolute inset-x-6 top-7 grid grid-cols-7 gap-2.5">
        {Array.from({ length: 14 }).map((_, i) => (
          <span key={i} className={`mx-auto block rounded-full ${i === 3 ? "h-4 w-4 bg-white" : "h-3 w-3 bg-white/30"}`} />
        ))}
      </div>
      <div className="absolute inset-x-6 bottom-6 h-9 rounded-lg bg-white/20" />
    </div>
  );
}

function ProjectCard({ p, index }: { p: Project; index: number }) {
  const inner = (
    <>
      <Thumb kind={p.kind} />
      <div className="mt-5 flex items-start justify-between gap-4">
        <div>
          <h3 className="text-lg font-semibold text-[#eef8fb]">{p.title}</h3>
          <p className="mt-2 text-sm leading-7 text-[#91aab5]">{p.desc}</p>
        </div>
        <span
          aria-hidden="true"
          className="mt-1 grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/20 text-sm text-[#eef8fb] transition group-hover:border-[#34dbe6] group-hover:bg-[#34dbe6] group-hover:text-[#0b151b]"
        >
          ↗
        </span>
      </div>
      <div dir="ltr" className="mt-5 flex flex-wrap gap-2 font-mono text-[11px] text-[#a9d9e7]">
        {p.tags.map((t) => (
          <span key={t} className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-1">
            {t}
          </span>
        ))}
      </div>
      <span dir="ltr" className="absolute left-5 top-5 font-mono text-[10px] tracking-[0.2em] text-white/70">
        0{index + 1}
      </span>
    </>
  );
  const cls =
    "group relative block rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition duration-300 hover:-translate-y-1 hover:border-[#34dbe6]/45 hover:bg-white/[0.05]";
  return p.href ? (
    <a href={p.href} className={cls}>
      {inner}
    </a>
  ) : (
    <article className={cls}>{inner}</article>
  );
}

export default function PageSections() {
  return (
    <div dir="rtl" className="relative bg-[#0a1016] text-white">
      {/* the same faint blueprint grid as the hero, fading in and out so there is no seam */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(169,217,231,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(169,217,231,0.04)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:linear-gradient(to_bottom,transparent,black_6%,black_94%,transparent)]" />

      {/* SELECTED WORK */}
      <section id="work" className="relative scroll-mt-16 px-6 py-24 md:px-16 md:py-32">
        <div className="mx-auto max-w-7xl">
          <Label>SELECTED WORK / 04</Label>
          <div className="mt-5 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <h2 className="text-[clamp(2rem,6vw,3.25rem)] font-semibold leading-[1.15] tracking-[-0.03em] text-[#eef8fb]">
              پروژه‌های منتخب
            </h2>
            <p className="max-w-md text-sm leading-7 text-[#91aab5] md:text-base md:leading-8">
              مجموعه‌ای از محصولاتی که از ایده تا نسخه قابل‌استفاده ساخته‌ام.
            </p>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {projects.map((p, i) => (
              <ProjectCard key={p.title} p={p} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section id="process" className="relative scroll-mt-16 border-t border-white/10 px-6 py-24 md:px-16 md:py-32">
        <div className="mx-auto max-w-7xl">
          <Label>HOW I WORK / 05</Label>
          <h2 className="mt-5 text-[clamp(2rem,6vw,3.25rem)] font-semibold leading-[1.15] tracking-[-0.03em] text-[#eef8fb]">
            از ایده تا محصول، در سه مرحله
          </h2>

          <div className="relative mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
            {/* connecting line (desktop) */}
            <div aria-hidden="true" className="absolute inset-x-[8%] top-[22px] hidden h-px bg-gradient-to-l from-transparent via-[#34dbe6]/40 to-transparent md:block" />
            {steps.map((s) => (
              <div key={s.id} className="relative">
                <div className="relative z-10 grid h-11 w-11 place-items-center rounded-full border border-[#34dbe6]/50 bg-[#0a1016] font-mono text-xs text-[#a9d9e7] shadow-[0_0_24px_rgba(52,219,230,0.25)]">
                  {s.id}
                </div>
                <span dir="ltr" className="mt-5 block font-mono text-[10px] tracking-[0.24em] text-white/50">
                  {s.label}
                </span>
                <h3 className="mt-2 text-xl font-semibold text-[#eef8fb]">{s.title}</h3>
                <p className="mt-3 max-w-sm text-sm leading-7 text-[#91aab5]">{s.text}</p>
              </div>
            ))}
          </div>

          <div dir="ltr" className="mt-16 flex flex-wrap gap-2.5 border-t border-white/10 pt-8 font-mono text-xs text-[#a9d9e7]">
            {stack.map((t) => (
              <span key={t} className="rounded-full border border-white/12 bg-white/[0.04] px-4 py-1.5">
                {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* CLOSING CTA */}
      <section id="contact" className="relative scroll-mt-16 overflow-hidden border-t border-white/10 px-6 py-28 text-center md:px-16 md:py-40">
        <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 h-[28rem] w-[28rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(52,219,230,0.14),transparent_65%)] md:h-[40rem] md:w-[40rem]" />
        <div className="relative mx-auto max-w-2xl">
          <span aria-hidden="true" className="mx-auto block h-2 w-2 rounded-full bg-[#eef8fb] shadow-[0_0_18px_6px_rgba(169,217,231,0.55)]" />
          <Label>
            <span className="mt-6 block">LET&apos;S BUILD / 06</span>
          </Label>
          <h2 className="mt-5 text-[clamp(2rem,6vw,3.5rem)] font-semibold leading-[1.15] tracking-[-0.03em] text-[#eef8fb]">
            بیا ایده‌ات را به محصول واقعی تبدیل کنیم
          </h2>
          <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-[#91aab5] md:text-base md:leading-8">
            اگر پروژه‌ای در ذهن داری، همین حالا شروع کنیم؛ از یک جرقه تا نسخه‌ای که کاربران واقعی از آن استفاده می‌کنند.
          </p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <a
              href="/order-project"
              className="inline-flex h-12 items-center justify-center bg-[#c5e7ef] px-7 text-sm font-semibold text-[#0b151b] transition-colors hover:bg-white"
            >
              شروع همکاری
            </a>
            <a
              href="/resume"
              className="inline-flex h-12 items-center justify-center gap-3 border border-white/25 px-7 text-sm font-medium text-white transition-colors hover:border-white/60 hover:bg-white/[0.06]"
            >
              مشاهده رزومه <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </section>

      <footer className="relative border-t border-white/10 px-6 py-8 md:px-16">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 text-xs text-[#91aab5] md:flex-row">
          <span>© محمد پردل</span>
          <span dir="ltr" className="font-mono tracking-[0.2em] text-white/40">
            REACT · NEXT.JS · SUPABASE
          </span>
        </div>
      </footer>
    </div>
  );
}
