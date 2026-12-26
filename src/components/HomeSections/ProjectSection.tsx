"use client";

import {
  Button,
  Container,
  Heading,
  Text,
} from "@abelardo-salazar/core-ui-design-system";
import { MotionReveal } from "../ui/MotionReveal";
import { ProjectCard } from "../projects/ProjectCard";
import { useLocale, useTranslations } from "next-intl";
import Link from "next/link";
import { Project } from "@/types/data";

export const ProjectSection = ({ projects }: { projects: Project[] }) => {
  const t = useTranslations("Projects.home");
  const locale = useLocale() as "es" | "en";
  const featured = projects.filter((project) => project.featured);
  if (featured.length === 0) return null;

  const gridCols =
    featured.length <= 2
      ? "grid-cols-1 md:grid-cols-2"
      : "grid-cols-1 md:grid-cols-2 lg:grid-cols-3";

  return (
    <section
      id="projects"
      className="py-16 md:py-24 scroll-mt-20 border-t border-base-content/10 bg-base-300/45 dark:bg-base-200/50"
    >
      <Container size="md">
        <MotionReveal>
          <div className="mb-12">
            <Heading level="h2" className="mb-4 tracking-tight">
              {t("title")}
            </Heading>
            <Text size="lead" className="text-base-content/80">
              {t("description")}
            </Text>
          </div>
        </MotionReveal>

        <div className={`grid ${gridCols} gap-6`}>
          {featured.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              locale={locale}
            />
          ))}
        </div>
        <div className="flex justify-center pt-8">
          <Button variant="outline" size="lg" className="px-8" asChild>
            <Link href={`/${locale}/projects`}>{t("viewAll")}</Link>
          </Button>
        </div>
      </Container>
    </section>
  );
};
