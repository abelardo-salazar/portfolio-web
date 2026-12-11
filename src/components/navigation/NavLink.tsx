"use client";

import { Button } from "@abelardo-salazar/core-ui-design-system";
import Link from "next/link";

interface NavLinkProps {
  href: string;
  children: React.ReactNode;
  pathname: string;
  locale: string;
}

export const NavLink = ({ href, children, pathname, locale }: NavLinkProps) => {
  const targetPath = `/${locale}${href === "/" ? "" : href}`;
  const activePath =
    href === "/"
      ? pathname === `/${locale}`
      : !href.startsWith("#") &&
        (pathname === targetPath || pathname.startsWith(`${targetPath}/`));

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
      >
        {children}
      </Link>
    </Button>
  );
};
