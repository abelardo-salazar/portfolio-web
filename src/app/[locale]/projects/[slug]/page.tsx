import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import {
  Container,
  Heading,
  Text,
  Badge,
  Button,
  Separator,
} from "@abelardo-salazar/core-ui-design-system";
import { ArrowLeft, ArrowRight, ExternalLink, Github } from "lucide-react";
import Link from "next/link";
import {
  ProjectChallenges,
  ProjectFeatures,
} from "@/components/projects/ProjectDetails";
import { ProjectGallery } from "@/components/projects/ProjectGallery";
import { ProjectLighthouse } from "@/components/projects/ProjectLighthouse";
import { ReadingProgress } from "@/components/projects/ReadingProgress";
import { getProjectExtension } from "@/components/projects/project-extensions";
import { ContactSection } from "@/components/HomeSections/ContactSection";
import { siteConfig } from "@/config/site";
import {
  getProjects,
  getProjectBySlug,
  getProjectNavItems,
} from "@/sanity/lib/api";
import { renderInlineCode, stripInlineCode } from "@/utils/inline-code";

interface ProjectPageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export async function generateStaticParams() {
  const projects = await getProjects();

  return routing.locales.flatMap((locale) =>
    projects.map((project) => ({
      locale,
      slug: project.slug,
    })),
  );
}

