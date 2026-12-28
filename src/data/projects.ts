export type ProjectPreviewKind = "store" | "map" | "booking" | "dashboard" | "saas" | "ai";

export type ProjectTag = {
  label: string;
  dir?: "ltr" | "rtl";
};

export type ProjectTechItem = {
  name: string;
  category: string;
  role: string;
  dir?: "ltr" | "rtl";
};

export type ProjectFeature = {
  title: string;
  description: string;
  icon: "speed" | "shield" | "layers" | "chart" | "sparkles" | "users" | "globe" | "check";
};

export type ProjectChallenge = {
  title: string;
  problem: string;
  solution: string;
};

export type ProjectMetric = {
  value: string;
  label: string;
};

export type ProjectGalleryVariant =
  | "store-checkout"
  | "store-admin"
  | "store-mobile"
  | "map-layers"
  | "map-analytics"
  | "map-routes"
  | "booking-calendar"
  | "booking-profile"
  | "booking-ai"
  | "dashboard-revenue"
  | "dashboard-users"
  | "dashboard-reports"
  | "saas-kanban"
  | "saas-timeline"
  | "saas-team"
  | "ai-chat"
  | "ai-docs"
  | "ai-citations"
  | "permona-map"
  | "permona-listings"
  | "permona-progress"
  | "template-showcase"
  | "template-branding"
  | "template-tour"
  | "sportify-architecture"
  | "sportify-stack"
  | "sportify-preview";

export type ProjectGalleryItem = {
  id: string;
  title: string;
  caption: string;
  variant: ProjectGalleryVariant;
};

export type ProjectDeploymentItem = {
  id: string;
  name: string;
  englishName: string;
  description: string;
  liveUrl: string;
};

export type ProjectMetaItem = {
  label: string;
  value: string;
  dir?: "ltr" | "rtl";
  href?: string;
};

export type ProjectRoleSection = {
  eyebrow?: string;
  title: string;
  paragraphs: readonly string[];
  contributionsHeading?: string;
  contributions: readonly string[];
};

export type ProjectItem = {
  id: string;
  slug: string;
  number: string;
  title: string;
  /** Optional expanded heading used on the dedicated project details page. */
  detailTitle?: string;
  tagline: string;
  category: string;
  status: "نسخه نمایشی" | "تکمیل‌شده" | "در حال توسعه" | "منتشرشده";
  year: string;
  role: string;
  duration: string;
  featured: boolean;
  /** Marks verified real-world projects (as opposed to temporary demo entries). */
  isReal?: boolean;
  description: string;
  overview: string;
  /** Optional multi-paragraph About section for richer editorial case studies. */
  aboutParagraphs?: readonly string[];
  /** Optional dedicated "My Role" section content. */
  roleSection?: ProjectRoleSection;
  /** Optional structured technical/project metadata list. */
  projectInfo?: readonly ProjectMetaItem[];
  /** Optional hero dossier metadata overriding the default grid on the detail page. */
  heroMeta?: readonly { label: string; value: string; dir?: "ltr" | "rtl" }[];
  /** Optional custom CTA label for the primary external live link button. */
  ctaLabel?: string;
  /** Optional note rendered in a subtle development status callout on the detail page. */
  devStatusNote?: string;
  /** Optional real-world client deployment examples for reusable products/templates. */
  deployments?: readonly ProjectDeploymentItem[];
  deploymentsHeading?: string;
  deploymentsLead?: string;
  /** Optional custom headings/labels for the detail view. */
  aboutHeading?: string;
  featuresHeading?: string;
  galleryNote?: string;
  goals: readonly string[];
  tags: ProjectTag[];
  techStack: readonly ProjectTechItem[];
  features: readonly ProjectFeature[];
  challenges: readonly ProjectChallenge[];
  metrics: readonly ProjectMetric[];
  gallery: readonly ProjectGalleryItem[];
  links: {
    liveUrl?: string;
    githubUrl?: string;
    isSampleLinks?: boolean;
  };
  kind: ProjectPreviewKind;
  href: string;
  /** Primary preview screenshot path (e.g. "/images/projects/ecommerce.jpg"). */
  imageSrc: string;
  /** Optional desktop-specific cover image used on the project details page. */
  detailDesktopImageSrc?: string;
  /** Set true for portrait covers (e.g. 3:4) so cards and detail frames avoid heavy cropping. */
  isPortraitCover?: boolean;
  imageAlt: string;
  /** Subtle accent hue tint used for ambient card lighting. */
  accentTone?: "cyan" | "teal" | "sky";
};

export const PROJECTS_PAGE_META = {
  eyebrow: "مجموعه نمونه‌کارها",
  title: "پروژه‌های من",
  subtitle: "از ایده تا اجرا؛ نگاهی به تجربه‌های من در توسعه نرم‌افزار",
  lead: "گزیده‌ای از پروژه‌های وب و محصولات من. پروژه‌های «پرمونا» و «پلتفرم وب‌سایت ساختمانی» نمونه‌های واقعی و منتشرشده هستند و پروژه‌های «Sportify» و «نوبت‌یار» در حال توسعه می‌باشند.",
  disclaimer: "",
} as const;

