import { INTERESTS_DATA } from "@/data/about";
import { RevealGroup } from "./AboutMotion";

const DOT_COLOR = {
  core: "bg-[#34dbe6]",
  ai: "bg-amber-300/90",
  growth: "bg-[#8fcad6]",
} as const;

export default function AboutJourney() {
  return (
    <section
      id="interests"
      aria-labelledby="about-interests-heading"
      className="relative overflow-hidden border-t border-white/[0.06] bg-[#0a1016] py-12 sm:py-16 md:py-22"
    >
      <div className="relative mx-auto max-w-6xl px-4 sm:px-5 md:px-10">
        <RevealGroup>
          <div className="flex flex-col gap-5 sm:gap-8 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
            <div className="max-w-md shrink-0">
              <span
                data-about-reveal
                className="inline-flex items-center gap-2 text-[11px] font-medium text-[#8fcad6] sm:text-xs"
              >
                <span className="h-1 w-1 rounded-full bg-[#34dbe6]" aria-hidden="true" />
                مسیر آینده
              </span>
              <h2
                id="about-interests-heading"
                data-about-reveal
                className="mt-2 text-[1.28rem] font-bold leading-[1.3] tracking-[-0.02em] text-[#eef4f7] sm:mt-3 sm:text-[clamp(1.45rem,2.6vw,1.95rem)]"
              >
                {INTERESTS_DATA.title}
              </h2>
              <p
                data-about-reveal
                className="mt-2 text-[0.82rem] leading-[1.75] text-[#8ea3af] sm:mt-2.5 sm:text-[0.9rem] sm:leading-[1.8]"
              >
                {INTERESTS_DATA.subtitle}
              </p>
            </div>

            <ul
              data-about-reveal
              className="flex flex-wrap gap-2 sm:gap-2.5 lg:max-w-xl lg:justify-end"
            >
              {INTERESTS_DATA.items.map((item) => (
                <li
                  key={item.id}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[0.78rem] font-medium transition-colors duration-200 sm:gap-2 sm:px-4 sm:py-2 sm:text-[0.86rem] ${
                    item.kind === "ai"
                      ? "border-dashed border-amber-300/30 bg-amber-300/[0.05] text-amber-100/90"
                      : "border-white/[0.1] bg-white/[0.025] text-[#dce7ed] hover:border-[#34dbe6]/35 hover:bg-[#34dbe6]/[0.05]"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`h-1.5 w-1.5 rounded-full ${DOT_COLOR[item.kind]}`}
                  />
                  <span>{item.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </RevealGroup>
      </div>
    </section>
  );
}
