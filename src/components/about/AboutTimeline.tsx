import { EDUCATION_DATA, WORK_EXPERIENCE } from "@/data/about";
import { RevealGroup } from "./AboutMotion";

export default function AboutTimeline() {
  return (
    <section
      id="experience"
      aria-label="سوابق کاری و تحصیلی"
      className="relative scroll-mt-20 border-t border-white/[0.06] bg-[#080d12] py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 md:px-10">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Work Experience Timeline */}
          <div className="lg:col-span-7">
            <RevealGroup>
              <span
                data-about-reveal
                className="inline-flex items-center gap-2 text-xs font-medium text-[#8fcad6]"
              >
                <span className="h-1 w-1 rounded-full bg-[#34dbe6]" aria-hidden="true" />
                مسیر شغلی
              </span>
              <h2
                data-about-reveal
                className="mt-3 text-[clamp(1.6rem,3vw,2.2rem)] font-bold leading-[1.24] tracking-[-0.02em] text-[#eef4f7]"
              >
                سوابق کاری
              </h2>

              <ol
                data-about-reveal
                className="relative mt-9 space-y-6 border-r border-white/[0.12] pr-7"
              >
                {WORK_EXPERIENCE.map((item) => (
                  <li key={item.id} className="relative">
                    {/* Timeline node */}
                    <span
                      aria-hidden="true"
                      className="absolute -right-[33px] top-6 flex h-3 w-3 items-center justify-center rounded-full border border-[#34dbe6]/70 bg-[#080d12]"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-[#34dbe6]" />
                    </span>

                    <article className="rounded-2xl border border-white/[0.09] bg-[#0c141d]/75 p-6 backdrop-blur-sm sm:p-7">
                      <div className="flex flex-wrap items-center justify-between gap-2.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="inline-flex items-center rounded-full border border-[#34dbe6]/25 bg-[#34dbe6]/[0.08] px-3 py-0.5 text-xs font-medium text-[#8fcad6]">
                            {item.period}
                          </span>
                          <span className="inline-flex items-center rounded-full border border-white/[0.09] bg-white/[0.03] px-2.5 py-0.5 text-[11.5px] text-[#c5d7e0]">
                            مدت همکاری: {item.duration}
                          </span>
                        </div>
                        <span dir="ltr" className="font-mono text-[11.5px] text-white/45">
                          {item.roleEnglish}
                        </span>
                      </div>

                      <h3 className="mt-4 text-[1.18rem] font-semibold text-[#eef4f7]">
                        {item.role}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-[#c5d7e0]">
                        شرکت {item.company}
                      </p>

                      <p className="mt-4 text-[0.94rem] leading-[1.9] text-[#9eb3be]">
                        {item.summary}
                      </p>

                      <div
                        dir="ltr"
                        className="mt-6 flex flex-wrap justify-end gap-1.5 border-t border-white/[0.06] pt-5 font-mono text-[11px] text-[#c5d7e0]"
                      >
                        {item.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border border-white/[0.09] bg-white/[0.03] px-3 py-1"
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
                className="inline-flex items-center gap-2 text-xs font-medium text-[#8fcad6]"
              >
                <span className="h-1 w-1 rounded-full bg-[#34dbe6]" aria-hidden="true" />
                دانشگاه
              </span>
              <h2
                data-about-reveal
                className="mt-3 text-[clamp(1.6rem,3vw,2.2rem)] font-bold leading-[1.24] tracking-[-0.02em] text-[#eef4f7]"
              >
                تحصیلات
              </h2>

              <div data-about-reveal className="mt-9 space-y-4">
                {EDUCATION_DATA.map((edu) => (
                  <article
                    key={edu.id}
                    className="flex items-start gap-4 rounded-2xl border border-white/[0.09] bg-[#0c141d]/75 p-6 backdrop-blur-sm"
                  >
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-[#34dbe6]/25 bg-[#34dbe6]/[0.08] text-[#8fcad6]">
                      <svg
                        viewBox="0 0 24 24"
                        className="h-5 w-5"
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
                      <h3 className="text-[1.08rem] font-semibold text-[#eef4f7]">
                        {edu.degreeAndMajor}
                      </h3>
                      <p className="mt-1.5 text-sm text-[#c5d7e0]">
                        {edu.university}
                      </p>
                      <div className="mt-3.5 flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center rounded-full border border-white/[0.09] bg-white/[0.03] px-2.5 py-0.5 text-[11.5px] text-[#c5d7e0]">
                          {edu.entryYear}
                        </span>
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#34dbe6]/25 bg-[#34dbe6]/[0.08] px-2.5 py-0.5 text-[11.5px] font-medium text-[#8fcad6]">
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
