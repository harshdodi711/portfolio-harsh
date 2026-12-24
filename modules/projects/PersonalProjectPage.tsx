"use client";

import React from "react";
import { CheckCircle2 } from "lucide-react";
import {
  FadeIn,
  StaggerContainer,
  StaggerItem,
} from "@/components/Animations";
import type { Project } from "@/lib/types";

export default function PersonalProjectPage({ project }: { project: Project }) {
  return (
    <>
      {/* Simple Personal Project View */}
      <FadeIn delay={0.1} duration={0.4}>
        <section className="mb-16 ">
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-8">About This Project</h2>
          <div className="p-8 rounded-xl border border-border/40 bg-gradient-to-br from-card/40 to-card/20">
            <p className="text-base text-muted-foreground leading-relaxed">
              {project.description}
            </p>
          </div>
       {project?.notes && (
           <div className="mt-8 p-8 rounded-xl border border-border/40 bg-gradient-to-br from-card/40 to-card/20">
            <p className="text-base text-muted-foreground leading-relaxed">
             {project.notes}
            </p>
          </div>
       )}
        </section>
      </FadeIn>

      {project.highlights.length > 0 && (
        <FadeIn delay={0.15} duration={0.4}>
          <section className="mb-16">
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-8">Key Features</h2>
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

      <FadeIn delay={0.2} duration={0.4}>
        <section className="mb-16">
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-8">Tech Stack</h2>
          <div className="space-y-6">
            <div className="p-6 rounded-xl border border-border/40 bg-gradient-to-br from-card/40 to-card/20">
              <h3 className="text-lg font-semibold text-foreground mb-3">Frontend & Tools</h3>
              <p className="text-base text-muted-foreground leading-relaxed">
                {project.technologies.join(", ")}
              </p>
            </div>

          </div>
        </section>
      </FadeIn>
    </>
  );
}
