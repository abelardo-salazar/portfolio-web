"use client";

import { useEffect } from "react";
import { useTranslations } from "next-intl";
import {
  Button,
  Container,
  Heading,
  Text,
} from "@abelardo-salazar/core-ui-design-system";

interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function LocaleError({ error, reset }: ErrorPageProps) {
  const t = useTranslations("ErrorBoundary");

  useEffect(() => {
    console.error("Unhandled route error:", error);
  }, [error]);

  return (
    <section className="min-h-[60vh] flex items-center justify-center py-24">
      <Container size="sm" className="text-center space-y-6">
        <Heading level="h1" className="tracking-tight">
          {t("title")}
        </Heading>
        <Text size="lead" className="text-base-content/80">
          {t("description")}
        </Text>
        <div className="pt-2">
          <Button variant="primary" size="md" onClick={reset}>
            {t("retry")}
          </Button>
        </div>
      </Container>
    </section>
  );
}
