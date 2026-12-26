"use client";

import { useTranslations, useLocale } from "next-intl";
import Image from "next/image";
import {
  Container,
  Heading,
  Text,
} from "@abelardo-salazar/core-ui-design-system";
import { MotionReveal } from "../ui/MotionReveal";
import { ProfileData } from "@/types/data";

interface AboutSectionProps {
  profile: ProfileData | null;
}

export const AboutSection = ({ profile }: AboutSectionProps) => {
  const t = useTranslations("About");
  const locale = useLocale() as "es" | "en";

  if (!profile || !profile.bio) return null;

  const paragraphs = profile.bio[locale] || [];

  return (
    <section
      id="about"
      className="py-16 md:py-24 scroll-mt-20 border-t border-base-content/10 bg-base-300/45 dark:bg-base-200/50"
    >
      <Container size="md">
        <div
          className={`grid gap-12 items-center ${profile.image ? "lg:grid-cols-2" : "max-w-3xl mx-auto text-center md:text-left"}`}
        >
          <MotionReveal>
            <div className="space-y-6">
              <Heading level="h2" className="mb-6 tracking-tight">
                {t("title")}
              </Heading>

              <div className="space-y-4 text-base-content/85">
                {paragraphs.map((paragraph, index) => (
                  <Text key={index} className="leading-relaxed text-lg">
                    {paragraph}
                  </Text>
                ))}
              </div>
            </div>
          </MotionReveal>

          {profile.image && (
            <MotionReveal delay={0.15}>
              <div className="relative max-w-md mx-auto lg:ml-auto w-full">
                <div
                  aria-hidden="true"
                  className="absolute -inset-3 rounded-3xl bg-primary/10 blur-xl opacity-60 -z-10"
                />
                <div className="relative aspect-square w-full overflow-hidden rounded-2xl border border-primary/20 shadow-xl">
                  <Image
                    src={profile.image}
                    alt="Abelardo Salazar"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 90vw, 448px"
                  />
                </div>
              </div>
            </MotionReveal>
          )}
        </div>
      </Container>
    </section>
  );
};
