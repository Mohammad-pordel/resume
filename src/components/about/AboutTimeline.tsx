import { EDUCATION_DATA, WORK_EXPERIENCE } from "@/data/about";
import { RevealGroup } from "./AboutMotion";

export default function AboutTimeline() {
  return (
    <section
      id="experience"
      aria-label="سوابق کاری و تحصیلی"
      className="relative scroll-mt-20 border-t border-white/[0.06] bg-[#080d12] py-12 sm:py-16 md:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-5 md:px-10">
        <div className="grid grid-cols-1 gap-10 sm:gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Work Experience Timeline */}
          <div className="lg:col-span-7">
            <RevealGroup>
              <span
                data-about-reveal
                className="inline-flex items-center gap-2 text-[11px] font-medium text-[#8fcad6] sm:text-xs"
              >
                <span className="h-1 w-1 rounded-full bg-[#34dbe6]" aria-hidden="true" />
                مسیر شغلی
              </span>
              <h2
                data-about-reveal
                className="mt-2 text-[1.35rem] font-bold leading-[1.24] tracking-[-0.02em] text-[#eef4f7] sm:mt-3 sm:text-[clamp(1.6rem,3vw,2.2rem)]"
              >
                سوابق کاری
              </h2>

              <ol
                data-about-reveal
                className="relative mt-6 space-y-4 border-r border-white/[0.12] pr-5 sm:mt-9 sm:space-y-6 sm:pr-7"
              >
                {WORK_EXPERIENCE.map((item) => (
                  <li key={item.id} className="relative">
                    {/* Timeline node */}
                    <span
                      aria-hidden="true"
                      className="absolute -right-[26px] top-5 flex h-3 w-3 items-center justify-center rounded-full border border-[#34dbe6]/70 bg-[#080d12] sm:-right-[33px] sm:top-6"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-[#34dbe6]" />
                    </span>

                    <article className="rounded-2xl border border-white/[0.09] bg-[#0c141d]/75 p-4 backdrop-blur-sm sm:p-6 md:p-7">
                      <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-2.5">
                        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                          <span className="inline-flex items-center rounded-full border border-[#34dbe6]/25 bg-[#34dbe6]/[0.08] px-2.5 py-0.5 text-[11px] font-medium text-[#8fcad6] sm:px-3 sm:text-xs">
                            {item.period}
                          </span>
                          <span className="inline-flex items-center rounded-full border border-white/[0.09] bg-white/[0.03] px-2.5 py-0.5 text-[10.5px] text-[#c5d7e0] sm:text-[11.5px]">
                            مدت همکاری: {item.duration}
                          </span>
                        </div>
                        <span dir="ltr" className="font-mono text-[10.5px] text-white/45 sm:text-[11.5px]">
                          {item.roleEnglish}
                        </span>
                      </div>

                      <h3 className="mt-3 text-[1.02rem] font-semibold text-[#eef4f7] sm:mt-4 sm:text-[1.18rem]">
                        {item.role}
                      </h3>
                      <p className="mt-0.5 text-[0.84rem] font-medium text-[#c5d7e0] sm:mt-1 sm:text-sm">
                        شرکت {item.company}
                      </p>

                      <p className="mt-3 text-[0.84rem] leading-[1.82] text-[#9eb3be] sm:mt-4 sm:text-[0.94rem] sm:leading-[1.9]">
                        {item.summary}
                      </p>

                      <div
                        dir="ltr"
                        className="mt-4 flex flex-wrap justify-end gap-1.5 border-t border-white/[0.06] pt-4 font-mono text-[10.5px] text-[#c5d7e0] sm:mt-6 sm:pt-5 sm:text-[11px]"
                      >
                        {item.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border border-white/[0.09] bg-white/[0.03] px-2.5 py-0.5 sm:px-3 sm:py-1"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </article>
                  </li>
                ))}
              </ol>
            </RevealGroup>
          </div>

          {/* Education Dedicated Card */}
          <div id="education" className="scroll-mt-20 lg:col-span-5">
            <RevealGroup>
              <span
                data-about-reveal
                className="inline-flex items-center gap-2 text-[11px] font-medium text-[#8fcad6] sm:text-xs"
              >
                <span className="h-1 w-1 rounded-full bg-[#34dbe6]" aria-hidden="true" />
                دانشگاه
              </span>
              <h2
                data-about-reveal
                className="mt-2 text-[1.35rem] font-bold leading-[1.24] tracking-[-0.02em] text-[#eef4f7] sm:mt-3 sm:text-[clamp(1.6rem,3vw,2.2rem)]"
              >
                تحصیلات
              </h2>

              <div data-about-reveal className="mt-6 space-y-3 sm:mt-9 sm:space-y-4">
                {EDUCATION_DATA.map((edu) => (
                  <article
                    key={edu.id}
                    className="flex items-start gap-3 rounded-2xl border border-white/[0.09] bg-[#0c141d]/75 p-4 backdrop-blur-sm sm:gap-4 sm:p-6"
                  >
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-[#34dbe6]/25 bg-[#34dbe6]/[0.08] text-[#8fcad6] sm:h-12 sm:w-12 sm:rounded-2xl">
                      <svg
                        viewBox="0 0 24 24"
                        className="h-[18px] w-[18px] sm:h-5 sm:w-5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.65"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="m2 10 10-5 10 5-10 5-10-5Z" />
                        <path d="M6 12v4.5c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5V12" />
                        <path d="M22 10v6" />
                      </svg>
                    </span>

                    <div className="min-w-0 flex-1">
                      <h3 className="text-[0.96rem] font-semibold text-[#eef4f7] sm:text-[1.08rem]">
                        {edu.degreeAndMajor}
                      </h3>
                      <p className="mt-1 text-[0.82rem] text-[#c5d7e0] sm:mt-1.5 sm:text-sm">
                        {edu.university}
                      </p>
                      <div className="mt-2.5 flex flex-wrap items-center gap-1.5 sm:mt-3.5 sm:gap-2">
                        <span className="inline-flex items-center rounded-full border border-white/[0.09] bg-white/[0.03] px-2.5 py-0.5 text-[10.5px] text-[#c5d7e0] sm:text-[11.5px]">
                          {edu.entryYear}
                        </span>
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#34dbe6]/25 bg-[#34dbe6]/[0.08] px-2.5 py-0.5 text-[10.5px] font-medium text-[#8fcad6] sm:text-[11.5px]">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#34dbe6]" aria-hidden="true" />
                          {edu.status}
                        </span>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </RevealGroup>
          </div>
        </div>
      </div>
    </section>
  );
}
