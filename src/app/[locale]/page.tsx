import { AboutSection } from "@/components/HomeSections/AboutSection";
import { CertificationsSection } from "@/components/HomeSections/CertificationsSection";
import { ContactSection } from "@/components/HomeSections/ContactSection";
import { ExperienceSection } from "@/components/HomeSections/ExperienceSection";
import { HeroSection } from "@/components/HomeSections/HeroSection";
import { ProjectSection } from "@/components/HomeSections/ProjectSection";
import { SkillsSection } from "@/components/HomeSections/SkillsSection";
import { siteConfig } from "@/config/site";
import {
  getExperiences,
  getFeaturedProjects,
  getProfile,
  getSkills,
  getCertifications,
} from "@/sanity/lib/api";

const unwrap = <T,>(
  result: PromiseSettledResult<T>,
  fallback: T,
  label: string,
): T => {
  if (result.status === "fulfilled") return result.value;
  console.error(`Home: failed to load ${label}:`, result.reason);
  return fallback;
};

export default async function Home() {
  const results = await Promise.allSettled([
    getExperiences(),
    getFeaturedProjects(),
    getSkills(),
    getProfile(),
    getCertifications(),
  ]);

  const experiences = unwrap(results[0], [], "experiences");
  const featuredProjects = unwrap(results[1], [], "featured projects");
  const skills = unwrap(results[2], null, "skills");
  const profile = unwrap(results[3], null, "profile");
  const certifications = unwrap(results[4], [], "certifications");
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.name,
    url: siteConfig.url,
    jobTitle: "Frontend Developer",
    sameAs: [siteConfig.links.github, siteConfig.links.linkedin],
    knowsAbout: siteConfig.keywords,
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="min-h-screen bg-base-100">
        <HeroSection />
        <ProjectSection projects={featuredProjects} />
        <ExperienceSection experiences={experiences} />
        <AboutSection profile={profile} />
        <SkillsSection skills={skills} />
        <CertificationsSection certifications={certifications} />
        <ContactSection />
      </div>
    </>
  );
}
