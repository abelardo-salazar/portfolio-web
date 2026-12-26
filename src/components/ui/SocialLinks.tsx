import Link from "next/link";
import { Button } from "@abelardo-salazar/core-ui-design-system";
import { Github, Linkedin, Mail } from "lucide-react";
import { siteConfig } from "@/config/site";

interface SocialLinksProps {
  size?: "sm" | "md";
  contactHref?: string;
  contactLabel?: string;
  buttonClassName?: string;
}

export const SocialLinks = ({
  size = "md",
  contactHref,
  contactLabel,
  buttonClassName,
}: SocialLinksProps) => {
  const iconClassName = size === "sm" ? "w-4 h-4" : "w-5 h-5";

  return (
    <>
      <Button
        variant="ghost"
        size="icon"
        shape="pill"
        className={buttonClassName}
        asChild
      >
        <a
          href={siteConfig.links.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
        >
          <Github className={iconClassName} />
        </a>
      </Button>

      <Button
        variant="ghost"
        size="icon"
        shape="pill"
        className={buttonClassName}
        asChild
      >
        <a
          href={siteConfig.links.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
        >
          <Linkedin className={iconClassName} />
        </a>
      </Button>

      {contactHref && contactLabel && (
        <Button
          variant="ghost"
          size="icon"
          shape="pill"
          className={buttonClassName}
          asChild
        >
          <Link href={contactHref} aria-label={contactLabel}>
            <Mail className={iconClassName} />
          </Link>
        </Button>
      )}
    </>
  );
};
