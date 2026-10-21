/**
 * Fills the CMS with the original static portfolio content in scripts/seed-data.
 *
 *   npm run seed            # only runs on an empty database
 *   npm run seed -- --reset # deletes CMS content first, then re-seeds
 *
 * Images are uploaded from /public into the Media collection.
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { getPayload, type CollectionSlug } from "payload";
import type { MongooseAdapter } from "@payloadcms/db-mongodb";

import config from "../payload.config";
import { clientProjects } from "./seed-data/client-projects.js";
import { personalProjects } from "./seed-data/personal-projects.js";
import { blogPosts } from "./seed-data/blog-data";
import {
  accomplishments,
  contactInfo,
  education,
  experience,
  personalInfo,
  skills,
  socialLinks,
  testimonials,
} from "./seed-data/data";

const dirname = path.dirname(fileURLToPath(import.meta.url));
const publicDir = path.resolve(dirname, "../public");

const SEEDED_COLLECTIONS: CollectionSlug[] = [
  "testimonials",
  "projects",
  "posts",
  "experience",
  "education",
  "achievements",
  "media",
];

interface SeedProject {
  id: string;
  title: string;
  description: string;
  image: string;
  technologies: string[];
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
  type: "client" | "personal";
  highlights?: string[];
  notes?: string;
  timeline?: string;
  businessRequirement?: string[];
  outcome?: string;
  testimonial?: {
    name: string;
    role: string;
    company: string;
    avatar: string;
    content: string;
    rating: number;
  };
}

const toTexts = (items: string[] | undefined) =>
  (items ?? []).filter((text) => text.trim()).map((text) => ({ text }));

const capitalize = (value: string) => value.charAt(0).toUpperCase() + value.slice(1);

const payload = await getPayload({ config });
const reset = process.argv.includes("--reset");

// On a fresh database (e.g. Atlas) Mongo creates collections and indexes in the
// background after connecting; writing inside a transaction meanwhile fails with
// a transient WriteConflict ("catalog changes"). Wait for that to finish first.
const db = payload.db as MongooseAdapter;
await Promise.all(
  [
    ...Object.values(db.collections),
    ...Object.values(db.versions),
    db.globals,
  ].map((model) => model.init()),
);

const existing = await payload.count({ collection: "projects" });
if (existing.totalDocs > 0 && !reset) {
  payload.logger.error(
    "The CMS already has projects. Re-run with `npm run seed -- --reset` to wipe CMS content and re-seed.",
  );
  process.exit(1);
}

if (reset) {
  for (const collection of SEEDED_COLLECTIONS) {
    await payload.delete({ collection, where: { id: { exists: true } } });
  }
  payload.logger.info("Cleared existing CMS content.");
}

// Upload each /public image once and reuse its Media id.
const mediaIds = new Map<string, string>();
async function uploadImage(publicPath: string, alt: string) {
  const cached = mediaIds.get(publicPath);
  if (cached) return cached;

  const filePath = path.join(publicDir, publicPath);
  if (!fs.existsSync(filePath)) {
    throw new Error(`Image not found: public${publicPath}`);
  }
  const media = await payload.create({
    collection: "media",
    data: { alt },
    filePath,
  });
  mediaIds.set(publicPath, media.id);
  return media.id;
}

// Projects, in the original display order.
const projectIds = new Map<string, string>();
const allProjects = [...clientProjects, ...personalProjects] as SeedProject[];
for (const project of allProjects) {
  const doc = await payload.create({
    collection: "projects",
    data: {
      _status: "published",
      title: project.title,
      slug: project.id,
      type: project.type,
      featured: project.featured,
      description: project.description,
      image: await uploadImage(project.image, project.title),
      liveUrl: project.liveUrl,
      githubUrl: project.githubUrl,
      technologies: project.technologies,
      highlights: toTexts(project.highlights),
      notes: project.notes,
      timeline: project.timeline,
      businessRequirements: toTexts(project.businessRequirement),
      outcome: project.outcome,
    },
  });
  projectIds.set(project.id, doc.id);

  if (project.testimonial) {
    await payload.create({
      collection: "testimonials",
      data: {
        ...project.testimonial,
        project: doc.id,
        showOnHomepage: false,
      },
    });
  }
}
payload.logger.info(`Seeded ${projectIds.size} projects.`);

for (const testimonial of testimonials) {
  await payload.create({
    collection: "testimonials",
    data: {
      name: testimonial.name,
      role: testimonial.role,
      company: testimonial.company,
      avatar: testimonial.avatar,
      content: testimonial.content,
      rating: testimonial.rating,
      showOnHomepage: true,
    },
  });
}

for (const post of blogPosts) {
  await payload.create({
    collection: "posts",
    draft: !post.published,
    data: {
      _status: post.published ? "published" : "draft",
      title: post.title,
      slug: post.slug,
      excerpt: post.excerpt,
      content: post.content,
      publishedDate: new Date(post.date).toISOString(),
      readTime: post.readTime,
      tags: post.tags,
      coverImageUrl: post.image,
    },
  });
}
payload.logger.info(`Seeded ${blogPosts.length} blog posts.`);

for (const job of experience) {
  await payload.create({
    collection: "experience",
    data: {
      company: job.company,
      role: job.role,
      period: job.period,
      location: job.location,
      description: job.description,
      responsibilities: toTexts(job.responsibilities),
      technologies: job.technologies,
    },
  });
}

for (const edu of education) {
  await payload.create({
    collection: "education",
    data: {
      degree: edu.degree,
      institution: edu.institution,
      period: edu.period,
      location: edu.location,
      score: edu.cgpa ?? edu.percentage,
      description: edu.description,
    },
  });
}

for (const item of accomplishments) {
  await payload.create({
    collection: "achievements",
    data: {
      title: item.title,
      organization: item.organization,
      year: item.year,
      description: item.description,
    },
  });
}

await payload.updateGlobal({
  slug: "profile",
  data: {
    name: personalInfo.name,
    title: personalInfo.title,
    bio: personalInfo.bio,
    email: personalInfo.email,
    phone: personalInfo.phone,
    location: personalInfo.location,
    availability: contactInfo.availability,
    profileImage: await uploadImage(personalInfo.profileImage, personalInfo.name),
    socials: {
      github: socialLinks.github,
      linkedin: socialLinks.linkedin,
    },
  },
});

// The About page used to show only the first 4 categories and 6 skills of each;
// seed exactly what was visible so the page looks the same.
await payload.updateGlobal({
  slug: "skills",
  data: {
    categories: Object.entries(skills)
      .slice(0, 4)
      .map(([name, list]) => ({
        name: capitalize(name),
        skills: list.slice(0, 6).map((skill) => skill.name),
      })),
  },
});

payload.logger.info("Seed complete.");
process.exit(0);
