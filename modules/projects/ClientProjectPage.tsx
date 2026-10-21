"use client";

import React from "react";
import { CheckCircle2, Star, Quote } from "lucide-react";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/Animations";
import type { Project } from "@/lib/types";

export default function ClientProjectPage({ project }: { project: Project }) {
  return (
    <>
      {/* Business Requirements */}
      {project.businessRequirements.length > 0 && (
        <FadeIn delay={0.1} duration={0.4}>
          <section className="mb-16">
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-8">
              Business Requirements
            </h2>
            <ul className="space-y-2 text-base text-muted-foreground">
              {project.businessRequirements.map((req, index) => (
                <li key={index} className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span>{req}</span>
                </li>
              ))}
            </ul>
          </section>
        </FadeIn>
      )}

      {/* Timeline */}
      {project.timeline && (
        <FadeIn delay={0.15} duration={0.4}>
          <section className="mb-16">
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-8">
              Project Timeline
            </h2>
            <div className="p-6 rounded-xl border border-primary/20 bg-primary/5">
              <p className="text-base text-foreground font-medium">{project.timeline}</p>
            </div>
          </section>
        </FadeIn>
      )}

      {/* Features */}
      {project.highlights.length > 0 && (
        <FadeIn delay={0.2} duration={0.4}>
          <section className="mb-16">
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-8">
              Features
            </h2>

            <StaggerContainer staggerDelay={0.08}>
              <div className="grid sm:grid-cols-2 gap-6">
                {project.highlights.map((highlight, index) => (
                  <StaggerItem key={index}>
                    <div className="flex items-start gap-4 p-6 rounded-xl border border-border/40 bg-gradient-to-br from-card/40 to-card/20 hover:border-primary/50 transition-all">
                      <CheckCircle2 className="w-6 h-6 text-primary shrink-0 mt-0.5" />
                      <p className="text-base text-foreground">{highlight}</p>
                    </div>
                  </StaggerItem>
                ))}
              </div>
            </StaggerContainer>
          </section>
        </FadeIn>
      )}

      {/* Tech Stack */}
      {project.technologies.length > 0 && (
        <FadeIn delay={0.3} duration={0.6}>
          <section className="mb-16">
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-8">
              Tech Stack
            </h2>

            <div className="flex flex-wrap gap-2 mb-6">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="text-sm px-4 py-1.5 rounded-full bg-primary/10 text-primary font-medium border border-primary/20"
                >
                  {tech}
                </span>
              ))}
            </div>
          </section>
        </FadeIn>
      )}

      {/* Outcome */}
      {project.outcome && (
        <FadeIn delay={0.5} duration={0.6}>
          <section className="mb-16">
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-8">
              Outcome
            </h2>

            <div className="p-8 rounded-xl border border-primary/20 bg-primary/5">
              <p className="text-base text-muted-foreground leading-relaxed">
                {project.outcome}
              </p>
            </div>
          </section>
        </FadeIn>
      )}

      {/* Client Testimonial */}
      {project.testimonial && (
        <FadeIn delay={0.7} duration={0.6}>
          <section className="mb-16">
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-8">
              Client Testimonial
            </h2>

            <div className="p-6 sm:p-8 rounded-2xl border-2 border-primary/20 bg-gradient-to-br from-primary/5 to-card/20">
              <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-6">
                <div className="flex-shrink-0 mx-auto sm:mx-0">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-br from-primary/30 via-purple-500/20 to-primary/20 flex items-center justify-center text-foreground font-bold text-xl sm:text-2xl shadow-lg">
                    {project.testimonial.avatar}
                  </div>
                </div>
                <div className="flex-1 w-full">
                  <Quote className="w-8 h-8 text-primary mb-4 opacity-50" />
                  <p className="text-base sm:text-lg text-foreground leading-relaxed mb-6 italic">
                    "{project.testimonial.content}"
                  </p>
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div className="text-center sm:text-left">
                      <p className="text-base font-semibold text-foreground">
                        {project.testimonial.name}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {project.testimonial.role}
                      </p>
                      <p className="text-sm text-primary font-medium">
                        {project.testimonial.company}
                      </p>
                    </div>
                    <div className="flex gap-1">
                      {[...Array(project.testimonial.rating)].map((_, i) => (
                        <Star
                          key={i}
                          className="w-4 h-4 sm:w-5 sm:h-5 fill-primary text-primary"
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </FadeIn>
      )}
    </>
  );
}
