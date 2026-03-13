"use client";

import { personalInfo, education, experience, skills, accomplishments } from "@/lib/data";
import { Calendar, Briefcase, GraduationCap, Award } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="flex items-center justify-center px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-xl mx-auto">
        {/* Hero Section - Ultra Minimal */}
        <div className="text-left space-y-4 sm:space-y-5 mb-12 sm:mb-16">
          <p className="font-bold text-xl sm:text-2xl lg:text-3xl text-foreground tracking-tight">
            <span>About</span>
            <span className="block text-primary">Me</span>
          </p>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            {personalInfo.bio}
          </p>
          <div className="flex gap-2 text-xs text-muted-foreground">
            <span>{personalInfo.location}</span>
            <span>•</span>
            <a href={`mailto:${personalInfo.email}`} className="hover:text-foreground transition-colors">
              {personalInfo.email}
            </a>
          </div>
        </div>

        {/* Experience - Ultra Minimal */}
        <div className="mb-12 sm:mb-16">
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-4">
            Experience
          </p>
          <div className="space-y-4">
            {experience.map((job) => (
              <div
                key={job.id}
                className="group relative pl-6 pb-6 last:pb-0 border-l-2 border-border/20 hover:border-primary/40 transition-all"
              >
                {/* Timeline Dot */}
                <div className="absolute left-0 top-1.5 w-2 h-2 bg-primary rounded-full transform -translate-x-1/2 group-hover:scale-125 transition-transform"></div>

                {/* Content */}
                <div className="space-y-2">
                  <div>
                    <h3 className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
                      {job.role}
                    </h3>
                    <p className="text-xs text-primary font-medium">{job.company}</p>
                  </div>

                  <div className="flex items-center gap-2 text-[10px] text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {job.period}
                    </span>
                    <span>•</span>
                    <span>{job.location}</span>
                  </div>

                  <p className="text-xs text-muted-foreground leading-relaxed line-clamp-3">
                    {job.description}
                  </p>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {job.technologies.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="text-[9px] px-1.5 py-0.5 bg-primary/5 text-primary rounded-md font-medium border border-primary/10"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Education - Ultra Minimal */}
        <div className="mb-12 sm:mb-16">
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-4">
            Education
          </p>
          <div className="space-y-4">
            {education.map((edu) => (
              <div
                key={edu.id}
                className="group relative pl-6 pb-6 last:pb-0 border-l-2 border-border/20 hover:border-primary/40 transition-all"
              >
                {/* Timeline Dot */}
                <div className="absolute left-0 top-1.5 w-2 h-2 bg-primary rounded-full transform -translate-x-1/2 group-hover:scale-125 transition-transform"></div>

                {/* Content */}
                <div className="space-y-1.5">
                  <div>
                    <h3 className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors leading-snug">
                      {edu.degree}
                    </h3>
                    <p className="text-xs text-foreground font-medium">{edu.institution}</p>
                  </div>

                  <div className="flex items-center gap-2 text-[10px] text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {edu.period}
                    </span>
                    <span>•</span>
                    <span>{edu.location}</span>
                  </div>

                  {(edu.cpga || edu.percentage) && (
                    <div className="inline-flex items-center gap-1 text-[10px] text-primary font-medium bg-primary/5 px-2 py-0.5 rounded-md border border-primary/10">
                      <Award className="w-2.5 h-2.5" />
                      {edu.cpga || edu.percentage}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Skills - Ultra Minimal */}
        <div className="mb-12 sm:mb-16">
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-4">
            Skills
          </p>
          <div className="flex flex-wrap gap-1.5">
            {Object.entries(skills).slice(0, 4).flatMap(([category, skillList]) =>
              skillList.slice(0, 5).map((skill) => (
                <span
                  key={skill.name}
                  className="text-[10px] px-2 py-1 bg-primary/10 text-primary rounded-md font-medium"
                >
                  {skill.name}
                </span>
              ))
            )}
          </div>
        </div>

        {/* Achievements - Ultra Minimal */}
        <div className="mb-12 sm:mb-16">
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-4">
            Achievements
          </p>
          <div className="space-y-3">
            {accomplishments.slice(0, 4).map((accomplishment) => (
              <div
                key={accomplishment.id}
                className="text-left"
              >
                <p className="text-xs font-semibold text-foreground">{accomplishment.title}</p>
                <p className="text-[10px] text-muted-foreground">{accomplishment.organization} • {accomplishment.year}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
