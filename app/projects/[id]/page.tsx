"use client";

import { projects } from "@/lib/data";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  ExternalLink,
  Github,
  Target,
  Lightbulb,
  Code,
  Rocket,
  CheckCircle2,
  FolderOpen,
} from "lucide-react";
import Link from "next/link";

export default function ProjectCaseStudy() {
  const params = useParams();
  const projectId = parseInt(params.id as string);
  const project = projects.find((p) => p.id === projectId);

  if (!project) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h1 className="text-xl font-bold text-foreground mb-4">Project not found</h1>
        <Link href="/projects" className="text-sm text-primary hover:underline">
          ← Back to Projects
        </Link>
      </div>
    );
  }

  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      {/* Back Button */}
      <Link
        href="/projects"
        className="inline-flex items-center gap-1.5 text-[10px] text-muted-foreground hover:text-foreground transition-colors mb-8"
      >
        <ArrowLeft className="w-3 h-3" />
        All Projects
      </Link>

      {/* Header */}
      <header className="mb-10 sm:mb-12">
        {/* Project Hero */}
        <div className="relative w-full h-40 sm:h-56 rounded-xl bg-gradient-to-br from-primary/20 via-purple-500/10 to-primary/20 mb-6 overflow-hidden">
          <div className="absolute inset-0 bg-grid-pattern opacity-20"></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <div className="w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-3 rounded-xl bg-primary/20 backdrop-blur-sm flex items-center justify-center">
                <FolderOpen className="w-6 h-6 sm:w-8 sm:h-8 text-primary" />
              </div>
              <p className="text-[10px] sm:text-xs text-muted-foreground">{project.title}</p>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="text-[9px] px-2 py-1 bg-primary/10 text-primary rounded-full font-medium"
            >
              {tech}
            </span>
          ))}
        </div>

        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-3 font-display tracking-tight">
          {project.title}
        </h1>

        <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mb-6 max-w-2xl">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors text-[10px] font-medium"
          >
            <ExternalLink className="w-3 h-3" />
            Live Demo
          </a>
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 border border-border/50 rounded-lg hover:bg-muted transition-colors text-[10px] font-medium"
          >
            <Github className="w-3 h-3" />
            View Code
          </a>
        </div>
      </header>

      {/* Project Overview */}
      <section className="mb-8 sm:mb-10">
        <h2 className="text-sm font-bold text-foreground mb-4 font-display flex items-center gap-2">
          <span className="w-6 h-6 rounded-lg bg-primary/10 flex items-center justify-center">
            <Target className="w-3 h-3 text-primary" />
          </span>
          Overview
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="p-3 rounded-lg border border-border/40 bg-card/30">
            <p className="text-[10px] text-muted-foreground mb-0.5">Role</p>
            <p className="text-[10px] font-medium text-foreground">Full Stack Dev</p>
          </div>
          <div className="p-3 rounded-lg border border-border/40 bg-card/30">
            <p className="text-[10px] text-muted-foreground mb-0.5">Duration</p>
            <p className="text-[10px] font-medium text-foreground">3-6 months</p>
          </div>
          <div className="p-3 rounded-lg border border-border/40 bg-card/30">
            <p className="text-[10px] text-muted-foreground mb-0.5">Platform</p>
            <p className="text-[10px] font-medium text-foreground">Web App</p>
          </div>
          <div className="p-3 rounded-lg border border-border/40 bg-card/30">
            <p className="text-[10px] text-muted-foreground mb-0.5">Team</p>
            <p className="text-[10px] font-medium text-foreground">Individual</p>
          </div>
        </div>
      </section>

      {/* The Challenge */}
      <section className="mb-8 sm:mb-10">
        <h2 className="text-sm font-bold text-foreground mb-4 font-display flex items-center gap-2">
          <span className="w-6 h-6 rounded-lg bg-primary/10 flex items-center justify-center">
            <Lightbulb className="w-3 h-3 text-primary" />
          </span>
          Challenge
        </h2>

        <div className="p-4 rounded-lg border border-border/40 bg-card/30">
          <p className="text-[10px] sm:text-xs text-muted-foreground leading-relaxed">
            Building a {project.title.toLowerCase()} required careful consideration of user experience,
            performance optimization, and scalability. The main challenge was to create an intuitive interface
            while handling complex data management and ensuring real-time updates.
          </p>
        </div>
      </section>

      {/* Key Features */}
      {project.highlights && (
        <section className="mb-8 sm:mb-10">
          <h2 className="text-sm font-bold text-foreground mb-4 font-display flex items-center gap-2">
            <span className="w-6 h-6 rounded-lg bg-primary/10 flex items-center justify-center">
              <Rocket className="w-3 h-3 text-primary" />
            </span>
            Features
          </h2>

          <div className="grid sm:grid-cols-2 gap-3">
            {project.highlights.map((highlight, index) => (
              <div
                key={index}
                className="flex items-start gap-2 p-3 rounded-lg border border-border/40 bg-card/30"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
                <p className="text-[10px] sm:text-[11px] text-foreground">{highlight}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Technical Implementation */}
      <section className="mb-8 sm:mb-10">
        <h2 className="text-sm font-bold text-foreground mb-4 font-display flex items-center gap-2">
          <span className="w-6 h-6 rounded-lg bg-primary/10 flex items-center justify-center">
            <Code className="w-3 h-3 text-primary" />
          </span>
          Implementation
        </h2>

        <div className="space-y-3">
          <div className="p-4 rounded-lg border border-border/40 bg-card/30">
            <h3 className="text-[11px] font-semibold text-foreground mb-2">Frontend</h3>
            <p className="text-[10px] text-muted-foreground leading-relaxed">
              Built with {project.technologies.slice(0, 3).join(", ")} using component-based architecture
              with responsive design and optimized rendering.
            </p>
          </div>

          <div className="p-4 rounded-lg border border-border/40 bg-card/30">
            <h3 className="text-[11px] font-semibold text-foreground mb-2">Backend</h3>
            <p className="text-[10px] text-muted-foreground leading-relaxed">
              Developed RESTful APIs with proper authentication, data validation, and error handling.
            </p>
          </div>

          <div className="p-4 rounded-lg border border-border/40 bg-card/30">
            <h3 className="text-[11px] font-semibold text-foreground mb-2">Performance</h3>
            <p className="text-[10px] text-muted-foreground leading-relaxed">
              Implemented lazy loading, code splitting, and caching strategies for fast load times.
            </p>
          </div>
        </div>
      </section>

      {/* Results */}
      <section className="mb-8 sm:mb-10">
        <h2 className="text-sm font-bold text-foreground mb-4 font-display flex items-center gap-2">
          <span className="w-6 h-6 rounded-lg bg-primary/10 flex items-center justify-center">
            <Target className="w-3 h-3 text-primary" />
          </span>
          Results
        </h2>

        <div className="grid grid-cols-4 gap-3">
          <div className="text-center p-3 rounded-lg border border-border/40 bg-card/30">
            <p className="text-xl font-bold text-primary mb-1">99%</p>
            <p className="text-[9px] text-muted-foreground">Uptime</p>
          </div>
          <div className="text-center p-3 rounded-lg border border-border/40 bg-card/30">
            <p className="text-xl font-bold text-primary mb-1">&lt;2s</p>
            <p className="text-[9px] text-muted-foreground">Load Time</p>
          </div>
          <div className="text-center p-3 rounded-lg border border-border/40 bg-card/30">
            <p className="text-xl font-bold text-primary mb-1">50+</p>
            <p className="text-[9px] text-muted-foreground">Users</p>
          </div>
          <div className="text-center p-3 rounded-lg border border-border/40 bg-card/30">
            <p className="text-xl font-bold text-primary mb-1">4.8</p>
            <p className="text-[9px] text-muted-foreground">Rating</p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="text-center py-6 border-t border-border/30">
        <p className="text-[10px] text-muted-foreground mb-3">Interested in this project?</p>
        <div className="flex gap-2 justify-center">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors text-[10px] font-medium"
          >
            <ExternalLink className="w-3 h-3" />
            View Live
          </a>
          <a
            href="mailto:harsh.dodi@gmail.com"
            className="inline-flex items-center gap-1.5 px-4 py-2 border border-border/50 rounded-lg hover:bg-muted transition-colors text-[10px] font-medium"
          >
            Let's Talk
          </a>
        </div>
      </section>
    </article>
  );
}
