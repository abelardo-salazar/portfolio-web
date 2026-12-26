"use client";

import { useTranslations } from "next-intl";
import { motion, useReducedMotion } from "framer-motion";
import { Mouse } from "lucide-react";
import { scrollToSection } from "@/utils/scroll-to-section";

interface ScrollIndicatorProps {
  targetId: string;
}

export const ScrollIndicator = ({ targetId }: ScrollIndicatorProps) => {
  const t = useTranslations("Hero");
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.button
      type="button"
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={
        prefersReducedMotion ? { duration: 0 } : { delay: 0.8, duration: 0.6 }
      }
      className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden sm:flex flex-col items-center gap-2 rounded-full p-2 text-base-content/75 hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
      onClick={(e) => scrollToSection(e, `#${targetId}`)}
      aria-label={t("scrollToNext")}
    >
      <motion.div
        animate={prefersReducedMotion ? undefined : { y: [0, 7, 0] }}
        transition={
          prefersReducedMotion
            ? undefined
            : { duration: 1.8, repeat: Infinity, ease: "easeInOut" }
        }
      >
        <Mouse className="w-5 h-5" />
      </motion.div>
    </motion.button>
  );
};
