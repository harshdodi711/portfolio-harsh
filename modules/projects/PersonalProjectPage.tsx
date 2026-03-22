"use client";

import React from "react";
import { CheckCircle2 } from "lucide-react";
import {
  FadeIn,
  StaggerContainer,
  StaggerItem,
} from "@/components/Animations";

export default function PersonalProjectPage({ project }: any) {
  return (
    <>
      {/* Simple Personal Project View */}
      <FadeIn delay={0.1} duration={0.4}>
        <section className="mb-16">
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-8">About This Project</h2>
          <div className="p-8 rounded-xl border border-border/40 bg-gradient-to-br from-card/40 to-card/20">
            <p className="text-base text-muted-foreground leading-relaxed">
              A {project.title.toLowerCase()} built with {project.technologies.slice(0, 3).join(", ")}.
              Focused on clean code, modern design patterns, and best practices.
            </p>
          </div>
        </section>
      </FadeIn>

      {project.highlights && (
        <FadeIn delay={0.15} duration={0.4}>
          <section className="mb-16">
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-8">Key Features</h2>
            <StaggerContainer staggerDelay={0.08}>
              <div className="grid sm:grid-cols-2 gap-6">
                {project.highlights.map((highlight: any, index: any) => (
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
            <div className="p-6 rounded-xl border border-border/40 bg-gradient-to-br from-card/40 to-card/20">
              <h3 className="text-lg font-semibold text-foreground mb-3">Key Features</h3>
              <ul className="space-y-2 text-base text-muted-foreground">
                <li>• Responsive design</li>
                <li>• Modern UI/UX</li>
                <li>• Smooth animations</li>
                <li>• Clean code architecture</li>
              </ul>
            </div>
          </div>
        </section>
      </FadeIn>
    </>
  );
}
