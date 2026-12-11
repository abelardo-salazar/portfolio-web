"use client";

import { useTranslations } from "next-intl";
import {
  Container,
  Heading,
  Text,
} from "@abelardo-salazar/core-ui-design-system";
import { MotionReveal } from "../ui/MotionReveal";
import { CertificationData } from "@/types/data";
import { CertificationCard } from "../certifications/CertificationCard";

interface CertificationsSectionProps {
  certifications: CertificationData[];
}

export const CertificationsSection = ({
  certifications,
}: CertificationsSectionProps) => {
  const t = useTranslations("Certifications");

  if (!certifications || certifications.length === 0) return null;

  const gridCols =
    certifications.length === 1
      ? "grid-cols-1 max-w-xl"
      : certifications.length === 2
        ? "grid-cols-1 md:grid-cols-2"
        : "grid-cols-1 md:grid-cols-2 lg:grid-cols-3";

  return (
    <section
      id="certifications"
      className="py-16 md:py-24 scroll-mt-20 border-t border-base-content/10 bg-base-300/45 dark:bg-base-200/50"
    >
      <Container size="md">
        <MotionReveal>
          <div className="mb-12 text-center md:text-left">
            <Heading level="h2" className="mb-4 tracking-tight">
              {t("title")}
            </Heading>
            <Text size="lead" className="text-base-content/80">
              {t("subtitle")}
            </Text>
          </div>
        </MotionReveal>

        <div className={`grid ${gridCols} gap-6`}>
          {certifications.map((cert, index) => (
            <CertificationCard
              key={cert._id}
              certification={cert}
              index={index}
            />
          ))}
        </div>
      </Container>
    </section>
  );
};
