"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { usePathname } from "next/navigation";
import {
  Button,
  Sheet,
  SheetContent,
  SheetHeader,
  SheetBody,
  SheetTitle,
  SheetTrigger,
  Separator,
} from "@abelardo-salazar/core-ui-design-system";
import { Menu } from "lucide-react";
import { navLinks } from "@/config/navigation";
import Link from "next/link";
import { SystemSettings } from "../preferences/SystemSettings";
import { isLocalSection, scrollToSection } from "@/utils/scroll-to-section";

export const MobileMenu = () => {
  const [open, setOpen] = useState(false);
  const t = useTranslations("Navbar");
  const locale = useLocale();
  const pathname = usePathname();

  const onNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
    type: string,
  ) => {
    if (isLocalSection(pathname, locale, type)) {
      scrollToSection(e, href, () => setOpen(false));
    } else {
      setOpen(false);
    }
  };

  const isRouteActive = (href: string) => {
    if (href === "/") {
      return pathname === `/${locale}` || pathname === `/${locale}/`;
    }
    if (href.startsWith("#")) return false;
    const targetPath = `/${locale}${href}`;
    return pathname === targetPath || pathname.startsWith(`${targetPath}/`);
  };

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden"
          aria-label={`${t("menu")}`}
        >
          <Menu className="w-5 h-5" />
        </Button>
      </SheetTrigger>
      <SheetContent side="right" closeLabel={t("closeMenu")}>
        <SheetHeader className="text-left px-4">
          <SheetTitle className="text-xl font-bold tracking-tighter uppercase">
            {t("menu")}
          </SheetTitle>
        </SheetHeader>

        <Separator />

        <SheetBody className="space-y-8">
          <nav
            aria-label={t("mobileNavLabel")}
            className="flex flex-col gap-1.5"
          >
            {navLinks.map((link) => {
              const active = isRouteActive(link.href);
              return (
                <Button
                  key={link.href}
                  variant="ghost"
                  size="lg"
                  // lg brings px-8; keep md's inset so links align with the header & settings.
                  className={`justify-start text-lg px-4 ${
                    active
                      ? "bg-primary/10 text-primary border border-primary/20"
                      : ""
                  }`}
                  asChild
                >
                  <Link
                    href={`/${locale}${link.href}`}
                    aria-current={active ? "page" : undefined}
                    onClick={(e) => onNavClick(e, link.href, link.type)}
                  >
                    {t(link.labelKey)}
                  </Link>
                </Button>
              );
            })}
          </nav>

          <Separator />

          <SystemSettings />
        </SheetBody>
      </SheetContent>
    </Sheet>
  );
};
