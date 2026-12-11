"use client";

import { useLocale, useTranslations } from "next-intl";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { Button, Container } from "@abelardo-salazar/core-ui-design-system";
import { navLinks } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { NavLink } from "../navigation/NavLink";
import { MobileMenu } from "../navigation/MobileMenu";
import { useScroll } from "@/hooks/use-scroll";
import Image from "next/image";
import { useThemeManager } from "@/hooks/use-theme-manager";
import { useLocaleManager } from "@/hooks/use-locale-manager";
import { Languages, Moon, Sun } from "lucide-react";

export const Navbar = () => {
  const pathname = usePathname();
  const locale = useLocale();
  const t = useTranslations("Navbar");
  const isScrolled = useScroll(20);
  const { isDark, toggleTheme, isMounted } = useThemeManager();
  const { currentLocale, switchLocale } = useLocaleManager();
  const nextLocale = currentLocale === "es" ? "en" : "es";

  return (
    <nav
      aria-label={t("mainNavLabel")}
      className={`fixed top-0 w-full z-50 transition-all duration-300 border-b ${
        isScrolled
          ? "bg-base-100/95 backdrop-blur-md border-base-content/10 py-3"
          : "bg-transparent border-transparent py-5"
      }`}
    >
      <Container size="xl" className="flex items-center justify-between">
        <Link
          href={`/${locale}`}
          className="hover:opacity-80 transition-opacity"
        >
          {!isMounted ? (
            <div className="h-10 w-[192px]" /> // Invisible placeholder to avoid layout shift
          ) : isDark ? (
            <Image
              src="/logo-dark.png"
              alt={siteConfig.name}
              width={384}
              height={75}
              className="h-10 w-auto"
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          ) : (
            <Image
              src="/logo-light.png"
              alt={siteConfig.name}
              width={384}
              height={75}
              className="h-10 w-auto"
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          )}
        </Link>

        <div className="hidden md:flex items-center gap-2">
          {navLinks.map((link) => (
            <NavLink
              key={link.href}
              href={link.href}
              pathname={pathname}
              locale={locale}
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
                onClick={() => toggleTheme(!isDark)}
                aria-label={t("toggleTheme")}
              >
                {isDark ? (
                  <Sun className="w-4 h-4" />
                ) : (
                  <Moon className="w-4 h-4" />
                )}
              </Button>
            )}
          </div>
        </div>

        <MobileMenu />
      </Container>
    </nav>
  );
};
