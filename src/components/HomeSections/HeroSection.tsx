"use client";

import { useLocale, useTranslations } from "next-intl";
import Link from "next/link";
import {
  Badge,
  Button,
  Container,
  Heading,
  Text,
  toast,
} from "@abelardo-salazar/core-ui-design-system";
import { ArrowRight, FileText, Github, Linkedin, Mail } from "lucide-react";
import { downloadCV } from "@/utils/download-cv";
import { scrollToSection } from "@/utils/scroll-to-section";
import { siteConfig } from "@/config/site";
import { ScrollIndicator } from "../navigation/ScrollIndicator";

export const HeroSection = () => {
  const t = useTranslations("Hero");
  const locale = useLocale() as "es" | "en";
  const handleCVDownload = () => {
    downloadCV(locale);
    toast.success(t("cvDownloading"));
  };
  // isolate: without its own stacking context, the -z-10 backdrop sinks
  // behind the page's bg-base-100 wrapper and is never painted.
  // Element opacity instead of color-mix(): same 6% fade, and no build
  // fallback that paints full-strength --primary in older browsers.
  return (
    <section className="relative isolate min-h-[80vh] flex items-center justify-center overflow-hidden py-20">
      <div className="absolute inset-0 -z-10 opacity-[0.06] bg-[radial-gradient(circle_at_50%_50%,var(--primary),transparent_70%)]" />

      <Container size="lg">
        <div className="text-center space-y-8">
          <div className="flex justify-center">
            <Badge
              variant="outline"
              size="lg"
              className="gap-2 border-primary/30"
            >
              <span
                aria-hidden="true"
                className="w-2 h-2 rounded-full bg-secondary"
              />
              {t("available")}
            </Badge>
          </div>

          <Heading level="h1" className="mx-auto tracking-tight">
            {t("title")}
          </Heading>

          {/* md:px-0 too: otherwise Container's own md:px-8 wins. */}
          <Container size="sm" className="px-0 md:px-0">
            <Text size="lead" className="text-base-content/85 leading-relaxed">
              {t("description")}
            </Text>
          </Container>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-4">
            <Button
              variant="primary"
              size="lg"
              shape="pill"
              className="px-8"
              asChild
            >
              <Link
                href="#projects"
                onClick={(e) => scrollToSection(e, "#projects")}
              >
                {t("projects")}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>

            <Button
              variant="outline"
              size="lg"
              shape="pill"
              className="px-8"
              onClick={handleCVDownload}
            >
              <FileText className="w-4 h-4" />
              {t("cv")}
            </Button>
          </div>

          <div className="flex justify-center items-center gap-2 pt-2">
            <Button variant="ghost" size="icon" shape="pill" asChild>
              <a
                href={siteConfig.links.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
              >
                <Github className="w-5 h-5" />
              </a>
            </Button>
            <Button variant="ghost" size="icon" shape="pill" asChild>
              <a
                href={siteConfig.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </Button>
            <Button variant="ghost" size="icon" shape="pill" asChild>
              <Link href={`/${locale}#contact`} aria-label={t("contact")}>
                <Mail className="w-5 h-5" />
              </Link>
            </Button>
          </div>
        </div>
      </Container>
      <ScrollIndicator targetId="projects" />
    </section>
  );
};
