export type ContactMethodId = "phone" | "telegram" | "linkedin" | "github";

export type ContactMethod = {
  id: ContactMethodId;
  label: string;
  description: string;
  value: string;
  href: string;
  isExternal: boolean;
  actionLabel: string;
  ariaLabel: string;
};

export const CONTACT_PAGE_HEADER = {
  eyebrow: "تماس",
  title: "راه‌های ارتباطی با من",
  subtitle:
    "چه ایده‌ای برای یک محصول دیجیتال دارید، چه برای کسب‌وکارتان به وب‌سایت یا راهکار نرم‌افزاری نیاز دارید، می‌توانید از طریق یکی از راه‌های زیر با من در ارتباط باشید.",
} as const;

export const CONTACT_METHODS: readonly ContactMethod[] = [
  {
    id: "phone",
    label: "تماس تلفنی",
    description: "پاسخ‌گویی برای هماهنگی و گفتگوی مستقیم",
    value: "09392215038",
    href: "tel:09392215038",
    isExternal: false,
    actionLabel: "برقراری تماس",
    ariaLabel: "تماس تلفنی با شماره 09392215038",
  },
  {
    id: "telegram",
    label: "تلگرام",
    description: "سریع‌ترین راه برای ارسال پیام و هماهنگی",
    value: "@Mhd_1010010",
    href: "https://t.me/Mhd_1010010",
    isExternal: true,
    actionLabel: "ارسال پیام",
    ariaLabel: "ارسال پیام در تلگرام به Mhd_1010010 (باز شدن در تب جدید)",
  },
  {
    id: "linkedin",
    label: "لینکدین",
    description: "ارتباط حرفه‌ای، سوابق کاری و گفتگو",
    value: "linkedin.com/in/mohammad-pordel-104a6a33a",
    href: "https://www.linkedin.com/in/mohammad-pordel-104a6a33a",
    isExternal: true,
    actionLabel: "مشاهده پروفایل",
    ariaLabel: "مشاهده پروفایل لینکدین محمد پردل (باز شدن در تب جدید)",
  },
  {
    id: "github",
    label: "گیت‌هاب",
    description: "مخازن کد، پروژه‌ها و فعالیت‌های فنی",
    value: "github.com/Mohammad-pordel",
    href: "https://github.com/Mohammad-pordel",
    isExternal: true,
    actionLabel: "مشاهده پروفایل",
    ariaLabel: "مشاهده پروفایل گیت‌هاب محمد پردل (باز شدن در تب جدید)",
  },
] as const;
