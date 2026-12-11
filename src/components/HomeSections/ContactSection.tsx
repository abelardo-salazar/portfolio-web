"use client";

import { useTranslations } from "next-intl";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState, useTransition } from "react";
import {
  Container,
  Heading,
  Text,
  Card,
  CardContent,
  Input,
  Textarea,
  Button,
  toast,
} from "@abelardo-salazar/core-ui-design-system";
import { Check, Copy, Github, Linkedin } from "lucide-react";
import { siteConfig } from "@/config/site";
import { contactSchema, ContactFormData } from "@/schemas/contact";
import { sendContactAction } from "@/utils/send-contact";

interface ContactSectionProps {
  compact?: boolean;
  title?: string;
  subtitle?: string;
  messagePlaceholder?: string;
}

export const ContactSection = ({
  compact = false,
  title,
  subtitle,
  messagePlaceholder,
}: ContactSectionProps = {}) => {
  const t = useTranslations("Contact");
  const [isPending, startTransition] = useTransition();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.links.email);
      setCopied(true);
      toast.success(t("emailCopied"));
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error(t("emailCopyError"));
    }
  };

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = (data: ContactFormData) => {
    startTransition(async () => {
      const result = await sendContactAction(data);

      if (result.success) {
        toast.success(t("success_title"), {
          description: t("success_message"),
        });
        reset();
      } else {
        toast.error(t("error_generic"));
      }
    });
  };

  const content = (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-12 items-start">
      <div className="lg:col-span-2 space-y-6 text-center lg:text-left">
        <div className="space-y-4">
          <Heading level="h2" className="tracking-tight">
            {title ?? t("title")}
          </Heading>
          <Text size="lead" className="text-base-content/80">
            {subtitle ?? t("subtitle")}
          </Text>
        </div>

            <div className="pt-4 border-t border-base-content/10 space-y-3">
              <Text size="sm" className="text-base-content/70">
                {t("directChannels")}
              </Text>
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  shape="pill"
                  onClick={handleCopyEmail}
                  aria-label={t("copyEmail")}
                  className="gap-2"
                >
                  {copied ? (
                    <Check className="w-4 h-4 text-secondary" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                  {siteConfig.links.email}
                </Button>
                <Button variant="ghost" size="icon" shape="pill" asChild>
                  <a
                    href={siteConfig.links.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                </Button>
                <Button variant="ghost" size="icon" shape="pill" asChild>
                  <a
                    href={siteConfig.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                  >
                    <Github className="w-4 h-4" />
                  </a>
                </Button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-3">
            <Card>
              <CardContent className="p-6 md:p-8">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              {/* Anti-spam honeypot: invisible to people, tempting to bots
                  that autofill every input they find. Don't render it visible
                  or remove it from the DOM (display:none is the first thing
                  slightly more careful scrapers check for). sendContactAction
                  detects it and fakes a success; the neutral name keeps
                  browser autofill away from it. */}
              <div
                aria-hidden="true"
                style={{ position: "absolute", left: "-9999px", top: "-9999px" }}
              >
                <input
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  {...register("contact_ref")}
                />
              </div>
              <Input
                label={t("label_name")}
                {...register("name")}
                error={errors.name ? t(`errors.${errors.name.message}`) : ""}
              />
              <Input
                label={t("label_email")}
                {...register("email")}
                error={errors.email ? t(`errors.${errors.email.message}`) : ""}
              />
              <Textarea
                label={t("label_message")}
                placeholder={messagePlaceholder ?? t("placeholder_message")}
                {...register("message")}
                error={
                  errors.message ? t(`errors.${errors.message.message}`) : ""
                }
              />
              <Button type="submit" fullWidth isLoading={isPending}>
                {t("submit_button")}
              </Button>
            </form>
          </CardContent>
        </Card>
          </div>
        </div>
  );

  if (compact) {
    return (
      <section className="pt-12 mt-12 border-t border-base-content/10">
        {content}
      </section>
    );
  }

  return (
    <section
      id="contact"
      className="py-16 md:py-24 scroll-mt-20 border-t border-base-content/10"
    >
      <Container size="md">{content}</Container>
    </section>
  );
};
