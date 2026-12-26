import { client } from "./client";
import {
  experiencesQuery,
  featuredProjectsQuery,
  projectBySlugQuery,
  projectNavQuery,
  projectsQuery,
} from "./queries";
import { groq } from "next-sanity";
import {
  Project,
  Experience,
  SkillData,
  ProfileData,
  CertificationData,
} from "@/types/data";

export interface ProjectNavItem {
  slug: string;
  title: { es: string; en: string };
}

export const getExperiences = async (): Promise<Experience[]> => {
  return await client.fetch(
    experiencesQuery,
    {},
    { next: { tags: ["experience"] } },
  );
};

export const getProjects = async (): Promise<Project[]> => {
  return await client.fetch(projectsQuery, {}, { next: { tags: ["project"] } });
};

export const getFeaturedProjects = async (): Promise<Project[]> => {
  return await client.fetch(
    featuredProjectsQuery,
    {},
    { next: { tags: ["project"] } },
  );
};

export const getProjectNavItems = async (): Promise<ProjectNavItem[]> => {
  return await client.fetch(
    projectNavQuery,
    {},
    { next: { tags: ["project"] } },
  );
};

export const getProjectBySlug = async (
  slug: string,
): Promise<Project | null> => {
  return await client.fetch(
    projectBySlugQuery,
    { slug },
    { next: { tags: ["project", `project-${slug}`] } },
  );
};

export const skillsQuery = groq`*[_type == "skills"][0] {
  technical,
  soft,
  languages
}`;

export const getSkills = async (): Promise<SkillData | null> => {
  return await client.fetch(skillsQuery, {}, { next: { tags: ["skills"] } });
};

export const profileQuery = groq`*[_type == "profile"][0] {
  bio,
  "image": image.asset->url
}`;

export const getProfile = async (): Promise<ProfileData | null> => {
  return await client.fetch(profileQuery, {}, { next: { tags: ["profile"] } });
};

export const getCertifications = async (): Promise<CertificationData[]> => {
  const query = groq`*[_type == "certification"] | order(date desc) {
    _id,
    title,
    issuer,
    date,
    credentialId,
    url,
    description,
    skills
  }`;

  return await client.fetch(query, {}, { next: { tags: ["certification"] } });
};
