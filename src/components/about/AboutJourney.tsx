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
      className="relative overflow-hidden border-t border-white/[0.06] bg-[#0a1016] py-16 md:py-22"
    >
      <div className="relative mx-auto max-w-6xl px-5 md:px-10">
        <RevealGroup>
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
            <div className="max-w-md shrink-0">
              <span
                data-about-reveal
                className="inline-flex items-center gap-2 text-xs font-medium text-[#8fcad6]"
              >
                <span className="h-1 w-1 rounded-full bg-[#34dbe6]" aria-hidden="true" />
                مسیر آینده
              </span>
              <h2
                id="about-interests-heading"
                data-about-reveal
                className="mt-3 text-[clamp(1.45rem,2.6vw,1.95rem)] font-bold leading-[1.3] tracking-[-0.02em] text-[#eef4f7]"
              >
                {INTERESTS_DATA.title}
              </h2>
              <p
                data-about-reveal
                className="mt-2.5 text-[0.9rem] leading-[1.8] text-[#8ea3af]"
              >
                {INTERESTS_DATA.subtitle}
              </p>
            </div>

            <ul
              data-about-reveal
              className="flex flex-wrap gap-2.5 lg:max-w-xl lg:justify-end"
            >
              {INTERESTS_DATA.items.map((item) => (
                <li
                  key={item.id}
                  className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[0.86rem] font-medium transition-colors duration-200 ${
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
