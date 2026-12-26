import { ProjectBrowser } from "@/components/projects/ProjectBrowser";
import { siteConfig } from "@/config/site";
import { getProjects } from "@/sanity/lib/api";
import { getTranslations } from "next-intl/server";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Projects" });
  const baseUrl = siteConfig.url;

  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
    alternates: {
      canonical: `${baseUrl}/${locale}/projects`,
      languages: {
        "es-VE": `${baseUrl}/es/projects`,
        "en-US": `${baseUrl}/en/projects`,
      },
    },
    openGraph: {
      url: `${baseUrl}/${locale}/projects`,
    },
  };
}

export default async function ProjectsPage() {
  const projects = await getProjects();
  return (
    <div className="min-h-screen bg-base-100 mt-4">
      <ProjectBrowser projects={projects} />
    </div>
  );
}
