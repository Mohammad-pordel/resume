import type { Metadata, Viewport } from "next";
import { SITE_CONFIG, SITE_URL } from "@/config/site";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: SITE_CONFIG.themeColor,
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_CONFIG.title,
    template: SITE_CONFIG.titleTemplate,
  },
  description: SITE_CONFIG.description,
  applicationName: SITE_CONFIG.name,
  authors: [{ name: SITE_CONFIG.englishName, url: SITE_URL }],
  creator: SITE_CONFIG.englishName,
  publisher: SITE_CONFIG.name,
  keywords: [...SITE_CONFIG.keywords],
  category: "technology",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: SITE_CONFIG.locale,
    url: SITE_URL,
    siteName: SITE_CONFIG.name,
    title: SITE_CONFIG.title,
    description: SITE_CONFIG.description,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_CONFIG.title,
    description: SITE_CONFIG.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: SITE_CONFIG.name,
  alternateName: SITE_CONFIG.englishName,
  url: SITE_URL,
  image: `${SITE_URL}/images/portrait.webp`,
  jobTitle: SITE_CONFIG.roleEnglish,
  description: SITE_CONFIG.description,
  address: {
    "@type": "PostalAddress",
    addressLocality: SITE_CONFIG.location.city,
    addressCountry: SITE_CONFIG.location.country,
  },
  knowsAbout: [
    "Full-Stack Web Development",
    "Frontend Development",
    "Next.js",
    "React",
    "TypeScript",
    "Node.js",
    "PostgreSQL",
    "Applied AI",
  ],
  sameAs: SITE_CONFIG.socialLinks,
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE_CONFIG.name,
  alternateName: SITE_CONFIG.englishName,
  url: SITE_URL,
  inLanguage: SITE_CONFIG.language,
  description: SITE_CONFIG.description,
  author: {
    "@type": "Person",
    name: SITE_CONFIG.name,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fa" dir="rtl" className="h-full scroll-smooth antialiased">
      <body className="min-h-full flex flex-col bg-[#0a1016] text-[#eef4f7] selection:bg-[#34dbe6]/25 selection:text-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteJsonLd).replace(/</g, "\\u003c"),
          }}
        />
        {children}
      </body>
    </html>
  );
}
