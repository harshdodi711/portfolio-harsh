"use client";

import { personalInfo, education, experience, skills, accomplishments } from "@/lib/data";
import { Calendar, Briefcase, GraduationCap, Award, Code2 } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="">
      {/* Hero Section - Minimal */}
      <div className="text-center mb-12 sm:mb-16">
        <p className="text-[10px] font-medium text-muted-foreground uppercase tracking-widest mb-4">About</p>

        <div className="relative inline-block mb-6">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-purple-500/20 rounded-full blur-3xl scale-150"></div>
          <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden border-2 border-background/80 backdrop-blur-sm shadow-xl">
            <img
              src="/profile_linkedin.png"
              alt={personalInfo.name}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-3 font-display tracking-tight">
          {personalInfo.name}
        </h1>

        <p className="text-xs sm:text-sm text-muted-foreground mb-6 max-w-lg mx-auto leading-relaxed">
          {personalInfo.bio}
        </p>

        <div className="flex gap-3 justify-center text-[10px] text-muted-foreground">
          <span>{personalInfo.location}</span>
          <span>•</span>
          <a href={`mailto:${personalInfo.email}`} className="hover:text-foreground transition-colors">
            {personalInfo.email}
          </a>
        </div>
      </div>

      {/* Experience & Education - Minimal */}
      <div className="grid md:grid-cols-2 gap-6 sm:gap-8 mb-12 sm:mb-16">
        {/* Experience */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Briefcase className="w-4 h-4 text-primary" />
            <h2 className="text-sm font-bold text-foreground uppercase tracking-wider">Experience</h2>
          </div>

          <div className="space-y-4">
            {experience.map((job, index) => (
              <div
                key={job.id}
                className="relative pl-4 pb-4 border-l border-border/40 last:pb-0"
              >
                <div className="absolute left-0 top-1.5 w-1.5 h-1.5 bg-primary rounded-full"></div>
                <h3 className="text-xs font-semibold text-foreground mb-0.5">{job.role}</h3>
                <p className="text-[10px] text-primary font-medium mb-1">{job.company}</p>
                <p className="text-[10px] text-muted-foreground flex items-center gap-1 mb-2">
                  <Calendar className="w-2.5 h-2.5" />
                  {job.period}
                </p>
                <p className="text-[10px] sm:text-[11px] text-muted-foreground leading-relaxed line-clamp-3">
                  {job.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Education */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <GraduationCap className="w-4 h-4 text-primary" />
            <h2 className="text-sm font-bold text-foreground uppercase tracking-wider">Education</h2>
          </div>

          <div className="space-y-4">
            {education.map((edu) => (
              <div
                key={edu.id}
                className="relative pl-4 pb-4 border-l border-border/40 last:pb-0"
              >
                <div className="absolute left-0 top-1.5 w-1.5 h-1.5 bg-primary rounded-full"></div>
                <h3 className="text-[11px] font-semibold text-foreground mb-0.5 leading-snug">{edu.degree}</h3>
                <p className="text-[10px] text-foreground mb-1">{edu.institution}</p>
                <div className="flex flex-wrap gap-2 text-[10px] text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-2.5 h-2.5" />
                    {edu.period}
                  </span>
                  {edu.cpga && (
                    <span className="flex items-center gap-1">
                      <Award className="w-2.5 h-2.5" />
                      {edu.cpga}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Skills - Minimal */}
      <div className="mb-12 sm:mb-16">
        <div className="flex items-center gap-2 mb-4">
          <Code2 className="w-4 h-4 text-primary" />
          <h2 className="text-sm font-bold text-foreground uppercase tracking-wider">Skills</h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {Object.entries(skills).slice(0, 4).map(([category, skillList]) => (
            <div key={category} className="space-y-2">
              <h3 className="text-[10px] font-medium text-muted-foreground uppercase">{category}</h3>
              <div className="flex flex-wrap gap-1">
                {skillList.slice(0, 5).map((skill) => (
                  <span
                    key={skill.name}
                    className="text-[9px] px-1.5 py-0.5 bg-primary/10 text-primary rounded font-medium"
                  >
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Achievements - Minimal */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <Award className="w-4 h-4 text-primary" />
          <h2 className="text-sm font-bold text-foreground uppercase tracking-wider">Achievements</h2>
        </div>

        <div className="grid sm:grid-cols-2 gap-3">
          {accomplishments.slice(0, 4).map((accomplishment) => (
            <div
              key={accomplishment.id}
              className="p-3 rounded-lg border border-border/30 bg-card/20 hover:border-primary/40 transition-all"
            >
              <h3 className="text-[11px] font-semibold text-foreground mb-1">{accomplishment.title}</h3>
              <p className="text-[10px] text-muted-foreground">{accomplishment.organization} • {accomplishment.year}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
