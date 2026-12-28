import Image from "next/image";
import Link from "next/link";

type SocialPlatform = "github" | "linkedin" | "telegram" | "email" | "x" | "instagram";

type SocialLink = {
  platform: SocialPlatform;
  label: string;
  href: string;
};

const NAV_LINKS = [
  { label: "خانه", href: "/" },
  { label: "درباره من", href: "/about" },
  { label: "پروژه‌ها", href: "/projects" },
  { label: "تماس", href: "/contact" },
  { label: "دستیار هوشمند", href: "/assistant" },
] as const;

/**
 * لینک‌های واقعی شبکه‌های اجتماعی و راه‌های ارتباطی.
 * برای فعال‌سازی هر آیکون، آدرس واقعی آن را اینجا اضافه کنید.
 */
const SOCIAL_LINKS: readonly SocialLink[] = [];

function SocialIcon({ platform }: { platform: SocialPlatform }) {
  const cls = "h-4 w-4";

  switch (platform) {
    case "github":
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="currentColor" aria-hidden="true">
          <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.18-3.37-1.18-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.35 1.09 2.92.83.09-.65.35-1.09.64-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.56 9.56 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
        </svg>
      );
    case "linkedin":
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="currentColor" aria-hidden="true">
          <path d="M6.94 8.5H3.56V19.5h3.38V8.5ZM5.25 3.5a1.96 1.96 0 1 0 0 3.92 1.96 1.96 0 0 0 0-3.92Zm15.19 9.75c0-3.17-1.69-4.64-3.95-4.64-1.82 0-2.63 1-3.09 1.7V8.5h-3.38c.04.95 0 11 0 11h3.38v-6.14c0-.33.02-.66.12-.89.26-.66.86-1.34 1.86-1.34 1.31 0 1.84 1 1.84 2.47v5.9h3.22v-6.25Z" />
        </svg>
      );
    case "telegram":
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="m21.5 4.5-3.1 14.6c-.2.9-.8 1.2-1.7.7l-4.6-3.4-2.2 2.1c-.2.2-.5.4-.9.4l.3-4.7 8.6-7.7c.4-.3-.1-.5-.6-.2l-10.6 6.7-4.5-1.4c-1-.3-1-1 .2-1.5l17.6-6.8c.8-.3 1.5.2 1.3 1.2Z" />
        </svg>
      );
    case "email":
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="5" width="18" height="14" rx="2.5" />
          <path d="m3.8 6.5 8.2 6 8.2-6" />
        </svg>
      );
    case "x":
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="currentColor" aria-hidden="true">
          <path d="M18.24 3H21l-6.02 6.88L22 21h-5.54l-4.34-5.67L7.16 21H4.4l6.44-7.36L2 3h5.68l3.92 5.18L18.24 3Zm-.97 16.34h1.53L7.02 4.57H5.38l11.89 14.77Z" />
        </svg>
      );
    case "instagram":
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
          <circle cx="12" cy="12" r="3.8" />
          <circle cx="17.2" cy="6.8" r="0.8" fill="currentColor" stroke="none" />
        </svg>
      );
  }
}

export default function SiteFooter() {
  return (
    <footer
      dir="rtl"
      className="relative border-t border-white/[0.06] bg-[#0a1016] text-[#eef4f7]"
    >
      <div className="mx-auto max-w-6xl px-5 pb-7 pt-10 md:px-10 md:pb-10 md:pt-14">
        <div className="grid grid-cols-1 items-center gap-7 text-center md:grid-cols-[1.15fr_auto_1.15fr] md:items-start md:gap-8 md:text-right">
          {/* Brand & Identity */}
          <div className="flex flex-col items-center md:items-start">
            <Link
              href="/"
              className="group inline-flex items-center gap-2 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#34dbe6]/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a1016] md:gap-2.5"
              aria-label="محمد پردل — صفحه اصلی"
            >
              <span className="relative h-7 w-7 shrink-0 overflow-hidden rounded-full border border-white/15 bg-[#0e161f] md:h-9 md:w-9">
                <Image
                  src="/images/logo.png"
                  alt="محمد پردل"
                  width={72}
                  height={72}
                  className="h-full w-full object-contain"
                />
              </span>
              <span className="text-[13.5px] font-semibold tracking-[-0.01em] text-[#eef4f7] transition-colors duration-200 group-hover:text-white md:text-[15px]">
                محمد پردل
              </span>
            </Link>
            <p className="mt-2.5 max-w-[30ch] text-[11.5px] leading-6 text-[#8ea3af] md:mt-3 md:text-xs">
              مهندس نرم‌افزار و طراح محصولات دیجیتال
            </p>
          </div>

          {/* Primary Navigation */}
          <nav aria-label="ناوبری فوتر" className="md:pt-1.5">
            <ul className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 md:gap-x-6 md:gap-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="rounded-sm text-[12px] font-medium text-[#8ea3af] transition-colors duration-200 hover:text-[#eef4f7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#34dbe6]/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a1016] md:text-[13px]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Social Links */}
          <div className="flex flex-col items-center md:items-end">
            <p className="text-xs font-medium text-[#8ea3af]">
              من را در شبکه‌های اجتماعی پیدا کنید
            </p>
            {SOCIAL_LINKS.length > 0 ? (
              <ul className="mt-3.5 flex flex-wrap items-center justify-center gap-2 md:justify-end">
                {SOCIAL_LINKS.map((social) => {
                  const isExternal = social.href.startsWith("http");
                  return (
                    <li key={social.platform}>
                      <a
                        href={social.href}
                        aria-label={social.label}
                        title={social.label}
                        target={isExternal ? "_blank" : undefined}
                        rel={isExternal ? "noopener noreferrer" : undefined}
                        className="grid h-9 w-9 place-items-center rounded-full border border-white/[0.08] bg-white/[0.025] text-[#8ea3af] transition-colors duration-200 hover:border-white/25 hover:bg-white/[0.07] hover:text-[#eef4f7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#34dbe6]/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a1016]"
                      >
                        <SocialIcon platform={social.platform} />
                      </a>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <p className="mt-2.5 text-[11.5px] text-white/40">
                لینک‌ها پس از ثبت اضافه می‌شوند
              </p>
            )}
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-white/[0.06] pt-5 text-[11px] text-[#8ea3af] sm:flex-row md:mt-10 md:gap-2.5 md:pt-6 md:text-[11.5px]">
          <span>© ۱۴۰۵ محمد پردل</span>
          <span className="text-white/50">طراحی و توسعه توسط محمد پردل</span>
        </div>
      </div>
    </footer>
  );
}
