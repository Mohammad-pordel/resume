import {
  CONTACT_METHODS,
  CONTACT_PAGE_HEADER,
  type ContactMethodId,
} from "@/data/contact";
import { RevealGroup } from "@/components/about/AboutMotion";

function ContactIcon({ id }: { id: ContactMethodId }) {
  const cls = "h-4 w-4 shrink-0 sm:h-5 sm:w-5";

  switch (id) {
    case "phone":
      return (
        <svg
          viewBox="0 0 24 24"
          className={cls}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92Z" />
        </svg>
      );
    case "telegram":
      return (
        <svg
          viewBox="0 0 24 24"
          className={cls}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="m21.5 4.5-3.1 14.6c-.2.9-.8 1.2-1.7.7l-4.6-3.4-2.2 2.1c-.2.2-.5.4-.9.4l.3-4.7 8.6-7.7c.4-.3-.1-.5-.6-.2l-10.6 6.7-4.5-1.4c-1-.3-1-1 .2-1.5l17.6-6.8c.8-.3 1.5.2 1.3 1.2Z" />
        </svg>
      );
    case "linkedin":
      return (
        <svg
          viewBox="0 0 24 24"
          className={cls}
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M6.94 8.5H3.56V19.5h3.38V8.5ZM5.25 3.5a1.96 1.96 0 1 0 0 3.92 1.96 1.96 0 0 0 0-3.92Zm15.19 9.75c0-3.17-1.69-4.64-3.95-4.64-1.82 0-2.63 1-3.09 1.7V8.5h-3.38c.04.95 0 11 0 11h3.38v-6.14c0-.33.02-.66.12-.89.26-.66.86-1.34 1.86-1.34 1.31 0 1.84 1 1.84 2.47v5.9h3.22v-6.25Z" />
        </svg>
      );
    case "github":
      return (
        <svg
          viewBox="0 0 24 24"
          className={cls}
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.18-3.37-1.18-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.35 1.09 2.92.83.09-.65.35-1.09.64-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.56 9.56 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
        </svg>
      );
  }
}

function ActionArrow({ isExternal }: { isExternal: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5 sm:h-4 sm:w-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {isExternal ? (
        <>
          <path d="M17 17 7 7" />
          <path d="M15 7H7v8" />
        </>
      ) : (
        <>
          <path d="M19 12H5" />
          <path d="m11 6-6 6 6 6" />
        </>
      )}
    </svg>
  );
}

