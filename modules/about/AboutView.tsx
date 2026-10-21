"use client";

import type {
  Achievement,
  EducationItem,
  ExperienceItem,
  Profile,
  SkillCategory,
} from "@/lib/types";
import { Calendar, Award, MapPin, ArrowUpRight } from "lucide-react";
import {
  FadeIn,
  FadeInLeft,
  StaggerContainer,
  StaggerItem,
  ScaleIn,
} from "@/components/Animations";
import { useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

interface AboutViewProps {
  profile: Profile;
  experience: ExperienceItem[];
  education: EducationItem[];
  skills: SkillCategory[];
  accomplishments: Achievement[];
}

export default function AboutView({
  profile,
  experience,
  education,
  skills,
  accomplishments,
}: AboutViewProps) {
  return (
    <div className="min-h-screen px-4 sm:px-6 lg:px-8 py-20">
      <div className="max-w-4xl mx-auto">
        {/* Hero Section */}
        <FadeIn duration={0.5}>
          <div className="mb-20">
            <div className="flex flex-col md:flex-row items-center md:items-center gap-8 md:gap-12">
              {/* Content - Left on desktop */}
              <div className="flex-1 order-2 md:order-1 text-center md:text-left space-y-6">
                <h1 className="text-4xl sm:text-5xl font-bold text-foreground ">
                  The <span className="text-primary">Story</span>
                </h1>

                <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed max-w-3xl ">
                  {profile.bio}
                </p>

                <div className="flex flex-wrap gap-6 text-sm text-muted-foreground justify-center md:justify-start">
                  {profile.location && (
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4" />
                      <span>{profile.location}</span>
                    </div>
                  )}
                  <div className="flex items-center gap-2">
                    <a
                      href={`mailto:${profile.email}`}
                      className="hover:text-foreground transition-colors"
                    >
                      {profile.email}
                    </a>
                  </div>
                </div>

                {/* <Link href="https://drive.google.com/drive/folders/12mgpED1xGtnaMyKEeOLe1RkMUHQrJ59D?usp=drive_link" target="_blank" className="">
                <Button className="cursor-pointer">
                  <ArrowUpRight/>
                  Get My Resume</Button>
                </Link> */}
              </div>

              {/* Profile Image - Right on desktop */}
              <div className="w-48 h-56 md:w-64 md:h-96 lg:w-72 lg:h-auto rounded-2xl overflow-hidden ring-4 ring-primary/20 ring-offset-4 ring-offset-background flex-shrink-0 order-1 md:order-2">
                <img
                  src={profile.profileImage || "/me.png"}
                  alt={profile.name}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </FadeIn>

        {/* Experience */}
        <FadeIn delay={0.1} duration={0.4}>
          <div className="mb-20">
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-10">
              Experience
            </h2>
            <StaggerContainer staggerDelay={0.08}>
              <div className="space-y-8">
                {experience.map((job, index) => (
                  <TimelineItem key={job.id} index={index}>
                    <div className="group">
                      {/* Content */}
                      <div className="space-y-4">
                        <div>
                          <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors mb-1">
                            {job.role}
                          </h3>
                          <p className="text-base text-primary font-semibold">
                            {job.company}
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                          <span className="flex items-center gap-2">
                            <Calendar className="w-4 h-4" />
                            {job.period}
                          </span>
                          <span className="flex items-center gap-2">
                            <MapPin className="w-4 h-4" />
                            {job.location}
                          </span>
                        </div>

                        <p className="text-base text-muted-foreground leading-relaxed">
                          {job.description}
                        </p>

                        {job.responsibilities.map((item, index) => {
                          return (
                            <p
                              className="text-base text-muted-foreground leading-relaxed"
                              key={index}
                            >
                              {item}
                            </p>
                          );
                        })}

                        {/* Technologies */}
                        <div className="flex flex-wrap gap-2 pt-1">
                          {job.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="text-xs px-3 py-1.5 bg-primary/10 text-primary rounded-lg font-medium"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </TimelineItem>
                ))}
              </div>
            </StaggerContainer>
          </div>
        </FadeIn>

        {/* Education */}
        <FadeIn delay={0.2} duration={0.4}>
          <div className="mb-20">
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-10">
              Education
            </h2>
            <StaggerContainer staggerDelay={0.08}>
              <div className="space-y-8">
                {education.map((edu, index) => (
                  <TimelineItem key={edu.id} index={index}>
                    <div className="group">
                      {/* Content */}
                      <div className="space-y-3">
                        <div>
                          <h3 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors leading-snug mb-1">
                            {edu.degree}
                          </h3>
                          <p className="text-base text-foreground font-semibold">
                            {edu.institution}
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                          <span className="flex items-center gap-2">
                            <Calendar className="w-4 h-4" />
                            {edu.period}
                          </span>
                          <span className="flex items-center gap-2">
                            <MapPin className="w-4 h-4" />
                            {edu.location}
                          </span>
                        </div>

                        {edu.score && (
                          <div className="inline-flex items-center gap-2 text-sm text-primary font-semibold bg-primary/10 px-4 py-2 rounded-lg">
                            <Award className="w-4 h-4" />
                            {edu.score}
                          </div>
                        )}
                      </div>
                    </div>
                  </TimelineItem>
                ))}
              </div>
            </StaggerContainer>
          </div>
        </FadeIn>

        {/* Skills */}
        <FadeIn delay={0.3} duration={0.4}>
          <div className="mb-20">
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-10">
              Skills
            </h2>
            <StaggerContainer staggerDelay={0.05}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {skills.map((category) => (
                  <StaggerItem key={category.name}>
                    <div>
                      <h3 className="text-sm font-semibold text-foreground uppercase tracking-wide mb-4">
                        {category.name}
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {category.skills.map((skill) => (
                          <span
                            key={skill}
                            className="text-sm px-3 py-1.5 bg-primary/10 text-primary rounded-lg font-medium"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </StaggerItem>
                ))}
              </div>
            </StaggerContainer>
          </div>
        </FadeIn>

        {/* Achievements */}
        <FadeIn delay={0.4} duration={0.4}>
          <div className="mb-20">
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-10">
              Achievements
            </h2>
            <StaggerContainer staggerDelay={0.1}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {accomplishments.map((accomplishment) => (
                  <StaggerItem key={accomplishment.id}>
                    <div className="p-6 rounded-xl border border-border/30 bg-gradient-to-br from-card/40 to-card/20 hover:border-primary/50 transition-all hover:shadow-lg">
                      <div className="flex items-start gap-3 mb-2">
                        <Award className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                        <div>
                          <p className="text-base font-semibold text-foreground mb-1">
                            {accomplishment.title}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {accomplishment.organization} •{" "}
                            {accomplishment.year}
                          </p>
                        </div>
                      </div>
                    </div>
                  </StaggerItem>
                ))}
              </div>
            </StaggerContainer>
          </div>
        </FadeIn>
      </div>
    </div>
  );
}

// Timeline Item Component with Progress Line
function TimelineItem({
  children,
  index,
}: {
  children: React.ReactNode;
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: false, amount: 0.5 });
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (isInView) {
      setProgress(1);
    }
  }, [isInView]);

  return (
    <div ref={ref} className="relative pb-8">
      {/* Progress Line */}
      <div className="absolute left-2 top-5 bottom-0 w-[2px] -translate-x-1/2 bg-border/20">
        <div
          className="absolute top-0 left-0 w-full bg-primary transition-all duration-700"
          style={{ height: `${progress * 100}%` }}
        />
      </div>

      {/* Timeline Dot */}
      <div className="absolute left-2 top-0 w-4 h-4 -translate-x-1/2 rounded-full bg-primary z-20"></div>

      {/* Content */}
      <div className="group relative pl-10">{children}</div>
    </div>
  );
}
