"use client";

import { Button } from "@abelardo-salazar/core-ui-design-system";
import Link from "next/link";
import { isLocalSection, scrollToSection } from "@/utils/scroll-to-section";

interface NavLinkProps {
  href: string;
  children: React.ReactNode;
  pathname: string;
  locale: string;
  type: "link" | "section";
}

export const NavLink = ({
  href,
  children,
  pathname,
  locale,
  type,
}: NavLinkProps) => {
  const targetPath = `/${locale}${href === "/" ? "" : href}`;
  const activePath =
    href === "/"
      ? pathname === `/${locale}`
      : !href.startsWith("#") &&
        (pathname === targetPath || pathname.startsWith(`${targetPath}/`));

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (isLocalSection(pathname, locale, type)) {
      scrollToSection(e, href);
    }
  };

  return (
    <Button
      variant={activePath ? "secondary" : "ghost"}
      size="sm"
      asChild
      className="transition-all duration-200"
    >
      <Link
        href={`/${locale}${href}`}
        aria-current={activePath ? "page" : undefined}
        onClick={handleClick}
      >
        {children}
      </Link>
    </Button>
  );
};
