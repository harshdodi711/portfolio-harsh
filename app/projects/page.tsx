"use client";

import { projects } from "@/lib/data";
import { ExternalLink, Github, ArrowRight, FolderOpen } from "lucide-react";
import Link from "next/link";

export default function ProjectsPage() {
  const featuredProjects = projects.filter(p => p.featured);
  const otherProjects = projects.filter(p => !p.featured);

  return (
    <div className="">
      {/* Header - Minimal */}
      <header className="text-center mb-12 sm:mb-16">
        <p className="text-[10px] font-medium text-muted-foreground uppercase tracking-widest mb-3">Portfolio</p>
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-3 font-display">
          Selected Work
        </h1>
        <p className="text-xs sm:text-sm text-muted-foreground max-w-md mx-auto">
          A collection of projects showcasing full-stack development, real-time systems, and innovative solutions.
        </p>
      </header>

      {/* Featured Projects */}
      <section className="mb-12 sm:mb-16">
        <p className="text-[10px] font-medium text-muted-foreground uppercase tracking-wider mb-4">Featured</p>
        <div className="space-y-5">
          {featuredProjects.map((project) => (
            <div
              key={project.id}
              className="group relative overflow-hidden rounded-xl border border-border/40 bg-card/20 hover:border-primary/50 transition-all"
            >
              <div className="p-5 sm:p-6">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {project.technologies.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="text-[9px] px-2 py-0.5 bg-primary/10 text-primary rounded-md font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 4 && (
                        <span className="text-[9px] px-2 py-0.5 bg-muted text-muted-foreground rounded-md">
                          +{project.technologies.length - 4}
                        </span>
                      )}
                    </div>

                    <Link href={`/projects/${project.id}`}>
                      <h2 className="text-base sm:text-lg font-bold text-foreground mb-2 font-display group-hover:text-primary transition-colors">
                        {project.title}
                      </h2>
                    </Link>

                    <p className="text-xs text-muted-foreground leading-relaxed mb-3 line-clamp-2 max-w-xl">
                      {project.description}
                    </p>

                    {project.highlights && (
                      <ul className="hidden sm:block space-y-1 mb-3">
                        {project.highlights.slice(0, 2).map((highlight, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-[10px] text-muted-foreground">
                            <span className="text-primary mt-0.5">•</span>
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    <Link
                      href={`/projects/${project.id}`}
                      className="inline-flex items-center gap-1.5 text-[10px] text-muted-foreground hover:text-primary transition-colors"
                    >
                      <span className="font-medium group-hover:underline">View case study</span>
                      <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                    </Link>
                  </div>

                  <div className="flex sm:flex-col gap-2 shrink-0">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors text-[10px] font-medium"
                    >
                      <ExternalLink className="w-3 h-3" />
                      Live
                    </a>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 px-4 py-2 border border-border/50 rounded-lg hover:bg-muted transition-colors text-[10px] font-medium"
                    >
                      <Github className="w-3 h-3" />
                      Code
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Other Projects */}
      {otherProjects.length > 0 && (
        <section>
          <p className="text-[10px] font-medium text-muted-foreground uppercase tracking-wider mb-4">More</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {otherProjects.map((project) => (
              <div
                key={project.id}
                className="group p-4 rounded-lg border border-border/30 bg-card/20 hover:border-primary/50 hover:bg-card/40 transition-all"
              >
                <div className="flex items-start justify-between gap-2 mb-2">
                  <Link href={`/projects/${project.id}`} className="p-1.5 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                    <FolderOpen className="w-3.5 h-3.5 text-primary" />
                  </Link>
                  <div className="flex gap-1">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-1 rounded hover:bg-muted transition-colors"
                    >
                      <ExternalLink className="w-3 h-3 text-muted-foreground hover:text-foreground" />
                    </a>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-1 rounded hover:bg-muted transition-colors"
                    >
                      <Github className="w-3 h-3 text-muted-foreground hover:text-foreground" />
                    </a>
                  </div>
                </div>

                <Link href={`/projects/${project.id}`}>
                  <h3 className="text-xs font-semibold text-foreground mb-1.5 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                </Link>

                <p className="text-[10px] text-muted-foreground line-clamp-2 leading-relaxed mb-2">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-1">
                  {project.technologies.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="text-[8px] px-1.5 py-0.5 bg-primary/10 text-primary rounded font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 3 && (
                    <span className="text-[8px] px-1.5 py-0.5 bg-muted text-muted-foreground rounded">
                      +{project.technologies.length - 3}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
