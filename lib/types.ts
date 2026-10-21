// Plain view models passed from server pages to client components.
// Built from CMS documents in lib/cms.ts.

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
  content: string;
  rating: number;
}

export interface Project {
  id: string; // the project's slug, used in /projects/[id]
  title: string;
  description: string;
  image: string;
  technologies: string[];
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
  type: "client" | "personal";
  highlights: string[];
  notes?: string;
  timeline?: string;
  businessRequirements: string[];
  outcome?: string;
  testimonial?: Testimonial;
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  readTime: string;
  tags: string[];
  image: string;
}

export interface Profile {
  name: string;
  title: string;
  bio: string;
  email: string;
  phone?: string;
  location?: string;
  availability?: string;
  profileImage?: string;
  socials: {
    github?: string;
    linkedin?: string;
  };
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  location?: string;
  description?: string;
  responsibilities: string[];
  technologies: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  location?: string;
  score?: string;
  description?: string;
}

export interface Achievement {
  id: string;
  title: string;
  organization: string;
  year: string;
  description?: string;
}

export interface SkillCategory {
  name: string;
  skills: string[];
}
