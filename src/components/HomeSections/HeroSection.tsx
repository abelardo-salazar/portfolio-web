"use client";

import { useLocale, useTranslations } from "next-intl";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  Badge,
  Button,
  Container,
  Heading,
  Text,
  toast,
} from "@abelardo-salazar/core-ui-design-system";
import { ArrowRight, FileText } from "lucide-react";
import { downloadCV } from "@/utils/download-cv";
import { scrollToSection } from "@/utils/scroll-to-section";
import { ScrollIndicator } from "../navigation/ScrollIndicator";
import { SocialLinks } from "../ui/SocialLinks";

const HERO_EASE = [0.22, 1, 0.36, 1] as const;

export const HeroSection = () => {
  const t = useTranslations("Hero");
  const locale = useLocale() as "es" | "en";
  const prefersReducedMotion = useReducedMotion();

  const handleCVDownload = () => {
    downloadCV(locale);
    toast.success(t("cvDownloading"));
  };

  const reveal = (delay: number) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 14 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.45, delay, ease: HERO_EASE },
        };

  return (
    <section className="relative isolate min-h-[85vh] flex items-center justify-center overflow-hidden pt-28 pb-20 md:py-24">
      {/* Atmospheric background: soft radial glow + subtle dot grid */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 opacity-[0.08] dark:opacity-[0.12] bg-[radial-gradient(ellipse_at_50%_35%,var(--primary),transparent_68%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 opacity-[0.35] dark:opacity-[0.2] [background-image:radial-gradient(var(--base-content)_0.75px,transparent_0.75px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]"
      />

      <Container size="lg">
        <div className="text-center space-y-8">
          <motion.div {...reveal(0)} className="flex justify-center">
            <Badge
              variant="outline"
              size="lg"
              className="gap-2.5 border-primary/30 bg-base-100/80 backdrop-blur-xs shadow-xs"
            >
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75 animate-ping motion-reduce:animate-none" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-secondary" />
              </span>
              {t("available")}
            </Badge>
          </motion.div>

          <motion.div {...reveal(0.08)}>
            <Heading level="h1" className="mx-auto tracking-tight">
              {t("title")}
            </Heading>
          </motion.div>

          {/* md:px-0 too: otherwise Container's own md:px-8 wins. */}
          <motion.div {...reveal(0.16)}>
            <Container size="sm" className="px-0 md:px-0">
              <Text
                size="lead"
                className="text-base-content/85 leading-relaxed"
              >
                {t("description")}
              </Text>
            </Container>
          </motion.div>

          <motion.div
            {...reveal(0.24)}
            className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-4"
          >
            <Button
              variant="primary"
              size="lg"
              shape="pill"
              className="px-8 shadow-sm hover:shadow-md transition-shadow"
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
              className="px-8 border-base-content/25 hover:border-primary/50"
              onClick={handleCVDownload}
            >
              <FileText className="w-4 h-4" />
              {t("cv")}
            </Button>
          </motion.div>

          <motion.div
            {...reveal(0.32)}
            className="flex justify-center items-center gap-2 pt-2"
          >
            <SocialLinks
              size="md"
              contactHref={`/${locale}#contact`}
              contactLabel={t("contact")}
            />
          </motion.div>
        </div>
      </Container>
      <ScrollIndicator targetId="projects" />
    </section>
  );
};
