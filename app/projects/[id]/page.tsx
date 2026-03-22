"use client";

import { useParams } from "next/navigation";
import { ArrowLeft, ExternalLink } from "lucide-react";
import Link from "next/link";
import { FadeIn } from "@/components/Animations";
import { getProjectById } from "@/lib/projects";
import PersonalProjectPage from "@/modules/projects/PersonalProjectPage";
import ClientProjectPage from "@/modules/projects/ClientProjectPage";

export default function ProjectCaseStudy() {
  const params = useParams();
  const projectId = params.id as string;
  const project = getProjectById(projectId);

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

  return (
    <article className="">
      <div className="">
        {/* Back Button */}
        <FadeIn duration={0.4}>
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-base text-muted-foreground hover:text-foreground transition-colors mb-8"
          >
            <ArrowLeft className="w-5 h-5" />
            All Projects
          </Link>
        </FadeIn>

        {/* Header */}
        <FadeIn delay={0.05} duration={0.4}>
          <header className="mb-16">
            {/* Project Hero Image */}
            <div className="relative w-full h-64 sm:h-80 lg:h-96 rounded-2xl overflow-hidden mb-8">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent"></div>
            </div>

            <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">
              {project.title}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 ml-4 text-primary"
                >
                  <ExternalLink className="w-5 h-5" />
                </a>
              )}
            </h1>

            <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed mb-8 max-w-3xl">
              {project.description}
            </p>
          </header>
        </FadeIn>

        {/* Project-specific content */}
        {project.type === "personal" ? (
          <PersonalProjectPage project={project} />
        ) : (
          <ClientProjectPage project={project} />
        )}

        {/* CTA */}
        <FadeIn delay={project.type === "personal" ? 0.5 : 0.8} duration={0.6}>
          <section className="text-center py-16 border-t border-border/30">
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">
              {project.type === "client"
                ? "Ready to Transform Your Business?"
                : "Want to Collaborate?"}
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              {project.type === "client"
                ? "Let's discuss how we can build a custom solution that delivers real business results for your organization."
                : "I'm always open to interesting projects and collaborations. Let's build something amazing together."}
            </p>
            <div className="flex gap-4 justify-center flex-wrap">
              <a
                href={`mailto:harsh.dodi@gmail.com?subject=${project.type === "client" ? "Business" : "Project"} Inquiry: ${project.title}`}
                className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground rounded-xl hover:bg-primary/90 hover:shadow-lg hover:scale-105 transition-all font-semibold"
              >
                {project.type === "client"
                  ? "Schedule Consultation"
                  : "Let's Talk"}
              </a>
              {/* {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-8 py-4 border-2 border-border rounded-xl hover:border-primary/50 hover:bg-muted/50 transition-all font-semibold"
                >
                  <ExternalLink className="w-5 h-5" />
                  View {project.type === "client" ? "Live Demo" : "Project"}
                </a>
              )} */}
            </div>
          </section>
        </FadeIn>
      </div>
    </article>
  );
}
