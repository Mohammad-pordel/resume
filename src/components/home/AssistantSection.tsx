import Image from "next/image";

export default function AssistantSection() {
  return (
    <section
      id="assistant"
      aria-labelledby="assistant-heading"
      dir="rtl"
      className="relative scroll-mt-16 border-t border-white/[0.06] bg-[#0a1016] px-5 py-12 text-[#eef4f7] sm:py-16 md:px-10 md:py-24"
    >
      <div className="mx-auto max-w-6xl">
        {/* Mobile Layout (< md) */}
        <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0a1016] sm:rounded-3xl md:hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-4 mx-auto h-48 w-48 rounded-full bg-[radial-gradient(circle,rgba(52,219,230,0.22)_0%,rgba(52,219,230,0.06)_48%,transparent_72%)] blur-2xl"
          />

          <div className="relative mx-auto w-full max-w-[225px] pt-3 sm:max-w-[260px]">
            <div className="relative aspect-[4/5] w-full overflow-hidden">
              <Image
                src="/images/Gemini_Generated_Image_d1947ebb3cd5810c.webp"
                alt="دستیار هوشمند محمد"
                fill
                sizes="(max-width: 640px) 225px, 260px"
                className="object-cover object-[50%_72%] mix-blend-lighten"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0a1016] via-[#0a1016]/85 to-transparent"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-8 bg-gradient-to-b from-[#0a1016] to-transparent"
              />
            </div>
          </div>

          <div className="relative z-10 -mt-5 px-5 pb-6 text-center sm:px-6 sm:pb-7">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#8fcad6]">
              <span className="relative flex h-2 w-2 items-center justify-center" aria-hidden="true">
                <span className="animate-idea-pulse absolute h-full w-full rounded-full bg-[#34dbe6]/60" />
                <span className="relative h-1.5 w-1.5 rounded-full bg-[#34dbe6]" />
              </span>
              دستیار هوشمند
            </span>

            <h2 className="mt-2.5 text-[clamp(1.2rem,4.6vw,1.5rem)] font-bold leading-[1.35] tracking-[-0.02em] text-[#eef4f7]">
              من <span className="text-[#8fcad6]">دستیار هوشمند</span> محمد هستم !
            </h2>

            <p className="mx-auto mt-2.5 max-w-[34ch] text-[0.8125rem] leading-[1.85] text-[#a7bac5] sm:text-[0.875rem]">
              درباره تجربه‌ها، پروژه‌ها، بررسی ایده‌تان یا نیاز نرم‌افزاری کسب‌وکارتان هر سؤالی دارید از من بپرسید؛ همین‌جا جواب می‌دهم.
            </p>

            <a
              href="/assistant"
              className="group mt-5 inline-flex h-10 w-full items-center justify-center gap-2 rounded-full bg-[#e6eff3] px-6 text-[12.5px] font-semibold text-[#0a1016] shadow-[0_0_24px_rgba(52,219,230,0.2)] transition-all duration-200 hover:bg-white hover:shadow-[0_0_30px_rgba(52,219,230,0.32)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#34dbe6]/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a1016] sm:h-11 sm:text-[13.5px]"
            >
              <span>ورود به دستیار هوشمند</span>
              <svg
                viewBox="0 0 16 16"
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-1"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12.5 8h-9" />
                <path d="M7.5 4 3.5 8l4 4" />
              </svg>
            </a>
          </div>
        </div>

        {/* Desktop & Tablet Layout (md+) — aligned to the page container */}
        <div className="relative hidden min-h-[380px] items-center overflow-hidden rounded-3xl border border-white/[0.08] bg-[#0e2029] md:flex lg:min-h-[420px]">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            <Image
              src="/images/Gemini_Generated_Image_88469a620d9a8faf.webp"
              alt=""
              fill
              sizes="(min-width: 1200px) 1152px, 100vw"
              className="object-cover object-[18%_48%]"
            />
            <div className="absolute inset-0 bg-gradient-to-l from-[#0a1016]/88 via-[#0a1016]/52 via-50% to-transparent" />
            <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0a1016]/45 to-transparent" />
          </div>

          <div className="relative z-10 w-full px-10 py-14 lg:px-14 lg:py-16">
            <div className="max-w-[460px] lg:max-w-[500px]">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#34dbe6]/25 bg-[#0a1016]/50 px-3 py-1 text-xs font-medium text-[#8fcad6] backdrop-blur-sm">
                <span className="relative flex h-2 w-2 items-center justify-center" aria-hidden="true">
                  <span className="animate-idea-pulse absolute h-full w-full rounded-full bg-[#34dbe6]/60" />
                  <span className="relative h-1.5 w-1.5 rounded-full bg-[#34dbe6]" />
                </span>
                دستیار هوشمند
              </span>

              <h2
                id="assistant-heading"
                className="mt-4 text-[clamp(1.75rem,3vw,2.4rem)] font-bold leading-[1.28] tracking-[-0.02em] text-[#eef4f7]"
              >
                من <span className="text-[#8fcad6]">دستیار هوشمند</span> محمد هستم !
              </h2>

              <p className="mt-3.5 max-w-[40ch] text-[0.975rem] leading-[1.85] text-[#c5d7e0]">
                درباره تجربه‌ها، پروژه‌ها، بررسی ایده‌تان یا نیاز نرم‌افزاری کسب‌وکارتان هر سؤالی دارید از من بپرسید؛ همین‌جا در لحظه جواب می‌دهم.
              </p>

              <div className="mt-7">
                <a
                  href="/assistant"
                  className="group inline-flex h-11 items-center justify-center gap-2.5 rounded-full bg-[#e6eff3] px-7 text-[13.5px] font-semibold text-[#0a1016] shadow-[0_0_24px_rgba(52,219,230,0.22)] transition-all duration-200 hover:bg-white hover:shadow-[0_0_32px_rgba(52,219,230,0.34)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#34dbe6]/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a1016]"
                >
                  <span>ورود به دستیار هوشمند</span>
                  <svg
                    viewBox="0 0 16 16"
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-1"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M12.5 8h-9" />
                    <path d="M7.5 4 3.5 8l4 4" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