/**
 * پروژه‌های «پرمونا» و «پلتفرم وب‌سایت ساختمانی» واقعی و منتشرشده هستند
 * و «Sportify» و «نوبت‌یار» در حال توسعه می‌باشند.
 */
export const PROJECTS: readonly ProjectItem[] = [
  {
    id: "permona",
    slug: "permona",
    number: "۰۱",
    title: "پرمونا",
    detailTitle: "پرمونا؛ سامانه اطلاعات املاک و ساخت‌وساز مشهد",
    tagline: "سامانه یکپارچه اطلاعات املاک، پروژه‌های ساختمانی و سازندگان مشهد",
    category: "توسعه Front-End",
    status: "منتشرشده",
    year: "",
    role: "توسعه‌دهنده Front-End",
    duration: "",
    featured: true,
    isReal: true,
    description:
      "توسعه رابط کاربری یک پلتفرم نقشه‌محور برای نمایش اطلاعات املاک، پروژه‌های ساختمانی و فعالان حوزه ساخت‌وساز در مشهد.",
    overview:
      "پرمونا یک پلتفرم دیجیتال در حوزه املاک و ساخت‌وساز مشهد است که اطلاعات پروژه‌های ساختمانی، آگهی‌های خرید و فروش و اطلاعات سازندگان را در بستری یکپارچه ارائه می‌دهد. یکی از ویژگی‌های اصلی آن، نمایش نقشه‌محور اطلاعات املاک و پروژه‌های ساختمانی است.",
    aboutHeading: "درباره پرمونا",
    aboutParagraphs: [
      "پرمونا یک پلتفرم دیجیتال در حوزه املاک و ساخت‌وساز است که با هدف یکپارچه‌سازی اطلاعات بازار مسکن مشهد توسعه داده شده است.",
      "این سامانه بستری برای مشاهده و بررسی پروژه‌های ساختمانی، آگهی‌های خرید، فروش و پیش‌فروش املاک و اطلاعات سازندگان فراهم می‌کند.",
      "یکی از قابلیت‌های محوری پرمونا، نمایش اطلاعات به‌صورت نقشه‌محور است؛ به‌طوری‌که کاربران می‌توانند موقعیت پروژه‌ها و املاک مختلف را در مناطق و محله‌های مشهد بررسی کنند و به اطلاعات مرتبط با هر مورد دسترسی داشته باشند.",
    ],
    roleSection: {
      title: "نقش من در توسعه پروژه",
      paragraphs: [
        "من مسئولیت توسعه رابط کاربری Front-End این پلتفرم را بر عهده داشتم. تمرکز اصلی من بر پیاده‌سازی صفحات و کامپوننت‌های رابط کاربری، نمایش ساختاریافته اطلاعات و ایجاد تجربه‌ای روان و یکپارچه برای کاربران بود.",
        "با توجه به ماهیت داده‌محور و نقشه‌محور پرمونا، نمایش مناسب اطلاعات و فراهم کردن تعامل ساده کاربران با بخش‌های مختلف سامانه از جنبه‌های مهم توسعه فرانت‌اند این محصول بود.",
      ],
      contributions: [
        "پیاده‌سازی رابط کاربری و کامپوننت‌های فرانت‌اند",
        "توسعه چیدمان‌های واکنش‌گرا و صفحات سمت کاربر",
        "پیاده‌سازی نمایش بصری و ساختاریافته اطلاعات املاک و ساخت‌وساز",
        "کار روی رابط‌های کاربری نقشه‌محور و ارائه اطلاعات مکانی",
        "ایجاد تجربه کاربری یکپارچه در بخش‌های مختلف سامانه",
        "پیاده‌سازی المان‌های تعاملی و قابلیت‌های سمت کاربر",
      ],
    },
    featuresHeading: "قابلیت‌های اصلی",
    projectInfo: [
      { label: "نام پروژه", value: "Permona", dir: "ltr" },
      { label: "حوزه فعالیت", value: "Real Estate & Construction", dir: "ltr" },
      { label: "نوع پروژه", value: "Web Platform", dir: "ltr" },
      { label: "نقش من", value: "Front-End Developer", dir: "ltr" },
      { label: "حوزه مشارکت", value: "Front-End Development", dir: "ltr" },
      { label: "وب‌سایت زنده", value: "https://permona.ir/", dir: "ltr", href: "https://permona.ir/" },
    ],
    galleryNote: "پیش‌نمایش‌های تصویری مفهومی (جایگزین‌شدنی با اسکرین‌شات‌های واقعی)",
    goals: [
      "یکپارچه‌سازی اطلاعات پراکنده بازار املاک و ساخت‌وساز مشهد در یک بستر دیجیتال",
      "ساده‌سازی بررسی موقعیت مکانی پروژه‌ها و املاک از طریق تجربه نقشه‌محور",
      "ارائه منظم و خوانای اطلاعات پروژه‌های ساختمانی، آگهی‌ها و سازندگان",
    ],
    tags: [
      { label: "Real Estate Platform", dir: "ltr" },
      { label: "Interactive Maps", dir: "ltr" },
      { label: "Front-End Development", dir: "ltr" },
    ],
    techStack: [],
    features: [
      {
        title: "نمایش نقشه‌محور املاک",
        description: "امکان مشاهده موقعیت جغرافیایی املاک و پروژه‌های ساختمانی در مناطق مختلف مشهد.",
        icon: "globe",
      },
      {
        title: "جستجو و فیلتر آگهی‌ها",
        description: "دسترسی به آگهی‌های ملکی و امکان بررسی موارد بر اساس معیارهای مختلف.",
        icon: "layers",
      },
      {
        title: "اطلاعات پروژه‌های ساختمانی",
        description: "مشاهده اطلاعات مرتبط با ساختمان‌ها و پروژه‌های در حال ساخت.",
        icon: "chart",
      },
      {
        title: "بررسی روند پیشرفت ساخت‌وساز",
        description: "نمایش مراحل و اطلاعات مربوط به پیشرفت پروژه‌های ساختمانی.",
        icon: "speed",
      },
      {
        title: "اطلاعات سازندگان",
        description: "دسترسی به اطلاعات و سوابق سازندگان و گروه‌های ساختمانی.",
        icon: "users",
      },
    ],
    challenges: [],
    metrics: [
      { value: "نقشه‌محور", label: "تجربه بررسی املاک و پروژه‌ها" },
      { value: "مشهد", label: "تمرکز جغرافیایی سامانه" },
      { value: "Front-End", label: "حوزه مشارکت در پروژه" },
    ],
    gallery: [
      {
        id: "permona-g1",
        title: "نمایش نقشه‌محور املاک و پروژه‌ها",
        caption: "مرور موقعیت جغرافیایی پروژه‌های ساختمانی و آگهی‌های ملکی در مناطق مختلف مشهد.",
        variant: "permona-map",
      },
      {
        id: "permona-g2",
        title: "جستجو و فهرست آگهی‌های ملکی",
        caption: "ساختار منظم کارت‌های آگهی برای بررسی سریع خرید، فروش و پیش‌فروش املاک.",
        variant: "permona-listings",
      },
      {
        id: "permona-g3",
        title: "جزئیات و روند پیشرفت ساخت‌وساز",
        caption: "نمایش وضعیت پروژه، مراحل ساخت و اطلاعات مرتبط با سازندگان.",
        variant: "permona-progress",
      },
    ],
    links: {
      liveUrl: "https://permona.ir/",
      isSampleLinks: false,
    },
    kind: "map",
    href: "/projects/permona",
    imageSrc: "/images/projects/Gemini_Generated_Image_668212381bdd349a.webp",
    detailDesktopImageSrc: "/images/projects/Screenshot 2026-12-27 164127.webp",
    imageAlt: "پرمونا؛ سامانه اطلاعات املاک و ساخت‌وساز مشهد",
    accentTone: "cyan",
  },
  {
    id: "construction-template",
    slug: "real-estate-construction-template",
    number: "۰۲",
    title: "پلتفرم وب‌سایت ساختمانی",
    detailTitle: "پلتفرم وب‌سایت شرکت‌های ساختمانی",
    tagline: "محصول وب تجاری قابل استفاده مجدد؛ توسعه‌یافته به‌صورت تیمی",
    category: "محصول وب تجاری",
    status: "منتشرشده",
    year: "",
    role: "توسعه‌دهنده فول‌استک | عضو تیم توسعه",
    duration: "",
    featured: true,
    isReal: true,
    isPortraitCover: true,
    description:
      "یک پلتفرم وب تجاری و قابل استفاده مجدد که به‌صورت تیمی برای شرکت‌ها و گروه‌های ساختمانی توسعه داده شده و با برند و محتوای اختصاصی برای چند مشتری عرضه شده است.",
    overview:
      "این پروژه یک پلتفرم وب تجاری است که به‌صورت تیمی برای شرکت‌ها و مجموعه‌های فعال در حوزه املاک و ساخت‌وساز توسعه و عرضه شده است. این محصول فقط برای یک شرکت واحد ساخته نشده، بلکه یک بستر مشترک و قابل شخصی‌سازی برای ارائه به چندین مشتری تجاری است.",
    aboutHeading: "درباره پلتفرم",
    aboutParagraphs: [
      "این پروژه یک پلتفرم وب تجاری است که با همکاری تیم ما برای شرکت‌های ساختمانی و کسب‌وکارهای حوزه املاک توسعه داده شده است. این سامانه بستری قابل استفاده مجدد برای معرفی پروژه‌های ساختمانی، نمایش آگهی‌های ملکی، اطلاعات شرکتی و تجربه‌های بصری تعاملی فراهم می‌کند.",
      "این محصول برای سرویس‌دهی به چندین مشتری تجاری طراحی شده است؛ به‌طوری‌که هر شرکت از همان پایه و ساختار مشترک محصول با برندینگ، اطلاعات سازمانی، پروژه‌ها، فایل‌های فروش و محتوای اختصاصی خودش استفاده می‌کند.",
      "من به‌عنوان بخشی از تیم توسعه، در پیاده‌سازی و راه‌اندازی کل این پلتفرم مشارکت فعال داشتم. هلدینگ ساختمانی آسا و گروه ساختمانی سارینا دو نمونه واقعی از مجموعه‌هایی هستند که این محصول برای آن‌ها عرضه شده است.",
    ],
    roleSection: {
      title: "نقش من در توسعه پروژه",
      paragraphs: [
        "نقش من در این پروژه «توسعه‌دهنده فول‌استک | عضو تیم توسعه» (Full-Stack Web Developer | Team Contributor) بود. این محصول حاصل کار تیمی است و من تنها مسئول یا معمار کل پروژه نبوده‌ام.",
        "مشارکت من محدود به لایه رابط کاربری نبود و در توسعه و راه‌اندازی کلی پلتفرم، همراه با سایر اعضای تیم در تحویل یک محصول تجاری کامل که از چند شرکت ساختمانی پشتیبانی می‌کند، همکاری داشتم.",
      ],
      contributions: [
        "مشارکت در توسعه و راه‌اندازی کلی پلتفرم به‌عنوان عضو تیم توسعه",
        "همکاری در بخش‌های مختلف محصول مشترک (فراتر از توسعه صرفاً فرانت‌اند)",
        "پشتیبانی از ساختار قابل استفاده مجدد برای عرضه به چند مشتری تجاری",
        "همکاری در پیاده‌سازی و تحویل نسخه‌های اختصاصی با برند مستقل (مانند آسا و سارینا)",
      ],
    },
    deploymentsHeading: "نمونه‌های واقعی راه‌اندازی‌شده",
    deploymentsLead:
      "دو نمونه از شرکت‌های ساختمانی که از همین پلتفرم مشترک با برندینگ، اطلاعات و محتوای اختصاصی خود استفاده می‌کنند:",
    deployments: [
      {
        id: "asa",
        name: "هلدینگ ساختمانی آسا",
        englishName: "ASA Construction Holding",
        description:
          "نمونه استقراریافته از پلتفرم برای معرفی ساختمان‌ها، پروژه‌های در حال ساخت، فایل‌های فروش و اطلاعات سازمانی هلدینگ آسا.",
        liveUrl: "https://paygus.com/brand/asa/home",
      },
      {
        id: "sarina",
        name: "گروه ساختمانی سارینا",
        englishName: "Sarina Construction Group",
        description:
          "نمونه دیگر از عرضه همین پلتفرم مشترک با برندینگ، محتوا و پروژه‌های اختصاصی گروه ساختمانی سارینا.",
        liveUrl: "https://paygus.com/brand/sarina/home",
      },
    ],
    featuresHeading: "قابلیت‌های محصول",
    projectInfo: [
      { label: "نام پروژه", value: "Construction Website Platform", dir: "ltr" },
      { label: "دسته‌بندی", value: "Commercial Web Product / Reusable Platform", dir: "ltr" },
      { label: "نوع پروژه", value: "محصول تجاری توسعه‌یافته به‌صورت تیمی" },
      { label: "نقش من", value: "Full-Stack Web Developer | Team Contributor", dir: "ltr" },
      { label: "مدل عرضه", value: "پلتفرم مشترک با شخصی‌سازی هر مشتری" },
      { label: "مشتریان نمونه", value: "هلدینگ آسا و گروه سارینا" },
    ],
    galleryNote: "پیش‌نمایش‌های مفهومی ساختار مشترک پلتفرم",
    goals: [
      "توسعه و راه‌اندازی یک پلتفرم وب تجاری مشترک به‌صورت تیمی برای صنعت ساخت‌وساز",
      "فراهم کردن امکان شخصی‌سازی برند، پروژه‌ها و محتوای اختصاصی برای هر مشتری",
      "ارائه یک پایه محصول قابل نگهداری برای عرضه مجدد به چندین شرکت ساختمانی",
      "ارائه تجربه کاربری منظم برای معرفی پروژه‌ها، فایل‌های فروش و تورهای تصویری",
    ],
    tags: [
      { label: "Commercial Platform", dir: "ltr" },
      { label: "Full-Stack", dir: "ltr" },
      { label: "Team Product", dir: "ltr" },
    ],
    techStack: [],
    features: [
      {
        title: "پلتفرم وب قابل استفاده مجدد",
        description: "بستر مشترک برای راه‌اندازی و عرضه وب‌سایت چندین شرکت و گروه ساختمانی.",
        icon: "layers",
      },
      {
        title: "شخصی‌سازی برند و محتوا",
        description: "امکان تطبیق هویت بصری، اطلاعات شرکت، تصاویر و محتوا متناسب با هر مشتری.",
        icon: "sparkles",
      },
      {
        title: "معرفی و جزئیات پروژه‌های ساختمانی",
        description: "نمایش پروژه‌های ساختمانی همراه با صفحات اختصاصی و جزئیات هر پروژه.",
        icon: "globe",
      },
      {
        title: "فهرست املاک و اطلاعات فروش",
        description: "ارائه ساختاریافته فایل‌های فروش، مشخصات ملک و اطلاعات دسترسی به آن‌ها.",
        icon: "check",
      },
      {
        title: "جستجو و فیلتر",
        description: "امکان جستجو و پالایش پروژه‌ها و آگهی‌های ملکی بر اساس معیارهای مرتبط.",
        icon: "speed",
      },
      {
        title: "نمایش پیشرفت ساخت‌وساز",
        description: "ارائه وضعیت و روند پیشرفت پروژه‌های ساختمانی برای شفافیت بیشتر.",
        icon: "chart",
      },
      {
        title: "تور مجازی و نمای ۳۶۰ درجه",
        description: "پشتیبانی از نمایش‌های بصری ۳۶۰ درجه و تورهای مجازی برای بررسی فضاهای ملکی.",
        icon: "globe",
      },
      {
        title: "مدیریت و نمایش محتوای چندرسانه‌ای",
        description: "نمایش گالری تصاویر و محتوای رسانه‌ای مرتبط با هر ساختمان و پروژه.",
        icon: "layers",
      },
      {
        title: "پروفایل شرکت و معرفی تیم",
        description: "بخش‌های اختصاصی برای معرفی مجموعه، سوابق و اعضای تیم اجرایی و مدیریتی.",
        icon: "users",
      },
      {
        title: "رویدادها و اطلاعات سازمانی",
        description: "ارائه اخبار، رویدادها و اطلاعات تکمیلی مرتبط با فعالیت‌های هر شرکت.",
        icon: "shield",
      },
    ],
    challenges: [],
    metrics: [
      { value: "محصول تیمی", label: "پلتفرم وب تجاری مشترک" },
      { value: "۲+ مشتری", label: "آسا و سارینا (استقرار زنده)" },
      { value: "Full-Stack", label: "مشارکت در کل پلتفرم" },
    ],
    gallery: [
      {
        id: "tpl-g1",
        title: "ساختار مشترک نمایش پروژه‌ها",
        caption: "صفحه اصلی و لیست پروژه‌ها با چیدمان استاندارد برای معرفی ساختمان‌ها و فایل‌های فروش.",
        variant: "template-showcase",
      },
      {
        id: "tpl-g2",
        title: "شخصی‌سازی برند برای هر مشتری",
        caption: "اجرای یک پلتفرم مشترک با نام، تصاویر، رنگ‌بندی و اطلاعات اختصاصی هر گروه ساختمانی.",
        variant: "template-branding",
      },
      {
        id: "tpl-g3",
        title: "تور ۳۶۰ درجه و محتوای چندرسانه‌ای",
        caption: "ارائه تصاویر، پیشرفت ساخت و تجربه‌های تصویری تعاملی در صفحات پروژه.",
        variant: "template-tour",
      },
    ],
    links: {
      isSampleLinks: false,
    },
    kind: "dashboard",
    href: "/projects/real-estate-construction-template",
    imageSrc: "/images/projects/Gemini_Generated_Image_c8cddc42996d6589.webp",
    imageAlt: "پلتفرم وب‌سایت شرکت‌های ساختمانی با نمونه هلدینگ ساختمانی آسا",
    accentTone: "teal",
  },
  {
    id: "sportify",
    slug: "sportify",
    number: "۰۳",
    title: "Sportify",
    detailTitle: "Sportify؛ پلتفرم فروشگاه آنلاین محصولات ورزشی",
    tagline: "پلتفرم تجارت الکترونیک فول‌استک برای محصولات و پوشاک ورزشی (پروژه مستقل)",
    category: "تجارت الکترونیک فول‌استک",
    status: "در حال توسعه",
    year: "",
    role: "توسعه‌دهنده فول‌استک — پروژه مستقل",
    duration: "",
    featured: true,
    isReal: true,
    isPortraitCover: true,
    ctaLabel: "مشاهده پیش‌نمایش زنده",
    devStatusNote:
      "پروژه Sportify به‌صورت مستقل و فعال در حال توسعه است و هنوز به نسخه نهایی نرسیده است. لینک پیش‌نمایش فعلی، نسخه در حال توسعه اپلیکیشن را نمایش می‌دهد و ساختار و قابلیت‌های آن همچنان در حال تکمیل و بهبود هستند.",
    heroMeta: [
      { label: "نقش در پروژه", value: "Full-Stack Developer — Solo", dir: "ltr" },
      { label: "دسته‌بندی", value: "Full-Stack E-commerce", dir: "ltr" },
      { label: "استقرار", value: "Vercel", dir: "ltr" },
      { label: "وضعیت", value: "در حال توسعه" },
    ],
    description:
      "یک پلتفرم فروشگاه آنلاین فول‌استک برای محصولات ورزشی که به‌صورت مستقل با Next.js، TypeScript، Tailwind CSS و PostgreSQL در حال توسعه است.",
    overview:
      "Sportify یک پلتفرم فروشگاه آنلاین محصولات و پوشاک ورزشی است که در حال حاضر به‌صورت فعال و مستقل در حال توسعه است. تمامی بخش‌های پروژه، از توسعه فرانت‌اند و رابط کاربری تا منطق سمت سرور، بک‌اند و اتصال به پایگاه داده، به‌طور کامل توسط من انجام می‌شود.",
    aboutHeading: "درباره Sportify",
    aboutParagraphs: [
      "Sportify یک پلتفرم تجارت الکترونیک در حوزه محصولات و پوشاک ورزشی است که با هدف ارائه یک تجربه مدرن برای کشف و خرید آنلاین تجهیزات ورزشی طراحی و پیاده‌سازی می‌شود.",
      "این پروژه یک کار کاملاً مستقل (Solo Project) است و هیچ همکاری تیمی در آن وجود ندارد؛ من مسئولیت کامل چرخه توسعه شامل طراحی و پیاده‌سازی فرانت‌اند، بک‌اند، منطق سمت سرور و یکپارچه‌سازی پایگاه داده PostgreSQL را بر عهده دارم.",
      "پروژه در حال حاضر تکمیل نشده و نسخه فعلی روی Vercel یک پیش‌نمایش در حال توسعه است؛ قابلیت‌ها و بهبودهای جدید به‌تدریج در آن اضافه و بازبینی می‌شوند.",
    ],
    roleSection: {
      eyebrow: "پروژه مستقل (Solo Project)",
      title: "نقش و مسئولیت‌های من",
      paragraphs: [
        "به‌عنوان تنها توسعه‌دهنده این پروژه، مسئولیت تمام لایه‌های فنی اپلیکیشن از رابط کاربری سمت کلاینت تا منطق بک‌اند و پایگاه داده بر عهده من است.",
        "این پروژه با تمرکز بر یادگیری و اجرای یک اپلیکیشن فول‌استک واقعی با استک Next.js، TypeScript، Tailwind CSS و PostgreSQL پیش برده می‌شود.",
      ],
      contributionsHeading: "حوزه‌های مسئولیت در توسعه فول‌استک",
      contributions: [
        "معماری و توسعه فرانت‌اند با Next.js و TypeScript",
        "پیاده‌سازی رابط کاربری واکنش‌گرا با Tailwind CSS",
        "توسعه بک‌اند و منطق سمت سرور در بستر Next.js",
        "طراحی و یکپارچه‌سازی پایگاه داده با PostgreSQL",
        "استقرار و مدیریت نسخه پیش‌نمایش روی Vercel",
        "توسعه مستمر و تکمیل تدریجی قابلیت‌های پروژه",
      ],
    },
    projectInfo: [
      { label: "نام پروژه", value: "Sportify", dir: "ltr" },
      { label: "دسته‌بندی", value: "Full-Stack E-commerce", dir: "ltr" },
      { label: "نوع توسعه", value: "Solo Project", dir: "ltr" },
      { label: "نقش من", value: "Full-Stack Developer", dir: "ltr" },
      { label: "وضعیت پروژه", value: "در حال توسعه (In Development)" },
      {
        label: "پیش‌نمایش زنده",
        value: "sportify-seven-eta.vercel.app",
        dir: "ltr",
        href: "https://sportify-seven-eta.vercel.app/",
      },
    ],
    goals: [
      "ساخت یک اپلیکیشن فروشگاه آنلاین فول‌استک به‌صورت کاملاً مستقل",
      "پیاده‌سازی هم‌زمان فرانت‌اند، بک‌اند و لایه پایگاه داده با معماری منسجم",
      "توسعه و بهبود تدریجی پروژه با استک Next.js، TypeScript، Tailwind CSS و PostgreSQL",
    ],
    tags: [
      { label: "Next.js", dir: "ltr" },
      { label: "TypeScript", dir: "ltr" },
      { label: "Tailwind CSS", dir: "ltr" },
      { label: "PostgreSQL", dir: "ltr" },
    ],
    techStack: [
      {
        name: "Next.js",
        category: "فرانت‌اند و بک‌اند",
        role: "پیاده‌سازی رابط کاربری، مسیریابی، قابلیت‌های بک‌اند و منطق سمت سرور اپلیکیشن.",
        dir: "ltr",
      },
      {
        name: "TypeScript",
        category: "زبان برنامه‌نویسی",
        role: "ایمنی نوع داده در بخش‌های فرانت‌اند و سمت سرور پروژه.",
        dir: "ltr",
      },
      {
        name: "Tailwind CSS",
        category: "استایل‌دهی",
        role: "پیاده‌سازی رابط کاربری واکنش‌گرا و سازگار با نمایشگرهای مختلف.",
        dir: "ltr",
      },
      {
        name: "PostgreSQL",
        category: "پایگاه داده",
        role: "مدیریت و ذخیره‌سازی ساخت‌یافته داده‌های اپلیکیشن و اتصال سمت سرور.",
        dir: "ltr",
      },
      {
        name: "Vercel",
        category: "استقرار",
        role: "میزبانی و انتشار نسخه پیش‌نمایش در حال توسعه پروژه.",
        dir: "ltr",
      },
    ],
    featuresHeading: "محورهای فنی و ساختار پیاده‌سازی",
    galleryNote: "پیش‌نمایش‌های مفهومی ساختار و وضعیت فعلی پروژه (در حال توسعه)",
    features: [
      {
        title: "معماری فول‌استک یکپارچه",
        description: "توسعه هم‌زمان رابط کاربری، بک‌اند و منطق سمت سرور در بستر Next.js به‌صورت کاملاً مستقل.",
        icon: "layers",
      },
      {
        title: "رابط کاربری واکنش‌گرا",
        description: "طراحی و پیاده‌سازی چیدمان‌های سازگار با نمایشگرهای دسکتاپ و موبایل با استفاده از Tailwind CSS.",
        icon: "speed",
      },
      {
        title: "کدنویسی تایپ‌شده با TypeScript",
        description: "استفاده از TypeScript در لایه‌های فرانت‌اند و سمت سرور برای نگهداری و توسعه مطمئن‌تر پروژه.",
        icon: "shield",
      },
      {
        title: "اتصال به پایگاه داده PostgreSQL",
        description: "یکپارچه‌سازی لایه داده و ذخیره‌سازی ساخت‌یافته اطلاعات اپلیکیشن با PostgreSQL.",
        icon: "chart",
      },
      {
        title: "استقرار پیش‌نمایش روی Vercel",
        description: "انتشار نسخه در حال توسعه روی Vercel برای بررسی مستمر روند پیشرفت پروژه.",
        icon: "globe",
      },
    ],
    challenges: [],
    metrics: [
      { value: "Solo Project", label: "توسعه مستقل (فرانت‌اند تا بک‌اند)" },
      { value: "Full-Stack", label: "Next.js • PostgreSQL" },
      { value: "در حال توسعه", label: "پیش‌نمایش فعال روی Vercel" },
    ],
    gallery: [
      {
        id: "sportify-g1",
        title: "ساختار لایه‌ای فول‌استک",
        caption: "نمای کلی از جداسازی لایه رابط کاربری، منطق سمت سرور و پایگاه داده PostgreSQL.",
        variant: "sportify-architecture",
      },
      {
        id: "sportify-g2",
        title: "پشته فناوری منتخب",
        caption: "استفاده از Next.js، TypeScript، Tailwind CSS و PostgreSQL در توسعه مستقل پروژه.",
        variant: "sportify-stack",
      },
      {
        id: "sportify-g3",
        title: "نسخه پیش‌نمایش در حال توسعه",
        caption: "استقرار مستمر نسخه پیش‌نمایش روی Vercel تا تکمیل تدریجی پروژه.",
        variant: "sportify-preview",
      },
    ],
    links: {
      liveUrl: "https://sportify-seven-eta.vercel.app/",
      isSampleLinks: false,
    },
    kind: "store",
    href: "/projects/sportify",
    imageSrc: "/images/projects/Gemini_Generated_Image_7da3cf4c2455c63f.webp",
    imageAlt: "Sportify؛ پلتفرم فروشگاه آنلاین محصولات ورزشی در حال توسعه",
    accentTone: "cyan",
  },
  {
    id: "booking",
    slug: "nobatyar-booking",
    number: "۰۴",
    title: "نوبت‌یار",
    tagline: "سامانه رزرو آنلاین و مدیریت هوشمند زمان‌بندی خدمات",
    category: "پلتفرم وب",
    status: "در حال توسعه",
    year: "۱۴۰۴",
    role: "طراحی محصول و توسعه فول‌استک",
    duration: "۸ هفته",
    featured: true,
    isPortraitCover: true,
    devStatusNote:
      "پروژه نوبت‌یار در حال توسعه است و در حال حاضر هیچ لینکی برای مشاهده آن وجود ندارد.",
    description:
      "پلتفرم رزرو نوبت با تقویم زنده، پروفایل ارائه‌دهندگان، ثبت نظرات کاربران و پیشنهاد هوشمند بهترین زمان خالی.",
    overview:
      "نوبت‌یار یک پلتفرم وب نمونه برای اتصال مشتریان به ارائه‌دهندگان خدمات است. این سامانه با حذف تماس‌های تلفنی تکراری، تقویم آزاد متخصصان را به شکل شفاف نمایش می‌دهد و امکان رزرو، لغو یا تغییر زمان را در چند ثانیه فراهم می‌کند.",
    goals: [
      "نمایش شفاف زمان‌های آزاد با تقویم شمسی دقیق و قابل فهم",
      "جلوگیری کامل از تداخل نوبت‌ها با اعتبارسنجی سمت سرور",
      "ایجاد اعتماد میان کاربران از طریق پروفایل کامل و بازخوردهای واقعی",
      "افزودن پیشنهادگر هوشمند برای پیدا کردن نزدیک‌ترین نوبت مناسب",
    ],
    tags: [
      { label: "Next.js", dir: "ltr" },
      { label: "Supabase", dir: "ltr" },
      { label: "TypeScript", dir: "ltr" },
      { label: "هوش مصنوعی", dir: "rtl" },
    ],
    techStack: [
      { name: "Next.js", category: "فریمورک وب", role: "رندر صفحات پروفایل عمومی با سئوی قوی و رابط تعاملی تقویم", dir: "ltr" },
      { name: "Supabase", category: "بک‌اند و دیتابیس", role: "احراز هویت، Postgres و به‌روزرسانی لحظه‌ای نوبت‌های آزاد", dir: "ltr" },
      { name: "TypeScript", category: "زبان برنامه‌نویسی", role: "مدیریت دقیق بازه‌های زمانی و وضعیت‌های رزرو", dir: "ltr" },
      { name: "OpenAI API", category: "هوش مصنوعی", role: "درک درخواست متنی کاربر و پیشنهاد مناسب‌ترین بازه زمانی", dir: "ltr" },
    ],
    features: [
      {
        title: "تقویم شمسی تعاملی و زنده",
        description: "مشاهده لحظه‌ای روزهای باز، بازه‌های خالی و پر بدون نیاز به تازه‌سازی صفحه.",
        icon: "check",
      },
      {
        title: "پیشنهاد هوشمند زمان رزرو",
        description: "پیشنهاد بهترین نوبت بر اساس ترجیح کاربر، سابقه رزرو و زمان رفت‌وآمد.",
        icon: "sparkles",
      },
      {
        title: "پروفایل اختصاصی و امتیازدهی",
        description: "معرفی کامل خدمات، تعرفه‌ها، مدارک و نظرات تأییدشده مراجعه‌کنندگان.",
        icon: "users",
      },
      {
        title: "اعلان و یادآور خودکار",
        description: "اطلاع‌رسانی خودکار هنگام ثبت، تغییر یا نزدیک شدن به زمان نوبت.",
        icon: "speed",
      },
    ],
    challenges: [
      {
        title: "جلوگیری از رزرو هم‌زمان یک بازه",
        problem: "در ساعات پرترافیک ممکن بود دو کاربر هم‌زمان روی یک ساعت خالی کلیک کرده و رزرو ثبت کنند.",
        solution: "قید یکتایی ترکیبی در سطح Postgres و به‌روزرسانی Realtime رابط کاربری برای قفل فوری اسلات انتخاب‌شده اعمال شد.",
      },
      {
        title: "مدیریت تعطیلات و استثناهای کاری",
        problem: "ارائه‌دهندگان خدمات برنامه‌های متغیری شامل استراحت بین نوبت‌ها و تعطیلات موردی دارند.",
        solution: "یک موتور محاسبه بازه‌های آزاد طراحی شد که قوانین هفتگی و استثناهای تقویم را با هم ترکیب می‌کند.",
      },
    ],
    metrics: [
      { value: "۰", label: "تداخل نوبت (قید دیتابیس)" },
      { value: "۲۰ ثانیه", label: "میانگین فرضی ثبت رزرو" },
      { value: "لحظه‌ای", label: "به‌روزرسانی وضعیت تقویم" },
    ],
    gallery: [
      {
        id: "booking-g1",
        title: "انتخاب روز و بازه زمانی",
        caption: "نمای تمیز تقویم با تفکیک واضح روزهای آزاد و ساعات پیشنهادی.",
        variant: "booking-calendar",
      },
      {
        id: "booking-g2",
        title: "پروفایل ارائه‌دهنده و نظرات",
        caption: "ساختار شفاف اطلاعات خدمت، امتیاز کاربران و امکان مقایسه سریع.",
        variant: "booking-profile",
      },
      {
        id: "booking-g3",
        title: "دستیار پیشنهاد زمان",
        caption: "پیدا کردن سریع‌ترین نوبت مطابق ترجیح کاربر با زبان ساده فارسی.",
        variant: "booking-ai",
      },
    ],
    links: {},
    kind: "booking",
    href: "/projects/nobatyar-booking",
    imageSrc: "/images/projects/booking.jpg",
    imageAlt: "پیش‌نمایش نمایشی رابط کاربری سامانه رزرو هوشمند نوبت‌یار",
    accentTone: "teal",
  },
];

