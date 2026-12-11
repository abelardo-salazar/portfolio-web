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
import { CoreUiShowcase } from "@/components/projects/CoreUiShowcase";
import { getProjects, getProjectBySlug } from "@/sanity/lib/api";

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

  return {
    title: `${project.title[locale as "es" | "en"]} | ${t("title")}`,
    description: project.description[locale as "es" | "en"],
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug, locale } = await params;
  setRequestLocale(locale);
  const [project, allProjects] = await Promise.all([
    getProjectBySlug(slug),
    getProjects(),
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

  const isCoreUi = project.slug === "core-ui-design-system";

  return (
    <div className="min-h-screen pt-32 pb-20">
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
            <Badge variant="secondary" size="md">
              {project.year}
            </Badge>
            <div className="flex gap-3">
              {project.github && (
                <Button variant="ghost" size="icon" asChild>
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
              <Heading level="h3" className="mb-4 text-xl tracking-tight">
                {t("overview")}
              </Heading>
              <Text size="lg" className="leading-relaxed text-base-content/85">
                {project.description[l]}
              </Text>
            </section>

            {isCoreUi && <CoreUiShowcase />}

            {!isCoreUi && project.features && (
              <ProjectFeatures
                title={t("keyFeatures")}
                items={project.features[l]}
              />
            )}
          </div>

          <aside className="space-y-6 md:sticky md:top-28 md:self-start">
            <div className="p-6 rounded-2xl bg-base-content/5 border border-base-content/10">
              <Heading
                level="h4"
                className="text-sm uppercase tracking-widest text-primary font-bold mb-4"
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
              <ProjectLighthouse lighthouse={project.lighthouse} locale={locale} />
            )}

            {isCoreUi && (
              <section className="p-6 rounded-2xl bg-base-content/5 border border-base-content/10 space-y-4">
                <Heading
                  level="h4"
                  className="text-sm uppercase tracking-widest text-primary font-bold"
                >
                  {t("coreUiHighlights.title")}
                </Heading>
                <dl className="space-y-3 text-sm">
                  <div>
                    <dt className="text-xs text-base-content/70">
                      {t("coreUiHighlights.bundleLabel")}
                    </dt>
                    <dd className="font-mono font-bold text-base-content">
                      {t("coreUiHighlights.bundleValue")}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-base-content/70">
                      {t("coreUiHighlights.packagingLabel")}
                    </dt>
                    <dd className="font-mono font-medium text-base-content">
                      {t("coreUiHighlights.packagingValue")}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-base-content/70">
                      {t("coreUiHighlights.primitivesLabel")}
                    </dt>
                    <dd className="font-medium text-base-content">
                      {t("coreUiHighlights.primitivesValue")}
                    </dd>
                  </div>
                </dl>
              </section>
            )}
          </aside>
        </div>

        {(isCoreUi && project.features) || project.challenges ? (
          <div className="mt-12 space-y-10">
            {isCoreUi && project.features && (
              <ProjectFeatures
                title={t("keyFeatures")}
                items={project.features[l]}
                columns={3}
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
          className="border-t border-base-content/10 pt-10 mt-14 flex flex-col gap-6"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {prevProject ? (
              <Link
                href={`/${locale}/projects/${prevProject.slug}`}
                className="p-4 rounded-xl border border-base-content/10 hover:border-primary/40 transition-colors flex flex-col gap-1"
              >
                <span className="text-xs text-base-content/70 flex items-center gap-1">
                  <ArrowLeft className="w-3.5 h-3.5" />
                  {t("navigation.previous")}
                </span>
                <span className="font-bold text-base-content tracking-tight">
                  {prevProject.title[l]}
                </span>
              </Link>
            ) : (
              <div />
            )}

            {nextProject && (
              <Link
                href={`/${locale}/projects/${nextProject.slug}`}
                className="p-4 rounded-xl border border-base-content/10 hover:border-primary/40 transition-colors flex flex-col gap-1 sm:items-end sm:text-right"
              >
                <span className="text-xs text-base-content/70 flex items-center gap-1">
                  {t("navigation.next")}
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
                <span className="font-bold text-base-content tracking-tight">
                  {nextProject.title[l]}
                </span>
              </Link>
            )}
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-5 rounded-2xl bg-base-300/45 dark:bg-base-200/50 border border-base-content/10">
            <Text size="sm" className="text-base-content/85">
              {t("navigation.contactPrompt")}
            </Text>
            <Button variant="primary" size="sm" shape="pill" asChild>
              <Link href={`/${locale}#contact`}>{t("navigation.contactCta")}</Link>
            </Button>
          </div>
        </nav>
      </Container>
    </div>
  );
}
