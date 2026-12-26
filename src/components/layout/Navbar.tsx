"use client";

import { useLocale, useTranslations } from "next-intl";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Button, Container } from "@abelardo-salazar/core-ui-design-system";
import { navLinks } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { NavLink } from "../navigation/NavLink";
import { MobileMenu } from "../navigation/MobileMenu";
import { useScroll } from "@/hooks/use-scroll";
import { useActiveSection } from "@/hooks/use-active-section";
import Image from "next/image";
import { useThemeManager } from "@/hooks/use-theme-manager";
import { useLocaleManager } from "@/hooks/use-locale-manager";
import { Languages, Moon, Sun } from "lucide-react";

const HOME_SECTION_IDS = ["experience", "skills", "contact"] as const;

export const Navbar = () => {
  const pathname = usePathname();
  const locale = useLocale();
  const t = useTranslations("Navbar");
  const isScrolled = useScroll(20);
  const activeSection = useActiveSection(HOME_SECTION_IDS);
  const { isDark, toggleTheme, isMounted } = useThemeManager();
  const { currentLocale, switchLocale } = useLocaleManager();
  const prefersReducedMotion = useReducedMotion();
  const nextLocale = currentLocale === "es" ? "en" : "es";

  return (
    <nav
      aria-label={t("mainNavLabel")}
      className={`fixed top-0 w-full z-50 transition-all duration-300 border-b ${
        isScrolled
          ? "bg-base-100/95 backdrop-blur-md border-base-content/10 py-3 shadow-xs"
          : "bg-transparent border-transparent py-4 md:py-5"
      }`}
    >
      <Container size="xl" className="flex items-center justify-between gap-4">
        <Link
          href={`/${locale}`}
          className="hover:opacity-85 transition-opacity shrink-0 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
        >
          <Image
            src="/logo-light.png"
            alt={siteConfig.name}
            width={384}
            height={75}
            className="h-8 sm:h-9 md:h-10 w-auto dark:hidden"
            priority
            sizes="205px"
          />
          <Image
            src="/logo-dark.png"
            alt={siteConfig.name}
            width={384}
            height={75}
            className="h-8 sm:h-9 md:h-10 w-auto hidden dark:block"
            priority
            sizes="205px"
          />
        </Link>

        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <NavLink
              key={link.href}
              href={link.href}
              pathname={pathname}
              locale={locale}
              type={link.type}
              activeSection={activeSection}
            >
              {t(link.labelKey)}
            </NavLink>
          ))}

          <div className="flex items-center gap-1 ml-2 pl-2 border-l border-base-content/10">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => switchLocale(nextLocale)}
              aria-label={t("switchLanguage")}
              title={t("switchLanguage")}
              className="gap-1.5 font-mono text-xs uppercase"
            >
              <Languages className="w-4 h-4" />
              {currentLocale.toUpperCase()}
            </Button>

            {!isMounted ? (
              <div className="w-9 h-9" aria-hidden="true" />
            ) : (
              <Button
                variant="ghost"
                size="icon"
                onClick={(e) => {
                  toggleTheme(!isDark);
                  e.currentTarget.blur();
                }}
                aria-label={t("toggleTheme")}
                className="overflow-hidden"
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={isDark ? "sun" : "moon"}
                    initial={
                      prefersReducedMotion
                        ? { opacity: 1 }
                        : { opacity: 0, rotate: -45, scale: 0.75 }
                    }
                    animate={{ opacity: 1, rotate: 0, scale: 1 }}
                    exit={
                      prefersReducedMotion
                        ? { opacity: 0 }
                        : { opacity: 0, rotate: 45, scale: 0.75 }
                    }
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : { duration: 0.16, ease: "easeOut" }
                    }
                    className="inline-flex items-center justify-center"
                  >
                    {isDark ? (
                      <Sun className="w-4 h-4" />
                    ) : (
                      <Moon className="w-4 h-4" />
                    )}
                  </motion.span>
                </AnimatePresence>
              </Button>
            )}
          </div>
        </div>

        <MobileMenu />
      </Container>
    </nav>
  );
};
