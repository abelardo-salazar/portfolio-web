"use client";
import { CheckCircle2, AlertCircle } from "lucide-react";
import { Heading, Text } from "@abelardo-salazar/core-ui-design-system";

interface SectionProps {
  title: string;
  items: string[];
}

const renderInlineCode = (text: string) => {
  const parts = text.split(/(`[^`]+`)/g);
  return parts.map((part, idx) =>
    part.startsWith("`") && part.endsWith("`") ? (
      <code
        key={idx}
        className="px-1.5 py-0.5 rounded bg-base-content/10 font-mono text-xs text-base-content"
      >
        {part.slice(1, -1)}
      </code>
    ) : (
      part
    ),
  );
};

export const ProjectFeatures = ({
  title,
  items,
  columns = 2,
}: SectionProps & { columns?: 2 | 3 }) => (
  <section className="space-y-6">
    <Heading level="h3" className="text-2xl font-bold tracking-tight">
      {title}
    </Heading>
    <div
      className={`grid grid-cols-1 sm:grid-cols-2 ${
        columns === 3 ? "lg:grid-cols-3" : ""
      } gap-4`}
    >
      {items.map((feature, i) => (
        <div
          key={i}
          className="flex items-start gap-3 p-4 rounded-xl bg-base-content/5 border border-base-content/5"
        >
          <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
          <Text size="sm" weight="medium" className="leading-relaxed">
            {renderInlineCode(feature)}
          </Text>
        </div>
      ))}
    </div>
  </section>
);

export const ProjectChallenges = ({ title, items }: SectionProps) => (
  <section className="space-y-6 p-8 rounded-2xl bg-primary/5 border border-primary/10">
    <div className="flex items-center gap-3 mb-2">
      <AlertCircle className="w-6 h-6 text-primary" />
      <Heading level="h3" className="text-2xl font-bold tracking-tight">
        {title}
      </Heading>
    </div>
    <ul className="space-y-4">
      {items.map((challenge, i) => (
        <li key={i} className="flex gap-4">
          <span className="font-mono text-primary font-bold">0{i + 1}.</span>
          <Text className="text-base-content/85 leading-relaxed">
            {renderInlineCode(challenge)}
          </Text>
        </li>
      ))}
    </ul>
  </section>
);
