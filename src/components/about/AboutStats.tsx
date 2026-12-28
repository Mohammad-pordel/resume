import { STATS_DATA } from "@/data/about";
import { CountUpNumber, RevealGroup } from "./AboutMotion";

export default function AboutStats() {
  return (
    <section
      aria-label="آمار و شاخص‌های حرفه‌ای"
      className="relative border-t border-white/[0.06] bg-[#080d12] py-10 sm:py-14 md:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-5 md:px-10">
        <RevealGroup stagger={0.07}>
          <dl className="grid grid-cols-2 gap-x-4 gap-y-6 sm:gap-x-6 sm:gap-y-8 md:grid-cols-4 md:gap-0 md:divide-x md:divide-x-reverse md:divide-white/[0.08]">
            {STATS_DATA.map((stat) => (
              <div
                key={stat.id}
                data-about-reveal
                className="flex flex-col items-center text-center md:px-6"
              >
                <dd
                  className={`font-bold tracking-[-0.03em] ${
                    typeof stat.numericValue === "number"
                      ? "text-[1.7rem] leading-none text-[#eef4f7] sm:text-[clamp(2.1rem,4vw,3rem)]"
                      : "text-[1.35rem] leading-tight text-[#8fcad6] sm:text-[clamp(1.65rem,2.9vw,2.2rem)]"
                  }`}
                >
                  {typeof stat.numericValue === "number" ? (
                    <CountUpNumber value={stat.numericValue} suffix={stat.suffix} />
                  ) : (
                    stat.displayValue
                  )}
                </dd>
                <dt className="mt-2 max-w-[18ch] text-[0.76rem] font-medium leading-5 text-[#8ea3af] sm:mt-3 sm:text-[0.84rem] sm:leading-6">
                  {stat.label}
                </dt>
              </div>
            ))}
          </dl>
        </RevealGroup>
      </div>
    </section>
  );
}
