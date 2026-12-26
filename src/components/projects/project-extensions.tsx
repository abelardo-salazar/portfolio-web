import { getTranslations } from "next-intl/server";
import { Heading } from "@abelardo-salazar/core-ui-design-system";
import { CoreUiShowcase } from "@/components/projects/CoreUiShowcase";

interface ProjectExtension {
  renderMain?: () => React.ReactNode;
  renderAside?: (locale: string) => Promise<React.ReactNode> | React.ReactNode;
  featuresBelowOverview?: boolean;
  featureColumns?: 2 | 3;
}

async function CoreUiHighlightsAside({ locale }: { locale: string }) {
  const t = await getTranslations({
    locale,
    namespace: "Projects.coreUiHighlights",
  });

  return (
    <section className="p-6 rounded-2xl bg-base-content/5 border border-base-content/10 space-y-4">
      <Heading
        level="h2"
        className="text-xs md:text-xs lg:text-xs uppercase tracking-widest text-primary font-bold"
      >
        {t("title")}
      </Heading>
      <dl className="space-y-3 text-sm">
        <div>
          <dt className="text-xs text-base-content/70">{t("bundleLabel")}</dt>
          <dd className="font-mono font-bold text-base-content">
            {t("bundleValue")}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-base-content/70">
            {t("packagingLabel")}
          </dt>
          <dd className="font-mono font-medium text-base-content">
            {t("packagingValue")}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-base-content/70">
            {t("primitivesLabel")}
          </dt>
          <dd className="font-medium text-base-content">
            {t("primitivesValue")}
          </dd>
        </div>
      </dl>
    </section>
  );
}

const projectExtensions: Record<string, ProjectExtension> = {
  "core-ui-design-system": {
    renderMain: () => <CoreUiShowcase />,
    renderAside: (locale) => <CoreUiHighlightsAside locale={locale} />,
    featuresBelowOverview: true,
    featureColumns: 3,
  },
};

export function getProjectExtension(slug: string): ProjectExtension | null {
  return projectExtensions[slug] ?? null;
}
