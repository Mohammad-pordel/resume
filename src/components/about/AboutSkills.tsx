import { AI_LEARNING_DATA, LANGUAGES_DATA, SKILL_CATEGORIES } from "@/data/about";
import { RevealGroup } from "./AboutMotion";

function LevelDots({ rank, accent }: { rank: 2 | 3; accent: string }) {
  return (
    <span className="inline-flex items-center gap-1" aria-hidden="true">
      {[1, 2, 3].map((step) => (
        <span
          key={step}
          className="h-1 w-2.5 rounded-full sm:h-1.5 sm:w-3.5"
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
      className="relative scroll-mt-20 border-t border-white/[0.06] bg-[#0a1016] py-12 sm:py-16 md:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-5 md:px-10">
        <RevealGroup>
          {/* Section Header */}
          <div className="flex flex-col gap-3.5 sm:gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <span
                data-about-reveal
                className="inline-flex items-center gap-2 text-[11px] font-medium text-[#8fcad6] sm:text-xs"
              >
                <span className="h-1 w-1 rounded-full bg-[#34dbe6]" aria-hidden="true" />
                مهارت‌های فنی
              </span>
              <h2
                id="about-skills-heading"
                data-about-reveal
                className="mt-2 text-[1.35rem] font-bold leading-[1.24] tracking-[-0.02em] text-[#eef4f7] sm:mt-3 sm:text-[clamp(1.65rem,3.4vw,2.35rem)]"
              >
                تخصص‌های من
              </h2>
            </div>

            <div
              data-about-reveal
              className="flex flex-wrap items-center gap-2 text-[10.5px] text-[#9eb3be] sm:gap-2.5 sm:text-[11.5px]"
            >
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-white/[0.025] px-2.5 py-0.5 sm:gap-2 sm:px-3 sm:py-1">
                <LevelDots rank={3} accent="#34dbe6" />
                <span>پیشرفته</span>
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-white/[0.025] px-2.5 py-0.5 sm:gap-2 sm:px-3 sm:py-1">
                <LevelDots rank={2} accent="#8fcad6" />
                <span>متوسط</span>
              </span>
            </div>
          </div>

          {/* Categorized Bento Panels */}
          <div className="mt-7 grid grid-cols-1 gap-3.5 sm:mt-10 sm:gap-4 lg:grid-cols-12">
            {/* Frontend — Core strength panel */}
            <article
              data-about-reveal
              className="relative overflow-hidden rounded-2xl border border-[#34dbe6]/25 bg-[linear-gradient(155deg,rgba(52,219,230,0.06)_0%,rgba(12,20,29,0.65)_48%,rgba(10,16,22,0.8)_100%)] p-4 sm:p-6 md:p-7 lg:col-span-7"
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h3 className="text-[1rem] font-semibold text-[#eef4f7] sm:text-[1.12rem]">
                    {frontend.title}
                  </h3>
                  <p className="mt-0.5 text-[11px] text-[#8ea3af] sm:mt-1 sm:text-xs">
                    {frontend.subtitle}
                  </p>
                </div>
                <span dir="ltr" className="font-mono text-[10px] text-[#8fcad6]/80 sm:text-[11px]">
                  {frontend.englishTitle}
                </span>
              </div>

              <ul className="mt-4 grid grid-cols-1 gap-2 sm:mt-6 sm:grid-cols-2 sm:gap-2.5">
                {frontend.skills.map((skill) => (
                  <li
                    key={skill.name}
                    className="flex items-center justify-between gap-3 rounded-lg border border-white/[0.08] bg-[#0a1016]/60 px-3 py-2.5 sm:rounded-xl sm:px-4 sm:py-3.5"
                  >
                    <span dir="ltr" className="font-mono text-[0.82rem] font-medium text-[#eef4f7] sm:text-[0.9rem]">
                      {skill.name}
                    </span>
                    <div className="flex items-center gap-2 sm:gap-2.5">
                      <span className="text-[10.5px] text-[#9eb3be] sm:text-[11px]">{skill.level}</span>
                      <LevelDots rank={skill.rank} accent={frontend.accent} />
                    </div>
                  </li>
                ))}
              </ul>
            </article>

            {/* Backend & Databases panel */}
            <article
              data-about-reveal
              className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-white/[0.02] p-4 sm:p-6 md:p-7 lg:col-span-5"
            >
              <div>
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h3 className="text-[1rem] font-semibold text-[#eef4f7] sm:text-[1.12rem]">
                      {backendDb.title}
                    </h3>
                    <p className="mt-0.5 text-[11px] text-[#8ea3af] sm:mt-1 sm:text-xs">
                      {backendDb.subtitle}
                    </p>
                  </div>
                  <span dir="ltr" className="font-mono text-[10px] text-white/40 sm:text-[11px]">
                    {backendDb.englishTitle}
                  </span>
                </div>

                <ul className="mt-4 space-y-2 sm:mt-6 sm:space-y-2.5">
                  {backendDb.skills.map((skill) => (
                    <li
                      key={skill.name}
                      className="flex items-center justify-between gap-3 rounded-lg border border-white/[0.07] bg-[#0a1016]/50 px-3 py-2.5 sm:rounded-xl sm:px-4 sm:py-3"
                    >
                      <span dir="ltr" className="font-mono text-[0.82rem] font-medium text-[#eef4f7] sm:text-[0.9rem]">
                        {skill.name}
                      </span>
                      <div className="flex items-center gap-2 sm:gap-2.5">
                        <span className="text-[10.5px] text-[#9eb3be] sm:text-[11px]">{skill.level}</span>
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
              className="flex flex-col justify-between gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-4 sm:flex-row sm:items-center sm:gap-4 sm:p-6 lg:col-span-6"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                  <h3 className="text-[0.98rem] font-semibold text-[#eef4f7] sm:text-[1.06rem]">
                    {tools.title}
                  </h3>
                  <span dir="ltr" className="font-mono text-[10px] text-white/40 sm:text-[11px]">
                    {tools.englishTitle}
                  </span>
                </div>
                <p className="mt-0.5 text-[11px] text-[#8ea3af] sm:mt-1 sm:text-xs">{tools.subtitle}</p>
              </div>

              <ul className="flex flex-wrap gap-2 sm:gap-2.5">
                {tools.skills.map((skill) => (
                  <li
                    key={skill.name}
                    className="inline-flex items-center gap-2.5 rounded-lg border border-white/[0.08] bg-[#0a1016]/60 px-3 py-2 sm:gap-3 sm:rounded-xl sm:px-4 sm:py-2.5"
                  >
                    <span dir="ltr" className="font-mono text-[0.82rem] font-medium text-[#eef4f7] sm:text-[0.9rem]">
                      {skill.name}
                    </span>
                    <span className="text-[10.5px] text-[#9eb3be] sm:text-[11px]">{skill.level}</span>
                    <LevelDots rank={skill.rank} accent={tools.accent} />
                  </li>
                ))}
              </ul>
            </article>

            {/* Languages */}
            <article
              data-about-reveal
              className="flex flex-col justify-between gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-4 sm:flex-row sm:items-center sm:gap-4 sm:p-6 lg:col-span-6"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                  <h3 className="text-[0.98rem] font-semibold text-[#eef4f7] sm:text-[1.06rem]">
                    زبان‌ها
                  </h3>
                  <span dir="ltr" className="font-mono text-[10px] text-white/40 sm:text-[11px]">
                    Languages
                  </span>
                </div>
                <p className="mt-0.5 text-[11px] text-[#8ea3af] sm:mt-1 sm:text-xs">مهارت ارتباطی و مطالعه منابع فنی</p>
              </div>

              <ul className="flex flex-wrap gap-2 sm:gap-2.5">
                {LANGUAGES_DATA.map((lang) => (
                  <li
                    key={lang.id}
                    className="inline-flex items-center gap-2.5 rounded-lg border border-white/[0.08] bg-[#0a1016]/60 px-3 py-2 sm:gap-3 sm:rounded-xl sm:px-4 sm:py-2.5"
                  >
                    <span className="text-[0.82rem] font-medium text-[#eef4f7] sm:text-[0.9rem]">
                      {lang.name}
                    </span>
                    <span className="text-[10.5px] text-[#9eb3be] sm:text-[11px]">{lang.level}</span>
                    <LevelDots rank={lang.rank} accent="#8fcad6" />
                  </li>
                ))}
              </ul>
            </article>

            {/* AI & Applied AI — Distinct Learning Panel (NO percentages or progress bars) */}
            <article
              data-about-reveal
              className="rounded-2xl border border-dashed border-amber-300/30 bg-[linear-gradient(140deg,rgba(252,211,77,0.04)_0%,rgba(10,16,22,0.55)_55%,rgba(52,219,230,0.035)_100%)] p-4 sm:p-6 md:p-8 lg:col-span-12"
            >
              <div className="flex flex-col gap-2.5 sm:gap-3 md:flex-row md:items-start md:justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                    <h3 className="text-[1rem] font-semibold text-[#eef4f7] sm:text-[1.12rem]">
                      {AI_LEARNING_DATA.title}
                    </h3>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/30 bg-amber-300/[0.08] px-2.5 py-0.5 text-[10.5px] font-medium text-amber-200/95 sm:px-3 sm:text-[11.5px]">
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-amber-300/90"
                      />
                      {AI_LEARNING_DATA.statusLabel}
                    </span>
                  </div>
                  <p className="mt-1.5 max-w-[64ch] text-[0.82rem] leading-[1.75] text-[#9eb3be] sm:mt-2 sm:text-[0.9rem] sm:leading-[1.8]">
                    {AI_LEARNING_DATA.description}
                  </p>
                </div>
                <span dir="ltr" className="shrink-0 font-mono text-[10.5px] text-amber-200/60 sm:text-xs">
                  {AI_LEARNING_DATA.englishTitle}
                </span>
              </div>

              <ul className="mt-4 grid grid-cols-1 gap-2 sm:mt-6 sm:grid-cols-2 sm:gap-2.5 lg:grid-cols-3">
                {AI_LEARNING_DATA.topics.map((topic) => (
                  <li
                    key={topic.id}
                    className="flex flex-col justify-between gap-0.5 rounded-lg border border-white/[0.07] bg-[#0a1016]/55 px-3 py-2.5 sm:gap-1 sm:rounded-xl sm:px-4 sm:py-3.5"
                  >
                    <div className="flex items-start gap-2 sm:gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full border border-amber-300/75 sm:mt-2"
                      />
                      <span className="text-[0.8rem] font-medium leading-5 text-[#dce7ed] sm:text-[0.875rem] sm:leading-6">
                        {topic.title}
                      </span>
                    </div>
                    <span
                      dir="ltr"
                      className="pr-3.5 text-right font-mono text-[10px] text-white/40 sm:pr-4 sm:text-[10.5px]"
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
