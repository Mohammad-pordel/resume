import { existsSync } from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import ProjectDetailView from "@/components/projects/ProjectDetailView";
import { SITE_CONFIG, absoluteUrl } from "@/config/site";
import { PROJECTS, getAdjacentProjects, getProjectBySlug } from "@/data/projects";

function getProjectOgImage(imageSrc: string): string | undefined {
  const localPath = path.join(
    process.cwd(),
    "public",
    imageSrc.replace(/^\/+/, "")
  );
  return existsSync(localPath) ? absoluteUrl(imageSrc) : undefined;
}

export function generateStaticParams() {
  return PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "پروژه پیدا نشد",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const pageTitle = project.detailTitle ?? project.title;
  const pageUrl = absoluteUrl(`/projects/${project.slug}`);
  const ogImage = getProjectOgImage(project.imageSrc);

  return {
    title: pageTitle,
    description: project.description,
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
    openGraph: {
      type: "article",
      locale: SITE_CONFIG.locale,
      url: pageUrl,
      siteName: SITE_CONFIG.name,
      title: `${pageTitle} | ${SITE_CONFIG.name}`,
      description: project.description,
      ...(ogImage
        ? {
            images: [
              {
                url: ogImage,
                alt: project.imageAlt,
              },
            ],
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: `${pageTitle} | ${SITE_CONFIG.name}`,
      description: project.description,
      ...(ogImage ? { images: [ogImage] } : {}),
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const { prev, next } = getAdjacentProjects(slug);
  const ogImage = getProjectOgImage(project.imageSrc);

  const projectJsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.detailTitle ?? project.title,
    description: project.description,
    url: absoluteUrl(`/projects/${project.slug}`),
    ...(ogImage ? { image: ogImage } : {}),
    author: {
      "@type": "Person",
      name: SITE_CONFIG.name,
      alternateName: SITE_CONFIG.englishName,
    },
    inLanguage: SITE_CONFIG.language,
    keywords: project.tags.map((tag) => tag.label).join(", "),
  };

  return (
    <div dir="rtl" className="min-h-screen bg-[#0a1016] text-[#eef4f7]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(projectJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <SiteHeader />
      <main>
        <ProjectDetailView
          project={project}
          prevProject={prev}
          nextProject={next}
        />
      </main>
      <SiteFooter />
    </div>
  );
}
