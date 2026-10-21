import type { Metadata } from "next";
import Link from "next/link";
import ProjectCaseStudy from "@/modules/projects/ProjectCaseStudy";
import { getProfile, getProjectBySlug, getProjects } from "@/lib/cms";

interface ProjectPageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  const projects = await getProjects();
  return projects.map((project) => ({ id: project.id }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { id } = await params;
  const [project, profile] = await Promise.all([
    getProjectBySlug(id),
    getProfile(),
  ]);

  if (!project) {
    return { title: "Project Not Found" };
  }

  return {
    title: `${project.title} | ${profile.name}`,
    description: project.description,
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { id } = await params;
  const [project, profile] = await Promise.all([
    getProjectBySlug(id),
    getProfile(),
  ]);

  if (!project) {
    return (
      <div className="min-h-screen px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h1 className="text-2xl font-bold text-foreground mb-4">
          Project not found
        </h1>
        <Link
          href="/projects"
          className="text-base text-primary hover:underline"
        >
          ← Back to Projects
        </Link>
      </div>
    );
  }

  return <ProjectCaseStudy project={project} contactEmail={profile.email} />;
}
