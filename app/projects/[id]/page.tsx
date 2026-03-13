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
    <article className="">
      {/* Back Button */}
      <Link
        href="/projects"
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8"
      >
        <ArrowLeft className="w-4 h-4" />
        All Projects
      </Link>

      {/* Header */}
      <header className="mb-12 sm:mb-16">
        {/* Project Hero */}
        <div className="relative w-full h-48 sm:h-64 lg:h-72 rounded-xl bg-gradient-to-br from-primary/20 via-purple-500/10 to-primary/20 mb-6 overflow-hidden">
          <div className="absolute inset-0 bg-grid-pattern opacity-20"></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <div className="w-16 h-16 sm:w-20 sm:h-20 mx-auto mb-4 rounded-xl bg-primary/20 backdrop-blur-sm flex items-center justify-center">
                <FolderOpen className="w-8 h-8 sm:w-10 sm:h-10 text-primary" />
              </div>
              <p className="text-xs sm:text-sm text-muted-foreground font-medium">{project.title}</p>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-4">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="text-xs px-3 py-1 bg-primary/10 text-primary rounded-full font-medium"
            >
              {tech}
            </span>
          ))}
        </div>

        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4 font-display tracking-tight">
          {project.title}
        </h1>

        <p className="text-base sm:text-lg text-muted-foreground leading-relaxed mb-6 max-w-3xl">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-3">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors text-sm font-medium"
          >
            <ExternalLink className="w-4 h-4" />
            Live Demo
          </a>
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 border border-border/50 rounded-lg hover:bg-muted transition-colors text-sm font-medium"
          >
            <Github className="w-4 h-4" />
            View Code
          </a>
        </div>
      </header>

      {/* Project Overview */}
      <section className="mb-10 sm:mb-12">
        <h2 className="text-base font-bold text-foreground mb-5 font-display flex items-center gap-2">
          <span className="w-7 h-7 rounded-lg bg-primary/10 flex items-center justify-center">
            <Target className="w-4 h-4 text-primary" />
          </span>
          Overview
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="p-4 rounded-lg border border-border/40 bg-card/30">
            <p className="text-sm text-muted-foreground mb-1">Role</p>
            <p className="text-sm font-medium text-foreground">Full Stack Dev</p>
          </div>
          <div className="p-4 rounded-lg border border-border/40 bg-card/30">
            <p className="text-sm text-muted-foreground mb-1">Duration</p>
            <p className="text-sm font-medium text-foreground">3-6 months</p>
          </div>
          <div className="p-4 rounded-lg border border-border/40 bg-card/30">
            <p className="text-sm text-muted-foreground mb-1">Platform</p>
            <p className="text-sm font-medium text-foreground">Web App</p>
          </div>
          <div className="p-4 rounded-lg border border-border/40 bg-card/30">
            <p className="text-sm text-muted-foreground mb-1">Team</p>
            <p className="text-sm font-medium text-foreground">Individual</p>
          </div>
        </div>
      </section>

      {/* The Challenge */}
      <section className="mb-10 sm:mb-12">
        <h2 className="text-base font-bold text-foreground mb-5 font-display flex items-center gap-2">
          <span className="w-7 h-7 rounded-lg bg-primary/10 flex items-center justify-center">
            <Lightbulb className="w-4 h-4 text-primary" />
          </span>
          Challenge
        </h2>

        <div className="p-5 rounded-lg border border-border/40 bg-card/30">
          <p className="text-sm text-muted-foreground leading-relaxed">
            Building a {project.title.toLowerCase()} required careful consideration of user experience,
            performance optimization, and scalability. The main challenge was to create an intuitive interface
            while handling complex data management and ensuring real-time updates.
          </p>
        </div>
      </section>

      {/* Key Features */}
      {project.highlights && (
        <section className="mb-10 sm:mb-12">
          <h2 className="text-base font-bold text-foreground mb-5 font-display flex items-center gap-2">
            <span className="w-7 h-7 rounded-lg bg-primary/10 flex items-center justify-center">
              <Rocket className="w-4 h-4 text-primary" />
            </span>
            Features
          </h2>

          <div className="grid sm:grid-cols-2 gap-4">
            {project.highlights.map((highlight, index) => (
              <div
                key={index}
                className="flex items-start gap-3 p-4 rounded-lg border border-border/40 bg-card/30"
              >
                <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <p className="text-sm text-foreground">{highlight}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Technical Implementation */}
      <section className="mb-10 sm:mb-12">
        <h2 className="text-base font-bold text-foreground mb-5 font-display flex items-center gap-2">
          <span className="w-7 h-7 rounded-lg bg-primary/10 flex items-center justify-center">
            <Code className="w-4 h-4 text-primary" />
          </span>
          Implementation
        </h2>

        <div className="space-y-4">
          <div className="p-5 rounded-lg border border-border/40 bg-card/30">
            <h3 className="text-sm font-semibold text-foreground mb-2">Frontend</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Built with {project.technologies.slice(0, 3).join(", ")} using component-based architecture
              with responsive design and optimized rendering.
            </p>
          </div>

          <div className="p-5 rounded-lg border border-border/40 bg-card/30">
            <h3 className="text-sm font-semibold text-foreground mb-2">Backend</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Developed RESTful APIs with proper authentication, data validation, and error handling.
            </p>
          </div>

          <div className="p-5 rounded-lg border border-border/40 bg-card/30">
            <h3 className="text-sm font-semibold text-foreground mb-2">Performance</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Implemented lazy loading, code splitting, and caching strategies for fast load times.
            </p>
          </div>
        </div>
      </section>

      {/* Results */}
      <section className="mb-10 sm:mb-12">
        <h2 className="text-base font-bold text-foreground mb-5 font-display flex items-center gap-2">
          <span className="w-7 h-7 rounded-lg bg-primary/10 flex items-center justify-center">
            <Target className="w-4 h-4 text-primary" />
          </span>
          Results
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="text-center p-4 rounded-lg border border-border/40 bg-card/30">
            <p className="text-2xl font-bold text-primary mb-1">99%</p>
            <p className="text-sm text-muted-foreground">Uptime</p>
          </div>
          <div className="text-center p-4 rounded-lg border border-border/40 bg-card/30">
            <p className="text-2xl font-bold text-primary mb-1">&lt;2s</p>
            <p className="text-sm text-muted-foreground">Load Time</p>
          </div>
          <div className="text-center p-4 rounded-lg border border-border/40 bg-card/30">
            <p className="text-2xl font-bold text-primary mb-1">50+</p>
            <p className="text-sm text-muted-foreground">Users</p>
          </div>
          <div className="text-center p-4 rounded-lg border border-border/40 bg-card/30">
            <p className="text-2xl font-bold text-primary mb-1">4.8</p>
            <p className="text-sm text-muted-foreground">Rating</p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="text-center py-8 border-t border-border/30">
        <p className="text-sm text-muted-foreground mb-4">Interested in this project?</p>
        <div className="flex gap-3 justify-center">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors text-sm font-medium"
          >
            <ExternalLink className="w-4 h-4" />
            View Live
          </a>
          <a
            href="mailto:harsh.dodi@gmail.com"
            className="inline-flex items-center gap-2 px-6 py-3 border border-border/50 rounded-lg hover:bg-muted transition-colors text-sm font-medium"
          >
            Let's Talk
          </a>
        </div>
      </section>
    </article>
  );
}