export async function generateMetadata({ params }: ProjectPageProps) {
  const { slug, locale } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) return {};
  const t = await getTranslations({ locale, namespace: "Projects" });
  const l = locale as "es" | "en";
  const title = `${project.title[l]} | ${t("title")}`;
  const description = stripInlineCode(project.description[l]);
  const baseUrl = siteConfig.url;

  return {
    title,
    description,
    alternates: {
      canonical: `${baseUrl}/${locale}/projects/${slug}`,
      languages: {
        "es-VE": `${baseUrl}/es/projects/${slug}`,
        "en-US": `${baseUrl}/en/projects/${slug}`,
      },
    },
    openGraph: {
      url: `${baseUrl}/${locale}/projects/${slug}`,
      title,
      description,
      images: project.images?.[0] ? [{ url: project.images[0] }] : undefined,
    },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug, locale } = await params;
  setRequestLocale(locale);
  const [project, allProjects] = await Promise.all([
    getProjectBySlug(slug),
    getProjectNavItems(),
  ]);
  const t = await getTranslations({ locale, namespace: "Projects" });

  if (!project) notFound();

  const l = locale as "es" | "en";
  const currentIndex = allProjects.findIndex((p) => p.slug === slug);
  const prevProject = currentIndex > 0 ? allProjects[currentIndex - 1] : null;
  const nextProject =
    currentIndex >= 0 && currentIndex < allProjects.length - 1
      ? allProjects[currentIndex + 1]
      : null;

  const extension = getProjectExtension(project.slug);
  const featuresBelowOverview = Boolean(extension?.featuresBelowOverview);

  return (
    <div className="min-h-screen pt-32 pb-20">
      <ReadingProgress />
      <Container size="md">
        <Link
          href={`/${locale}/projects`}
          className="flex items-center gap-2 text-sm text-base-content hover:text-primary transition-colors mb-8 group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          {t("backToProjects")}
        </Link>

        <div className="space-y-6 mb-12">
          <div className="flex justify-between items-center">
            <Badge
              variant="outline"
              size="md"
              className="border-primary/30 text-primary bg-primary/5"
            >
              {project.year}
            </Badge>
            <div className="flex gap-3">
              {project.github && (
                <Button variant="outline" size="icon" asChild>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={t("viewSource")}
                  >
                    <Github className="w-5 h-5" />
                  </a>
                </Button>
              )}
              {project.link && (
                <Button variant="outline" size="md" asChild>
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {t("visitLive")} <ExternalLink className="w-4 h-4" />
                  </a>
                </Button>
              )}
            </div>
          </div>

          {/* lg: repeats the size: otherwise Heading's own lg:text-5xl wins. */}
          <Heading
            level="h1"
            className="text-4xl md:text-6xl lg:text-6xl font-extrabold tracking-tight"
          >
            {project.title[l]}
          </Heading>
        </div>

        <ProjectGallery images={project.images} title={project.title[l]} />
        <Separator className="my-10" />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 items-start">
          <div className="md:col-span-2 space-y-8">
            <section>
              <Heading
                level="h2"
                className="mb-4 text-xl md:text-2xl lg:text-2xl font-bold tracking-tight"
              >
                {t("overview")}
              </Heading>
              <Text size="lg" className="leading-relaxed text-base-content/85">
                {renderInlineCode(project.description[l])}
              </Text>
            </section>

            {extension?.renderMain?.()}

            {!featuresBelowOverview && project.features && (
              <ProjectFeatures
                title={t("keyFeatures")}
                items={project.features[l]}
              />
            )}
          </div>

          <aside className="space-y-6 md:sticky md:top-28 md:self-start">
            <div className="p-6 rounded-2xl bg-base-content/5 border border-base-content/10">
              <Heading
                level="h2"
                className="text-xs md:text-xs lg:text-xs uppercase tracking-widest text-primary font-bold mb-4"
              >
                {t("technologies")}
              </Heading>
              <ul className="space-y-2">
                {project.tags.map((tag) => (
                  <li
                    key={tag}
                    className="text-sm font-medium flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                    {tag}
                  </li>
                ))}
              </ul>
            </div>

            {/* The scores describe the live site: without a link there's nothing measured. */}
            {project.link && project.lighthouse && (
              <ProjectLighthouse
                lighthouse={project.lighthouse}
                locale={locale}
              />
            )}

            {await extension?.renderAside?.(locale)}
          </aside>
        </div>

        {(featuresBelowOverview && project.features) || project.challenges ? (
          <div className="mt-12 space-y-10">
            {featuresBelowOverview && project.features && (
              <ProjectFeatures
                title={t("keyFeatures")}
                items={project.features[l]}
                columns={extension?.featureColumns ?? 2}
              />
            )}

            {project.challenges && (
              <ProjectChallenges
                title={t("technicalChallenges")}
                items={project.challenges[l]}
              />
            )}
          </div>
        ) : null}

        <nav
          aria-label={t("title")}
          className="border-t border-base-content/10 pt-10 mt-14"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {prevProject ? (
              <Link
                href={`/${locale}/projects/${prevProject.slug}`}
                className="group p-4 rounded-xl border border-base-content/10 hover:border-primary/40 transition-colors flex flex-col gap-1"
              >
                <span className="text-xs text-base-content/70 flex items-center gap-1">
                  <ArrowLeft className="w-3.5 h-3.5 transition-transform duration-200 group-hover:-translate-x-1 motion-reduce:transform-none" />
                  {t("navigation.previous")}
                </span>
                <span className="font-bold text-base-content tracking-tight group-hover:text-primary transition-colors">
                  {prevProject.title[l]}
                </span>
              </Link>
            ) : (
              <div />
            )}

            {nextProject && (
              <Link
                href={`/${locale}/projects/${nextProject.slug}`}
                className="group p-4 rounded-xl border border-base-content/10 hover:border-primary/40 transition-colors flex flex-col gap-1 sm:items-end sm:text-right"
              >
                <span className="text-xs text-base-content/70 flex items-center gap-1">
                  {t("navigation.next")}
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transform-none" />
                </span>
                <span className="font-bold text-base-content tracking-tight group-hover:text-primary transition-colors">
                  {nextProject.title[l]}
                </span>
              </Link>
            )}
          </div>
        </nav>

        <ContactSection
          compact
          title={t("navigation.contactPrompt")}
          subtitle={t("navigation.contactSubtitle")}
          messagePlaceholder={t("navigation.contactPlaceholder", {
            project: project.title[l],
          })}
        />
      </Container>
    </div>
  );
}
