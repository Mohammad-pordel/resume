import { AI_LEARNING_DATA, LANGUAGES_DATA, SKILL_CATEGORIES } from "@/data/about";
import { RevealGroup } from "./AboutMotion";

function LevelDots({ rank, accent }: { rank: 2 | 3; accent: string }) {
  return (
    <span className="inline-flex items-center gap-1" aria-hidden="true">
      {[1, 2, 3].map((step) => (
        <span
          key={step}
          className="h-1.5 w-3.5 rounded-full"
          style={{
            backgroundColor: step <= rank ? accent : "rgba(255,255,255,0.12)",
          }}
        />
      ))}
    </span>
  );
}

export default function AboutSkills() {
  const [frontend, backendDb, tools] = SKILL_CATEGORIES;

  return (
    <section
      id="skills"
      aria-labelledby="about-skills-heading"
      className="relative scroll-mt-20 border-t border-white/[0.06] bg-[#0a1016] py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 md:px-10">
        <RevealGroup>
          {/* Section Header */}
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <span
                data-about-reveal
                className="inline-flex items-center gap-2 text-xs font-medium text-[#8fcad6]"
              >
                <span className="h-1 w-1 rounded-full bg-[#34dbe6]" aria-hidden="true" />
                مهارت‌های فنی
              </span>
              <h2
                id="about-skills-heading"
                data-about-reveal
                className="mt-3 text-[clamp(1.65rem,3.4vw,2.35rem)] font-bold leading-[1.24] tracking-[-0.02em] text-[#eef4f7]"
              >
                تخصص‌های من
              </h2>
            </div>

            <div
              data-about-reveal
              className="flex flex-wrap items-center gap-2.5 text-[11.5px] text-[#9eb3be]"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.025] px-3 py-1">
                <LevelDots rank={3} accent="#34dbe6" />
                <span>پیشرفته</span>
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.025] px-3 py-1">
                <LevelDots rank={2} accent="#8fcad6" />
                <span>متوسط</span>
              </span>
            </div>
          </div>

          {/* Categorized Bento Panels */}
          <div className="mt-10 grid grid-cols-1 gap-4 lg:grid-cols-12">
            {/* Frontend — Core strength panel */}
            <article
              data-about-reveal
              className="relative overflow-hidden rounded-2xl border border-[#34dbe6]/25 bg-[linear-gradient(155deg,rgba(52,219,230,0.06)_0%,rgba(12,20,29,0.65)_48%,rgba(10,16,22,0.8)_100%)] p-6 sm:p-7 lg:col-span-7"
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h3 className="text-[1.12rem] font-semibold text-[#eef4f7]">
                    {frontend.title}
                  </h3>
                  <p className="mt-1 text-xs text-[#8ea3af]">{frontend.subtitle}</p>
                </div>
                <span dir="ltr" className="font-mono text-[11px] text-[#8fcad6]/80">
                  {frontend.englishTitle}
                </span>
              </div>

              <ul className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {frontend.skills.map((skill) => (
                  <li
                    key={skill.name}
                    className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-[#0a1016]/60 px-4 py-3.5"
                  >
                    <span dir="ltr" className="font-mono text-[0.9rem] font-medium text-[#eef4f7]">
                      {skill.name}
                    </span>
                    <div className="flex items-center gap-2.5">
                      <span className="text-[11px] text-[#9eb3be]">{skill.level}</span>
                      <LevelDots rank={skill.rank} accent={frontend.accent} />
                    </div>
                  </li>
                ))}
              </ul>
            </article>

            {/* Backend & Databases panel */}
            <article
              data-about-reveal
              className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6 sm:p-7 lg:col-span-5"
            >
              <div>
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h3 className="text-[1.12rem] font-semibold text-[#eef4f7]">
                      {backendDb.title}
                    </h3>
                    <p className="mt-1 text-xs text-[#8ea3af]">{backendDb.subtitle}</p>
                  </div>
                  <span dir="ltr" className="font-mono text-[11px] text-white/40">
                    {backendDb.englishTitle}
                  </span>
                </div>

                <ul className="mt-6 space-y-2.5">
                  {backendDb.skills.map((skill) => (
                    <li
                      key={skill.name}
                      className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.07] bg-[#0a1016]/50 px-4 py-3"
                    >
                      <span dir="ltr" className="font-mono text-[0.9rem] font-medium text-[#eef4f7]">
                        {skill.name}
                      </span>
                      <div className="flex items-center gap-2.5">
                        <span className="text-[11px] text-[#9eb3be]">{skill.level}</span>
                        <LevelDots rank={skill.rank} accent={backendDb.accent} />
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </article>

            {/* Development Tools */}
            <article
              data-about-reveal
              className="flex flex-col justify-between gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6 sm:flex-row sm:items-center lg:col-span-6"
            >
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="text-[1.06rem] font-semibold text-[#eef4f7]">
                    {tools.title}
                  </h3>
                  <span dir="ltr" className="font-mono text-[11px] text-white/40">
                    {tools.englishTitle}
                  </span>
                </div>
                <p className="mt-1 text-xs text-[#8ea3af]">{tools.subtitle}</p>
              </div>

              <ul className="flex flex-wrap gap-2.5">
                {tools.skills.map((skill) => (
                  <li
                    key={skill.name}
                    className="inline-flex items-center gap-3 rounded-xl border border-white/[0.08] bg-[#0a1016]/60 px-4 py-2.5"
                  >
                    <span dir="ltr" className="font-mono text-[0.9rem] font-medium text-[#eef4f7]">
                      {skill.name}
                    </span>
                    <span className="text-[11px] text-[#9eb3be]">{skill.level}</span>
                    <LevelDots rank={skill.rank} accent={tools.accent} />
                  </li>
                ))}
              </ul>
            </article>

            {/* Languages */}
            <article
              data-about-reveal
              className="flex flex-col justify-between gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6 sm:flex-row sm:items-center lg:col-span-6"
            >
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="text-[1.06rem] font-semibold text-[#eef4f7]">
                    زبان‌ها
                  </h3>
                  <span dir="ltr" className="font-mono text-[11px] text-white/40">
                    Languages
                  </span>
                </div>
                <p className="mt-1 text-xs text-[#8ea3af]">مهارت ارتباطی و مطالعه منابع فنی</p>
              </div>

              <ul className="flex flex-wrap gap-2.5">
                {LANGUAGES_DATA.map((lang) => (
                  <li
                    key={lang.id}
                    className="inline-flex items-center gap-3 rounded-xl border border-white/[0.08] bg-[#0a1016]/60 px-4 py-2.5"
                  >
                    <span className="text-[0.9rem] font-medium text-[#eef4f7]">
                      {lang.name}
                    </span>
                    <span className="text-[11px] text-[#9eb3be]">{lang.level}</span>
                    <LevelDots rank={lang.rank} accent="#8fcad6" />
                  </li>
                ))}
              </ul>
            </article>

            {/* AI & Applied AI — Distinct Learning Panel (NO percentages or progress bars) */}
            <article
              data-about-reveal
              className="rounded-2xl border border-dashed border-amber-300/30 bg-[linear-gradient(140deg,rgba(252,211,77,0.04)_0%,rgba(10,16,22,0.55)_55%,rgba(52,219,230,0.035)_100%)] p-6 sm:p-8 lg:col-span-12"
            >
              <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="text-[1.12rem] font-semibold text-[#eef4f7]">
                      {AI_LEARNING_DATA.title}
                    </h3>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/30 bg-amber-300/[0.08] px-3 py-0.5 text-[11.5px] font-medium text-amber-200/95">
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-amber-300/90"
                      />
                      {AI_LEARNING_DATA.statusLabel}
                    </span>
                  </div>
                  <p className="mt-2 max-w-[64ch] text-[0.9rem] leading-[1.8] text-[#9eb3be]">
                    {AI_LEARNING_DATA.description}
                  </p>
                </div>
                <span dir="ltr" className="shrink-0 font-mono text-xs text-amber-200/60">
                  {AI_LEARNING_DATA.englishTitle}
                </span>
              </div>

              <ul className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                {AI_LEARNING_DATA.topics.map((topic) => (
                  <li
                    key={topic.id}
                    className="flex flex-col justify-between gap-1 rounded-xl border border-white/[0.07] bg-[#0a1016]/55 px-4 py-3.5"
                  >
                    <div className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full border border-amber-300/75"
                      />
                      <span className="text-[0.875rem] font-medium leading-6 text-[#dce7ed]">
                        {topic.title}
                      </span>
                    </div>
                    <span
                      dir="ltr"
                      className="pr-4 text-right font-mono text-[10.5px] text-white/40"
                    >
                      {topic.englishLabel}
                    </span>
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </RevealGroup>
      </div>
    </section>
  );
}
