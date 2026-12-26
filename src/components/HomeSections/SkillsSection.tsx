"use client";

import { useTranslations, useLocale } from "next-intl";
import {
  Container,
  Heading,
  Text,
  Card,
  CardContent,
  Badge,
} from "@abelardo-salazar/core-ui-design-system";
import { MotionReveal } from "../ui/MotionReveal";
import { SkillData } from "@/types/data";

interface SkillsSectionProps {
  skills: SkillData | null;
}

export const SkillsSection = ({ skills }: SkillsSectionProps) => {
  const t = useTranslations("Skills");
  const locale = useLocale() as "es" | "en";

  if (!skills) return null;

  return (
    <section
      id="skills"
      className="py-16 md:py-24 scroll-mt-20 border-t border-base-content/10 bg-base-100"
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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <MotionReveal delay={0.05} className="md:col-span-2">
            <Card className="bg-base-100/60 dark:bg-base-200/40 border-base-content/10 hover:border-primary/30 transition-colors">
              <CardContent className="p-6 md:p-8 flex flex-col gap-5">
                <Heading
                  level="h3"
                  className="text-lg md:text-xl lg:text-xl text-primary"
                >
                  {t("technical")}
                </Heading>
                <div className="flex flex-wrap gap-2.5">
                  {skills.technical?.map((skill) => (
                    <div
                      key={skill.name}
                      className="px-3.5 py-2 rounded-lg bg-base-content/5 border border-base-content/10 hover:border-primary/40 hover:-translate-y-0.5 transition-all duration-200 motion-reduce:transform-none"
                    >
                      <Text weight="medium" className="text-sm">
                        {skill.name}
                      </Text>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </MotionReveal>

          <MotionReveal delay={0.12}>
            <Card className="h-full bg-base-100/60 dark:bg-base-200/40 border-base-content/10 hover:border-primary/30 transition-colors">
              <CardContent className="p-6 md:p-8 flex flex-col gap-5 h-full">
                <Heading
                  level="h3"
                  className="text-lg md:text-xl lg:text-xl text-primary"
                >
                  {t("soft")}
                </Heading>
                <div className="grid grid-cols-1 gap-y-3.5">
                  {skills.soft?.map((skill, index) => (
                    <div
                      key={index}
                      className="flex items-start gap-3 text-base-content"
                    >
                      <span
                        aria-hidden="true"
                        className="text-primary shrink-0 mt-0.5 font-bold"
                      >
                        ✓
                      </span>
                      <Text className="text-sm md:text-base leading-snug">
                        {skill[locale]}
                      </Text>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </MotionReveal>

          <MotionReveal delay={0.18}>
            <Card className="h-full bg-base-100/60 dark:bg-base-200/40 border-base-content/10 hover:border-primary/30 transition-colors">
              <CardContent className="p-6 md:p-8 flex flex-col gap-5 h-full">
                <Heading
                  level="h3"
                  className="text-lg md:text-xl lg:text-xl text-primary"
                >
                  {t("languages")}
                </Heading>
                <div className="flex flex-col gap-4">
                  {skills.languages?.map((lang, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between gap-4 pb-3 border-b border-base-content/10 last:border-b-0 last:pb-0"
                    >
                      <Text weight="bold" className="text-lg">
                        {lang.name[locale]}
                      </Text>
                      <Badge
                        variant="outline"
                        className="border-primary/30 text-primary"
                      >
                        {t(`language_levels.${lang.level}`)}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </MotionReveal>
        </div>
      </Container>
    </section>
  );
};
