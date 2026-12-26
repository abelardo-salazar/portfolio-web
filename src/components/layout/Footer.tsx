"use client";

import { useLocale, useTranslations } from "next-intl";
import { Container, Text } from "@abelardo-salazar/core-ui-design-system";
import { siteConfig } from "@/config/site";
import { SocialLinks } from "../ui/SocialLinks";

export const Footer = () => {
  const t = useTranslations();
  const locale = useLocale();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-8 md:py-12 border-t border-base-content/10 bg-base-100/50 backdrop-blur-sm">
      <Container
        size="md"
        className="flex flex-col md:flex-row justify-between items-center gap-6 md:gap-8"
      >
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <Text weight="bold" className="text-lg">
            {siteConfig.name}
          </Text>
          <Text size="sm" className="text-base-content/70">
            © {currentYear} • {t("Footer.role")}
          </Text>
        </div>

        <div className="flex items-center gap-4">
          <SocialLinks
            size="md"
            contactHref={`/${locale}#contact`}
            contactLabel={t("Footer.contactForm")}
            buttonClassName="hover:text-primary"
          />
        </div>
      </Container>
    </footer>
  );
};
