"use client";

import { useEffect, useRef } from "react";
import { useTranslations, useLocale } from "next-intl";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Container,
  Heading,
  Text,
  FilterBar,
  Combobox,
  type ComboboxOption,
  Button,
  EmptyState,
  EmptyStateIcon,
  EmptyStateTitle,
  EmptyStateActions,
  announce,
} from "@abelardo-salazar/core-ui-design-system";
import { ProjectCard } from "./ProjectCard";
import { SearchX } from "lucide-react";
import { useProjectFilters } from "@/hooks/use-project-filters";
import { Project } from "@/types/data";

const ANNOUNCE_DEBOUNCE_MS = 500;

export const ProjectBrowser = ({ projects }: { projects: Project[] }) => {
  const t = useTranslations("Projects");
  const locale = useLocale() as "es" | "en";
  const prefersReducedMotion = useReducedMotion();

  const {
    search,
    setSearch,
    activeTags,
    setActiveTags,
    allTags,
    availableTags,
    filteredProjects,
    hasFilters,
    clearFilters,
  } = useProjectFilters(projects, locale);

  const tagOptions: ComboboxOption[] = allTags.map((tag) => {
    const available = availableTags.has(tag);
    return {
      value: tag,
      label: tag,
      disabled: !available,
      description: available ? undefined : t("tagUnavailable"),
    };
  });

  const resultCount = filteredProjects.length;
  // Sorted copy: selection order doesn't change the filter, so it must not
  // change the key. The state itself keeps its order for the chips.
  const filterKey = JSON.stringify([search, [...activeTags].sort()]);
  // Compare against the last announced filters instead of a "first render"
  // flag: StrictMode's dev double-mount keeps refs, so a flag would announce
  // on mount. It also skips filters that end up where they started.
  const lastAnnounced = useRef(filterKey);

  useEffect(() => {
    if (filterKey === lastAnnounced.current) return;
    const timer = setTimeout(() => {
      lastAnnounced.current = filterKey;
      announce(t("resultsCount", { count: resultCount }));
    }, ANNOUNCE_DEBOUNCE_MS);
    return () => clearTimeout(timer);
  }, [filterKey, resultCount, t]);

  return (
    <Container size="md" className="py-24">
      <div className="flex flex-col gap-8">
        <div className="space-y-4">
          <Heading level="h1">{t("title")}</Heading>
          <Text size="lead" className="text-base-content">
            {t("description")}
          </Text>
        </div>

        <FilterBar
          searchValue={search}
          onSearchChange={setSearch}
          searchPlaceholder={t("searchPlaceholder")}
          filters={
            <Combobox
              aria-label={t("tagsLabel")}
              multiple
              mode="popover"
              size="md"
              className="w-full md:flex-1 md:max-w-sm"
              options={tagOptions}
              value={activeTags}
              onValueChange={setActiveTags}
              placeholder={t("tagsPlaceholder")}
              searchPlaceholder={t("tagsSearchPlaceholder")}
              emptyLabel={t("tagsEmpty")}
              removeLabel={(tag) => t("removeTag", { tag })}
            />
          }
          activeFilters={activeTags.map((tag) => ({
            id: tag,
            label: tag,
            onRemove: () =>
              setActiveTags(activeTags.filter((item) => item !== tag)),
          }))}
          onClearAll={hasFilters ? clearFilters : undefined}
          clearLabel={t("clearFilters")}
          resultCount={resultCount}
          resultCountLabel={(count) => t("resultsCount", { count })}
        />

        <h2 className="sr-only">{t("resultsCount", { count: resultCount })}</h2>

        <div
          className={`grid ${
            filteredProjects.length <= 2
              ? "grid-cols-1 md:grid-cols-2"
              : "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
          } gap-6 pt-8`}
        >
          {filteredProjects.length > 0 ? (
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, index) => (
                <motion.div
                  key={project.id}
                  layout={!prefersReducedMotion}
                  initial={
                    prefersReducedMotion
                      ? undefined
                      : { opacity: 0, scale: 0.98 }
                  }
                  animate={{ opacity: 1, scale: 1 }}
                  exit={
                    prefersReducedMotion
                      ? undefined
                      : { opacity: 0, scale: 0.98 }
                  }
                  transition={
                    prefersReducedMotion
                      ? { duration: 0 }
                      : { duration: 0.22, ease: "easeOut" }
                  }
                  className="h-full"
                >
                  <ProjectCard
                    project={project}
                    index={index}
                    locale={locale}
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          ) : (
            <EmptyState size="md" className="col-span-full">
              <EmptyStateIcon>
                <SearchX />
              </EmptyStateIcon>
              <EmptyStateTitle as="h2">{t("noResults")}</EmptyStateTitle>
              <EmptyStateActions>
                <Button variant="outline" size="md" onClick={clearFilters}>
                  {t("resetFilters")}
                </Button>
              </EmptyStateActions>
            </EmptyState>
          )}
        </div>
      </div>
    </Container>
  );
};
