import { useTranslations, useLocale } from "next-intl";
import {
  Container,
  Heading,
  Text,
  Timeline,
} from "@abelardo-salazar/core-ui-design-system";
import { ExperienceItem } from "../experience/ExperienceItem";
import { MotionReveal } from "../ui/MotionReveal";
import { Experience } from "@/types/data";

export const ExperienceSection = ({
  experiences,
}: {
  experiences: Experience[];
}) => {
  const t = useTranslations("Experience");
  const locale = useLocale() as "es" | "en";

  if (!experiences || experiences.length === 0) return null;

  return (
    <section
      id="experience"
      className="py-16 md:py-24 scroll-mt-20 border-t border-base-content/10"
    >
      <Container size="md">
        <MotionReveal>
          <div className="mb-12 text-center md:text-left">
            <Heading
              level="h2"
              id="experience-title"
              className="mb-4 tracking-tight"
            >
              {t("title")}
            </Heading>
            <Text size="lead" className="text-base-content/80">
              {t("subtitle")}
            </Text>
          </div>
        </MotionReveal>

        <Timeline
          aria-labelledby="experience-title"
          className="max-w-3xl mx-auto md:mx-0"
        >
          {experiences.map((exp, index) => (
            <ExperienceItem
              key={exp.id}
              index={index}
              role={exp.role[locale]}
              company={exp.company}
              period={exp.period}
              current={exp.current}
              description={exp.description[locale]}
              skills={exp.skills}
            />
          ))}
        </Timeline>
      </Container>
    </section>
  );
};
