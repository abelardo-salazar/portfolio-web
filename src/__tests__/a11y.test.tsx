import { beforeAll, describe, expect, it, vi } from "vitest";
import { fireEvent, render, waitFor } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import axe from "axe-core";
import enMessages from "../../messages/en.json";
import { ContactSection } from "@/components/HomeSections/ContactSection";
import { CoreUiShowcase } from "@/components/projects/CoreUiShowcase";
import { ProjectGallery } from "@/components/projects/ProjectGallery";
import { Footer } from "@/components/layout/Footer";
import { ProjectBrowser } from "@/components/projects/ProjectBrowser";
import type { Project } from "@/types/data";

vi.mock("@/utils/send-contact", () => ({
  sendContactAction: vi.fn(async () => ({ success: true })),
}));

vi.mock("next/navigation", () => ({
  useRouter: () => ({
    replace: vi.fn(),
    push: vi.fn(),
  }),
  usePathname: () => "/en/projects",
  useSearchParams: () => new URLSearchParams(),
}));

vi.mock("next/link", () => ({
  default: ({
    href,
    children,
    ...props
  }: React.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) => (
    <a href={href} {...props}>
      {children}
    </a>
  ),
}));

vi.mock("next/image", () => ({
  default: ({
    alt,
    src,
    fill: _fill,
    priority: _priority,
    ...props
  }: {
    alt: string;
    src: string;
    fill?: boolean;
    priority?: boolean;
  }) => {
    void _fill;
    void _priority;
    // eslint-disable-next-line @next/next/no-img-element
    return <img alt={alt} src={src} {...props} />;
  },
}));

const sampleProjects: Project[] = [
  {
    id: "proj-1",
    slug: "core-ui-design-system",
    year: "2026",
    title: { es: "Core UI Design System", en: "Core UI Design System" },
    description: {
      es: "Sistema de diseño accesible.",
      en: "Accessible design system.",
    },
    tags: ["React", "TypeScript"],
    featured: true,
    images: ["/test-1.png"],
    github: "https://github.com/example/repo",
  },
];

const renderWithIntl = (ui: React.ReactElement) =>
  render(
    <NextIntlClientProvider locale="en" messages={enMessages}>
      <main id="main-content">{ui}</main>
    </NextIntlClientProvider>,
  );

// `color-contrast` is disabled in jsdom because jsdom does not compute
// real CSS styles or painted background colors. Color contrast is verified
// in Lighthouse CI / real browsers.
const runAxe = (container: HTMLElement) =>
  axe.run(container, {
    rules: {
      "color-contrast": { enabled: false },
    },
  });

beforeAll(() => {
  if (typeof globalThis.IntersectionObserver === "undefined") {
    class MockIntersectionObserver {
      observe() {}
      unobserve() {}
      disconnect() {}
    }
    globalThis.IntersectionObserver =
      MockIntersectionObserver as unknown as typeof IntersectionObserver;
  }
});

describe("Accessibility (WCAG 2.2 AA)", () => {
  it("ContactSection has no axe violations", async () => {
    const { container } = renderWithIntl(<ContactSection />);
    const results = await runAxe(container);
    expect(results.violations).toEqual([]);
  });

  it("ContactSection shows inline validation errors on empty submit", async () => {
    const { getByRole, container } = renderWithIntl(<ContactSection />);
    fireEvent.click(
      getByRole("button", { name: enMessages.Contact.submit_button }),
    );

    await waitFor(() => {
      const invalidFields = container.querySelectorAll('[aria-invalid="true"]');
      expect(invalidFields.length).toBeGreaterThanOrEqual(1);
    });
  });

  it("CoreUiShowcase has no axe violations", async () => {
    const { container } = renderWithIntl(<CoreUiShowcase />);
    const results = await runAxe(container);
    expect(results.violations).toEqual([]);
  });

  it("ProjectGallery has no axe violations", async () => {
    const { container } = renderWithIntl(
      <ProjectGallery
        images={["/test-1.png", "/test-2.png"]}
        title="Sample Project"
      />,
    );
    const results = await runAxe(container);
    expect(results.violations).toEqual([]);
  });

  it("Footer has no axe violations", async () => {
    const { container } = render(
      <NextIntlClientProvider locale="en" messages={enMessages}>
        <Footer />
      </NextIntlClientProvider>,
    );
    const results = await runAxe(container);
    expect(results.violations).toEqual([]);
  });

  it("ProjectBrowser has no axe violations", async () => {
    const { container } = renderWithIntl(
      <ProjectBrowser projects={sampleProjects} />,
    );
    const results = await runAxe(container);
    expect(results.violations).toEqual([]);
  });
});
