"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { isLocalSection, scrollToSection } from "@/utils/scroll-to-section";

interface NavLinkProps {
  href: string;
  children: React.ReactNode;
  pathname: string;
  locale: string;
  type: "link" | "section";
  activeSection?: string | null;
}

export const NavLink = ({
  href,
  children,
  pathname,
  locale,
  type,
  activeSection,
}: NavLinkProps) => {
  const prefersReducedMotion = useReducedMotion();
  const isHome = pathname === `/${locale}` || pathname === `/${locale}/`;
  const targetPath = `/${locale}${href === "/" ? "" : href}`;

  let isActive = false;
  if (href === "/") {
    isActive = isHome && !activeSection;
  } else if (href.startsWith("#")) {
    isActive = isHome && activeSection === href.slice(1);
  } else {
    isActive = pathname === targetPath || pathname.startsWith(`${targetPath}/`);
  }

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (isLocalSection(pathname, locale, type)) {
      scrollToSection(e, href);
    }
  };

  return (
    <Link
      href={`/${locale}${href}`}
      aria-current={isActive ? "page" : undefined}
      onClick={handleClick}
      className={`relative inline-flex items-center justify-center rounded-lg px-3 py-1.5 text-sm font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${
        isActive
          ? "text-primary"
          : "text-base-content/80 hover:text-base-content hover:bg-base-content/5"
      }`}
    >
      {isActive &&
        (prefersReducedMotion ? (
          <span
            aria-hidden="true"
            className="absolute inset-0 rounded-lg bg-primary/10 border border-primary/20"
          />
        ) : (
          <motion.span
            layoutId="navbar-active-pill"
            aria-hidden="true"
            className="absolute inset-0 rounded-lg bg-primary/10 border border-primary/20"
            transition={{ type: "spring", stiffness: 380, damping: 32 }}
          />
        ))}
      <span className="relative z-10">{children}</span>
    </Link>
  );
};
