"use client";

import { personalInfo, socialLinks, projects, contactInfo } from "@/lib/data";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function Home() {
  const featuredProjects = projects.filter((p) => p.featured).slice(0, 3);

  return (
    <div className=" flex items-center justify-center px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-xl mx-auto">
        {/* Hero Section - Ultra Minimal */}
        <div className="text-center space-y-4 sm:space-y-5 mb-12 sm:mb-16">
          <p className="font-bold text-foreground tracking-tight text-left">
            <span>Hi,</span>
            <span className="block text-primary">I am {personalInfo.name}</span>
          </p>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed text-left">
            Software Developer crafting exceptional digital experiences through
            clean code and thoughtful design.
          </p>

          <div className="flex gap-2 justify-center items-center pt-2">
            <Link
              href="/projects"
              className="text-xs text-primary hover:underline"
            >
              View work →
            </Link>
            <span className="text-muted-foreground">•</span>
            <Link
              href="/about"
              className="text-xs text-primary hover:underline"
            >
              About
            </Link>
          </div>
        </div>

        {/* Featured Projects - Minimal */}
        <div className="mb-12 sm:mb-16">
          <p className="text-[10px] font-medium text-muted-foreground uppercase tracking-wider mb-4">
            Featured Projects
          </p>
          <div className="space-y-3">
            {featuredProjects.map((project) => (
              <Link
                key={project.id}
                href={`/projects/${project.id}`}
                className="group block py-3 border-b border-border/30 hover:border-primary/50 transition-all"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <h3 className="text-xs font-semibold text-foreground group-hover:text-primary transition-colors mb-0.5">
                      {project.title}
                    </h3>
                    <p className="text-[10px] text-muted-foreground line-clamp-1">
                      {project.description.slice(0, 60)}...
                    </p>
                  </div>
                  <div className="flex gap-1 shrink-0">
                    {project.technologies.slice(0, 2).map((tech) => (
                      <span
                        key={tech}
                        className="text-[9px] px-1.5 py-0.5 bg-primary/10 text-primary rounded font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        <div className="mb-12 sm:mb-16">
          <p className="text-[10px] font-medium text-muted-foreground uppercase tracking-wider mb-4">
            Clients
          </p>
          <div className="space-y-3">
            Logos of freelance clients
          
          </div>
        </div>
        <div className="mb-12 sm:mb-16">
          <p className="text-[10px] font-medium text-muted-foreground uppercase tracking-wider mb-4">
            Testimonials
          </p>
          <div className="space-y-3">
            Testimonials section
          
          </div>
        </div>

        {/* Contact - Ultra Minimal */}
        <div className="text-center pt-6 border-t border-border/30">
          <div className="flex gap-3 justify-center text-[10px] text-muted-foreground">
            <a
              href={`mailto:${contactInfo.email}`}
              className="hover:text-foreground transition-colors"
            >
              Email
            </a>
            <span>•</span>
            <a
              href={socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground transition-colors"
            >
              GitHub
            </a>
            <span>•</span>
            <a
              href={socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground transition-colors"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
