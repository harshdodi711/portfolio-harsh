"use client";

import { personalInfo, socialLinks, projects, contactInfo, testimonials } from "@/lib/data";
import { ArrowRight, Star } from "lucide-react";
import Link from "next/link";

export default function Home() {
  const featuredProjects = projects.filter((p) => p.featured).slice(0, 3);

  return (
    <div className=" flex items-center justify-center px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-xl mx-auto">
        {/* Hero Section - Ultra Minimal */}
        <div className="text-center space-y-4 sm:space-y-5 mb-12 sm:mb-16">
          <p className="font-bold text-xl sm:text-2xl lg:text-3xl text-foreground tracking-tight text-left">
            <span>Hi,</span>
            <span className="block text-primary">I am {personalInfo.name}</span>
          </p>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed text-left">
            Software Developer crafting exceptional digital experiences through
            clean code and thoughtful design.
          </p>

          <div className="flex gap-2 justify-center items-center pt-2">
            <Link
              href="/projects"
              className="text-sm sm:text-base text-primary hover:underline"
            >
              View work →
            </Link>
            <span className="text-muted-foreground">•</span>
            <Link
              href="/about"
              className="text-sm sm:text-base text-primary hover:underline"
            >
              About
            </Link>
          </div>
        </div>

        {/* Featured Projects - Card Grid */}
        <div className="mb-12 sm:mb-16">
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-4">
            Featured Projects
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-1 gap-4">
            {featuredProjects.map((project) => (
              <Link
                key={project.id}
                href={`/projects/${project.id}`}
                className="group block overflow-hidden rounded-xl border border-border/40 bg-card/20 hover:border-primary/50 transition-all"
              >
                {/* Project Image */}
                <div className="aspect-video w-full bg-gradient-to-br from-primary/20 via-purple-500/10 to-primary/20 relative overflow-hidden">
                  <div className="absolute inset-0 bg-grid-pattern opacity-20"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-12 h-12 rounded-xl bg-primary/20 backdrop-blur-sm flex items-center justify-center group-hover:scale-110 transition-transform">
                      <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Project Content */}
                <div className="p-4">
        
                  <h3 className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors mb-1.5 line-clamp-1">
                    {project.title}
                  </h3>

                  <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
                    {project.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Testimonials - Clean Grid */}
        <div className="mb-12 sm:mb-16">
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-4">
            Testimonials
          </p>

          <div className="grid sm:grid-cols-2 gap-3">
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.id}
                className="p-4 rounded-lg border border-border/30 bg-card/20 hover:border-primary/40 transition-all"
              >
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary/20 to-purple-500/20 flex items-center justify-center text-foreground font-semibold text-[10px]">
                    {testimonial.avatar}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[10px] font-semibold text-foreground truncate">{testimonial.name}</p>
                    <p className="text-[9px] text-muted-foreground truncate">{testimonial.company}</p>
                  </div>
                  <div className="flex gap-0.5">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-2.5 h-2.5 fill-primary text-primary" />
                    ))}
                  </div>
                </div>
                <p className="text-[10px] text-muted-foreground line-clamp-2 leading-relaxed">
                  "{testimonial.content}"
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Contact - Ultra Minimal */}
        <div className="text-center pt-6 border-t border-border/30">
          <div className="flex gap-3 justify-center text-xs text-muted-foreground">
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