export default function ContactSection() {
  return (
    <section
      aria-labelledby="contact-page-heading"
      className="relative flex flex-1 items-center overflow-x-clip pt-24 pb-14 sm:pt-28 sm:pb-20 md:pt-36 md:pb-28"
    >
      {/* Architectural grid background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(143,202,214,0.036)_1px,transparent_1px),linear-gradient(to_bottom,rgba(143,202,214,0.036)_1px,transparent_1px)] bg-[size:44px_44px] sm:bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_78%_65%_at_50%_20%,#000_20%,transparent_82%)]"
      />

      {/* Restrained top ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-8 h-[14rem] w-[22rem] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(52,219,230,0.12)_0%,transparent_70%)] blur-2xl sm:top-10 sm:h-[18rem] sm:w-[30rem] md:h-[22rem] md:w-[38rem]"
      />

      <div className="relative mx-auto w-full max-w-4xl px-4 sm:px-6 md:px-10">
        <RevealGroup immediate stagger={0.07}>
          {/* Page Header */}
          <header className="mx-auto max-w-2xl text-center">
            <span
              data-about-reveal
              className="inline-flex items-center gap-1.5 rounded-full border border-[#34dbe6]/25 bg-[#34dbe6]/[0.07] px-3 py-0.5 text-[11px] font-medium text-[#8fcad6] sm:gap-2 sm:px-3.5 sm:py-1 sm:text-xs"
            >
              <span
                className="h-1 w-1 rounded-full bg-[#34dbe6] sm:h-1.5 sm:w-1.5"
                aria-hidden="true"
              />
              {CONTACT_PAGE_HEADER.eyebrow}
            </span>

            <h1
              id="contact-page-heading"
              data-about-reveal
              className="mt-3.5 text-[1.45rem] font-bold leading-[1.3] tracking-[-0.02em] text-[#eef4f7] sm:mt-5 sm:text-[clamp(1.85rem,4vw,2.65rem)] sm:leading-[1.25]"
            >
              {CONTACT_PAGE_HEADER.title}
            </h1>

            <p
              data-about-reveal
              className="mx-auto mt-2.5 max-w-[44ch] text-[0.8125rem] leading-[1.85] text-[#9eb3be] sm:mt-4 sm:max-w-[54ch] sm:text-[0.95rem] sm:leading-[1.9] md:text-[1rem]"
            >
              {CONTACT_PAGE_HEADER.subtitle}
            </p>
          </header>

          {/* Four Contact Method Cards */}
          <ul
            aria-label="راه‌های ارتباطی"
            className="mt-8 grid grid-cols-1 gap-3 sm:mt-12 sm:grid-cols-2 sm:gap-5 md:mt-14"
          >
            {CONTACT_METHODS.map((method) => (
              <li key={method.id} data-about-reveal className="flex">
                <a
                  href={method.href}
                  aria-label={method.ariaLabel}
                  target={method.isExternal ? "_blank" : undefined}
                  rel={method.isExternal ? "noopener noreferrer" : undefined}
                  className="group relative flex w-full flex-col justify-between overflow-hidden rounded-xl border border-white/[0.09] bg-[linear-gradient(165deg,rgba(255,255,255,0.035)_0%,rgba(14,22,31,0.55)_48%,rgba(10,16,22,0.86)_100%)] p-4 shadow-[0_24px_60px_-34px_rgba(0,0,0,0.9)] backdrop-blur-md transition-[border-color,transform,background-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:border-[#34dbe6]/35 hover:shadow-[0_26px_64px_-30px_rgba(0,0,0,0.95),0_0_0_1px_rgba(52,219,230,0.12)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#34dbe6]/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a1016] sm:rounded-2xl sm:p-6"
                >
                  {/* Subtle top cyan rim on hover */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-l from-transparent via-[#34dbe6]/60 to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100 sm:inset-x-8"
                  />

                  {/* Top Row: Icon & Platform Title */}
                  <div className="flex items-center gap-3 sm:gap-3.5">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-white/[0.1] bg-white/[0.03] text-[#8fcad6] transition-colors duration-200 group-hover:border-[#34dbe6]/35 group-hover:bg-[#34dbe6]/[0.09] group-hover:text-[#34dbe6] sm:h-11 sm:w-11 sm:rounded-xl">
                      <ContactIcon id={method.id} />
                    </span>
                    <div className="min-w-0">
                      <h2 className="text-[0.9rem] font-semibold tracking-[-0.01em] text-[#eef4f7] transition-colors duration-200 group-hover:text-white sm:text-[1.05rem]">
                        {method.label}
                      </h2>
                      <p className="mt-0.5 text-[11px] leading-[1.6] text-[#8ea3af] sm:text-xs sm:leading-5">
                        {method.description}
                      </p>
                    </div>
                  </div>

                  {/* Bottom Row: Contact Value & Action Cue */}
                  <div className="mt-4 flex flex-col gap-2 border-t border-white/[0.07] pt-3 sm:mt-6 sm:gap-2.5 sm:pt-4">
                    <span
                      dir="ltr"
                      className="block truncate text-right font-mono text-[0.75rem] font-medium tracking-[0.01em] text-[#dce7ed] tabular-nums transition-colors duration-200 group-hover:text-white sm:text-[0.84rem] md:text-[0.875rem]"
                      title={method.value}
                    >
                      {method.value}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#8fcad6]/85 transition-colors duration-200 group-hover:text-[#34dbe6] sm:text-[11.5px]">
                      <span>{method.actionLabel}</span>
                      <ActionArrow isExternal={method.isExternal} />
                    </span>
                  </div>
                </a>
              </li>
            ))}
          </ul>
        </RevealGroup>
      </div>
    </section>
  );
}