/** Featured subset used by the homepage coverflow carousel, keeping real projects prominently featured. */
const FEATURED_ORDER = ["construction-template", "permona", "sportify", "booking"] as const;
export const FEATURED_PROJECTS: readonly ProjectItem[] = FEATURED_ORDER.map((id) =>
  PROJECTS.find((project) => project.id === id)
).filter((project): project is ProjectItem => Boolean(project));

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}

export function getAdjacentProjects(slug: string): {
  prev: ProjectItem | null;
  next: ProjectItem | null;
} {
  const index = PROJECTS.findIndex((project) => project.slug === slug);
  if (index === -1) return { prev: null, next: null };

  const prev = index > 0 ? PROJECTS[index - 1] : PROJECTS[PROJECTS.length - 1];
  const next = index < PROJECTS.length - 1 ? PROJECTS[index + 1] : PROJECTS[0];

  return {
    prev: prev && prev.slug !== slug ? prev : null,
    next: next && next.slug !== slug ? next : null,
  };
}

const PERSIAN_DIGITS = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"] as const;

export function toPersianCounter(value: number, minDigits = 2): string {
  return String(value)
    .padStart(minDigits, "0")
    .replace(/\d/g, (digit) => PERSIAN_DIGITS[Number(digit)] ?? digit);
}
