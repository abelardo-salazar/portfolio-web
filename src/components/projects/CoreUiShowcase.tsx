"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import {
  Badge,
  Button,
  Card,
  CardContent,
  Heading,
  Input,
  ProgressRing,
  Text,
  toast,
} from "@abelardo-salazar/core-ui-design-system";

const MAX_CHARS = 20;

export const CoreUiShowcase = () => {
  const t = useTranslations("Projects.coreUiShowcase");
  const [value, setValue] = useState("Core UI");

  const progress = Math.min(100, Math.round((value.length / MAX_CHARS) * 100));

  return (
    <section className="space-y-4">
      <div>
        <Heading
          level="h2"
          className="text-xl md:text-2xl lg:text-2xl font-bold tracking-tight"
        >
          {t("title")}
        </Heading>
        <Text size="sm" className="text-base-content/75 mt-1">
          {t("subtitle")}
        </Text>
      </div>

      <Card className="border-primary/20 bg-base-200/40">
        <CardContent className="p-6 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center gap-6">
            <div className="flex-1">
              <Input
                label={t("inputLabel")}
                placeholder={t("inputPlaceholder")}
                maxLength={MAX_CHARS}
                value={value}
                onChange={(e) => setValue(e.target.value)}
                clearable
                clearLabel={t("clearInput")}
              />
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <div className="relative">
                <ProgressRing
                  value={progress}
                  variant={progress >= 80 ? "success" : "primary"}
                  size={64}
                  aria-label={t("progressAriaLabel", {
                    count: value.length,
                    max: MAX_CHARS,
                  })}
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-0 flex items-center justify-center text-sm font-bold text-base-content"
                >
                  {value.length}
                </span>
              </div>
              <Text
                size="sm"
                className="font-mono text-base-content/75 max-w-36"
              >
                {t("progressLabel", { count: value.length, max: MAX_CHARS })}
              </Text>
            </div>
          </div>

          <div className="pt-4 border-t border-base-content/10 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <Button
                type="button"
                variant="primary"
                size="sm"
                onClick={() =>
                  toast.info(
                    t("toastTriggered", { variant: t("primaryAction") }),
                  )
                }
              >
                {t("primaryAction")}
              </Button>
              <Button
                type="button"
                variant="secondary"
                size="sm"
                onClick={() =>
                  toast.info(
                    t("toastTriggered", { variant: t("secondaryAction") }),
                  )
                }
              >
                {t("secondaryAction")}
              </Button>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() =>
                  toast.info(
                    t("toastTriggered", { variant: t("outlineAction") }),
                  )
                }
              >
                {t("outlineAction")}
              </Button>
            </div>

            <div className="flex items-center gap-2">
              <Badge variant="secondary">{t("badgeAccessible")}</Badge>
              <Badge variant="outline">{t("badgeTreeShaken")}</Badge>
            </div>
          </div>
        </CardContent>
      </Card>
    </section>
  );
};
