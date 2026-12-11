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

export default async function Home() {
  const [experiences, featuredProjects, skills, profile, certifications] =
    await Promise.all([
      getExperiences(),
      getFeaturedProjects(),
      getSkills(),
      getProfile(),
      getCertifications(),
    ]);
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
