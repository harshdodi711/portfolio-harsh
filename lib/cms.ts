import "server-only";

import { cache } from "react";
import { getPayload } from "payload";
import config from "@payload-config";
import type {
  Media,
  Post as PostDoc,
  Project as ProjectDoc,
  Testimonial as TestimonialDoc,
} from "@/payload-types";
import type {
  Achievement,
  BlogPost,
  EducationItem,
  ExperienceItem,
  Profile,
  Project,
  SkillCategory,
  Testimonial,
} from "@/lib/types";

const published = { _status: { equals: "published" } } as const;

const getClient = () => getPayload({ config });

const mediaUrl = (media: string | Media | null | undefined) =>
  typeof media === "object" && media?.url ? media.url : undefined;

const texts = (items: { text: string }[] | null | undefined) =>
  (items ?? []).map((item) => item.text);

const initials = (name: string) =>
  name
    .replace(/^(mr|ms|mrs|dr)\.?\s+/i, "")
    .split(/\s+/)
    .map((word) => word[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

const estimateReadTime = (content: string) =>
  `${Math.max(1, Math.round(content.split(/\s+/).length / 200))} min read`;

function toTestimonial(doc: TestimonialDoc): Testimonial {
  return {
    id: doc.id,
    name: doc.name,
    role: doc.role ?? "",
    company: doc.company ?? "",
    avatar: doc.avatar || initials(doc.name),
    content: doc.content,
    rating: doc.rating,
  };
}

function toProject(doc: ProjectDoc, testimonial?: Testimonial): Project {
  return {
    id: doc.slug,
    title: doc.title,
    description: doc.description,
    image: mediaUrl(doc.image) ?? "",
    technologies: doc.technologies ?? [],
    liveUrl: doc.liveUrl || undefined,
    githubUrl: doc.githubUrl || undefined,
    featured: Boolean(doc.featured),
    type: doc.type,
    highlights: texts(doc.highlights),
    notes: doc.notes || undefined,
    timeline: doc.timeline || undefined,
    businessRequirements: texts(doc.businessRequirements),
    outcome: doc.outcome || undefined,
    testimonial,
  };
}

function toPost(doc: PostDoc): BlogPost {
  return {
    slug: doc.slug,
    title: doc.title,
    excerpt: doc.excerpt,
    content: doc.content,
    date: doc.publishedDate,
    readTime: doc.readTime || estimateReadTime(doc.content),
    tags: doc.tags ?? [],
    image: mediaUrl(doc.coverImage) ?? doc.coverImageUrl ?? "",
  };
}

export const getProjects = cache(async (): Promise<Project[]> => {
  const payload = await getClient();
  const { docs } = await payload.find({
    collection: "projects",
    where: published,
    sort: "_order",
    pagination: false,
    joins: false,
  });
  return docs.map((doc) => toProject(doc));
});

export const getProjectBySlug = cache(async (slug: string): Promise<Project | null> => {
  const payload = await getClient();
  const { docs } = await payload.find({
    collection: "projects",
    where: { and: [published, { slug: { equals: slug } }] },
    limit: 1,
    joins: false,
  });
  const doc = docs[0];
  if (!doc) return null;

  const { docs: testimonials } = await payload.find({
    collection: "testimonials",
    where: { project: { equals: doc.id } },
    sort: "_order",
    limit: 1,
    depth: 0,
  });
  return toProject(doc, testimonials[0] && toTestimonial(testimonials[0]));
});

export const getHomepageTestimonials = cache(async (): Promise<Testimonial[]> => {
  const payload = await getClient();
  const { docs } = await payload.find({
    collection: "testimonials",
    where: { showOnHomepage: { equals: true } },
    sort: "_order",
    pagination: false,
    depth: 0,
  });
  return docs.map(toTestimonial);
});

export const getPosts = cache(async (): Promise<BlogPost[]> => {
  const payload = await getClient();
  const { docs } = await payload.find({
    collection: "posts",
    where: published,
    sort: "-publishedDate",
    pagination: false,
  });
  return docs.map(toPost);
});

export const getPostBySlug = cache(async (slug: string): Promise<BlogPost | null> => {
  const payload = await getClient();
  const { docs } = await payload.find({
    collection: "posts",
    where: { and: [published, { slug: { equals: slug } }] },
    limit: 1,
  });
  return docs[0] ? toPost(docs[0]) : null;
});

export const getProfile = cache(async (): Promise<Profile> => {
  const payload = await getClient();
  const doc = await payload.findGlobal({ slug: "profile" });
  return {
    name: doc.name,
    title: doc.title,
    bio: doc.bio,
    email: doc.email,
    phone: doc.phone || undefined,
    location: doc.location || undefined,
    availability: doc.availability || undefined,
    profileImage: mediaUrl(doc.profileImage),
    socials: {
      github: doc.socials?.github || undefined,
      linkedin: doc.socials?.linkedin || undefined,
    },
  };
});

export const getExperience = cache(async (): Promise<ExperienceItem[]> => {
  const payload = await getClient();
  const { docs } = await payload.find({
    collection: "experience",
    sort: "_order",
    pagination: false,
  });
  return docs.map((doc) => ({
    id: doc.id,
    company: doc.company,
    role: doc.role,
    period: doc.period,
    location: doc.location || undefined,
    description: doc.description || undefined,
    responsibilities: texts(doc.responsibilities),
    technologies: doc.technologies ?? [],
  }));
});

export const getEducation = cache(async (): Promise<EducationItem[]> => {
  const payload = await getClient();
  const { docs } = await payload.find({
    collection: "education",
    sort: "_order",
    pagination: false,
  });
  return docs.map((doc) => ({
    id: doc.id,
    degree: doc.degree,
    institution: doc.institution,
    period: doc.period,
    location: doc.location || undefined,
    score: doc.score || undefined,
    description: doc.description || undefined,
  }));
});

export const getAchievements = cache(async (): Promise<Achievement[]> => {
  const payload = await getClient();
  const { docs } = await payload.find({
    collection: "achievements",
    sort: "_order",
    pagination: false,
  });
  return docs.map((doc) => ({
    id: doc.id,
    title: doc.title,
    organization: doc.organization,
    year: doc.year,
    description: doc.description || undefined,
  }));
});

export const getSkills = cache(async (): Promise<SkillCategory[]> => {
  const payload = await getClient();
  const doc = await payload.findGlobal({ slug: "skills" });
  return (doc.categories ?? []).map((category) => ({
    name: category.name,
    skills: category.skills ?? [],
  }));
});
