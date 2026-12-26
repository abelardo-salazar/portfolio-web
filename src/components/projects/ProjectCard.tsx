"use client";
import { Project } from "@/types/data";
import { useTranslations } from "next-intl";
import Image from "next/image";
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
import { ArrowRight, ExternalLink, Github } from "lucide-react";
import { MotionReveal } from "../ui/MotionReveal";
import { stripInlineCode } from "@/utils/inline-code";

interface ProjectCardProps {
  project: Project;
  index: number;
  locale: "es" | "en";
}

export const ProjectCard = ({ project, index, locale }: ProjectCardProps) => {
  const t = useTranslations("Projects");
  const visibleTags = project.tags.slice(0, 3);
  const extraTagCount = project.tags.length - visibleTags.length;
  const href = `/${locale}/projects/${project.slug}`;
  const coverImage = project.images?.[0];
  const plainDescription = stripInlineCode(project.description[locale]);

  return (
    <MotionReveal delay={Math.min(index * 0.06, 0.24)} className="h-full">
      <Card className="group h-full flex flex-col overflow-hidden bg-base-100/70 dark:bg-base-200/40 border-base-content/10 hover:border-primary/40 hover:-translate-y-1 hover:shadow-lg transition-all duration-300 motion-reduce:transform-none">
        {coverImage && (
          <Link
            href={href}
            tabIndex={-1}
            aria-hidden="true"
            className="relative aspect-video w-full overflow-hidden border-b border-base-content/10 bg-base-200/60"
          >
            <Image
              src={coverImage}
              alt=""
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transform-none"
              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
          </Link>
        )}

        <CardHeader className="flex-grow pb-4">
          <div className="flex justify-between items-center mb-2.5">
            <span className="text-xs font-mono text-base-content/70">
              {project.year}
            </span>
            {project.featured && (
              <Badge
                variant="outline"
                className="border-primary/30 text-primary bg-primary/5"
              >
                {t("featured")}
              </Badge>
            )}
          </div>
          <CardTitle className="tracking-tight">
            <Link
              href={href}
              className="hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded-sm"
            >
              {project.title[locale]}
            </Link>
          </CardTitle>
          <CardDescription className="text-base-content/80 line-clamp-2 leading-relaxed">
            {plainDescription}
          </CardDescription>
        </CardHeader>

        <CardContent className="mt-auto pt-0">
          <div className="flex flex-wrap items-center gap-1.5 mb-5">
            {visibleTags.map((tag) => (
              <Badge key={tag} variant="outline" className="text-xs">
                {tag}
              </Badge>
            ))}
            {extraTagCount > 0 && (
              <Badge variant="outline" className="text-xs text-base-content/70">
                +{extraTagCount}
              </Badge>
            )}
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="primary"
              size="sm"
              className="flex-1 gap-1.5"
              asChild
            >
              <Link
                aria-label={`${t("more")} ${project.title[locale]}`}
                href={href}
              >
                {t("more")}
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transform-none" />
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
              <Button variant="outline" size="icon" asChild>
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
