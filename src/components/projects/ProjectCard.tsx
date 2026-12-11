"use client";
import { Project } from "@/types/data";
import { useTranslations } from "next-intl";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  Badge,
  Button,
} from "@abelardo-salazar/core-ui-design-system";
import Link from "next/link";
import Image from "next/image";
import { ExternalLink, Github } from "lucide-react";
import { MotionReveal } from "../ui/MotionReveal";

interface ProjectCardProps {
  project: Project;
  index: number;
  locale: "es" | "en";
}

export const ProjectCard = ({ project, index, locale }: ProjectCardProps) => {
  const t = useTranslations("Projects");
  const visibleTags = project.tags.slice(0, 4);
  const extraTagCount = project.tags.length - visibleTags.length;

  return (
    <MotionReveal delay={index * 0.1}>
      <Card className="h-full flex flex-col overflow-hidden hover:border-primary/50 transition-colors">
        {project.images?.[0] && (
          <div className="relative aspect-video w-full overflow-hidden border-b border-base-content/10 bg-base-200">
            <Image
              src={project.images[0]}
              alt={t("gallery.mainAlt", { title: project.title[locale] })}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        )}
        <CardHeader className="flex-grow">
          <div className="flex justify-between items-center mb-3">
            <span className="text-xs font-mono text-base-content/70">
              {project.year}
            </span>
            {project.featured && (
              <Badge variant="secondary">{t("featured")}</Badge>
            )}
          </div>
          <CardTitle className="tracking-tight">
            {project.title[locale]}
          </CardTitle>
          <CardDescription className="text-base-content/80 line-clamp-3">
            {project.description[locale]}
          </CardDescription>
        </CardHeader>
        <CardContent className="mt-auto">
          <div className="flex flex-wrap gap-2 mb-5">
            {visibleTags.map((tag) => (
              <Badge key={tag} variant="outline">
                {tag}
              </Badge>
            ))}
            {extraTagCount > 0 && (
              <Badge variant="outline">+{extraTagCount}</Badge>
            )}
          </div>
          <div className="flex items-center gap-2">
            <Button variant="primary" size="sm" className="flex-1" asChild>
              <Link
                aria-label={`${t("more")} ${project.title[locale]}`}
                href={`/${locale}/projects/${project.slug}`}
              >
                {t("more")}
              </Link>
            </Button>
            {project.link && (
              <Button variant="outline" size="icon" asChild>
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t("visitLive")}
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
              </Button>
            )}
            {project.github && (
              <Button variant="ghost" size="icon" asChild>
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t("viewSource")}
                >
                  <Github className="w-4 h-4" />
                </a>
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </MotionReveal>
  );
};
