"use client";

import { Badge } from "@/components/ui/badge";
import { skills } from "@/lib/data";
import {
  Code,
  Server,
  Wrench,
  Palette,
  Database,
  Cloud,
  Atom,
  Triangle,
  FileCode,
  Globe,
  Zap,
  Plug,
  GitBranch,
  PenTool,
  type LucideIcon,
} from "lucide-react";
import { motion } from "framer-motion";

const iconMap: Record<string, LucideIcon> = {
  Atom,
  Triangle,
  FileCode,
  Code2: Code,
  Globe,
  Server,
  Zap,
  Plug,
  GitBranch,
  PenTool,
  Palette,
  Database,
  Box: Database,
  Cloud,
  Terminal: Code,
};

const categoryConfig = [
  { key: "frontend" as const, title: "Frontend Development", icon: Code, description: "Building modern, responsive user interfaces" },
  { key: "backend" as const, title: "Backend Development", icon: Server, description: "Server-side logic and APIs" },
  { key: "database" as const, title: "Databases", icon: Database, description: "Data storage and management" },
  { key: "devops" as const, title: "DevOps & Cloud", icon: Cloud, description: "Deployment and infrastructure" },
  { key: "tools" as const, title: "Tools & Software", icon: Wrench, description: "Development tools and platforms" },
];

export function Skills() {
  return (
    <section className="py-16 sm:py-20 md:py-24 bg-navy-lighter relative overflow-hidden">
      {/* Background gold accents */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 right-1/4 w-64 h-64 sm:w-80 sm:h-80 bg-gold/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/3 left-1/4 w-64 h-64 sm:w-80 sm:h-80 bg-gold/5 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-5xl mx-auto">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-8 sm:mb-12"
          >
            <span className="text-gradient-luxury text-[10px] sm:text-xs font-bold tracking-[0.15em] sm:tracking-[0.2em] uppercase mb-2 sm:mb-3 block text-glow-subtle">Expertise</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gradient-premium mb-3 sm:mb-4">Skills & Technologies</h2>
            <div className="w-12 sm:w-16 h-1 bg-gradient-luxury rounded-full gold-glow"></div>
          </motion.div>

          {/* Skills Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {categoryConfig.map((category) => {
              const categorySkills = skills[category.key];
              const Icon = category.icon;

              if (!categorySkills) return null;

              return (
                <motion.div
                  key={category.key}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="md:col-span-1"
                >
                  <div className="glass-card glass-card-hover luxury-border-animated rounded-2xl p-5 sm:p-7 h-full">
                    <div className="flex items-center gap-3 sm:gap-4 mb-5 sm:mb-6">
                      <div className="p-2 sm:p-3 rounded-xl bg-gold/10 text-gold gold-glow shadow-lg border border-gold/20">
                        <Icon className="h-4 w-4 sm:h-5 sm:w-5 icon-gold" />
                      </div>
                      <div>
                        <h3 className="text-lg sm:text-xl font-bold text-foreground">
                          {category.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-muted-foreground hidden sm:block">
                          {category.description}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-3 sm:space-y-5">
                      {categorySkills.map((skill, index) => {
                        const SkillIcon = iconMap[skill.icon] || Code;

                        return (
                          <div key={skill.name}>
                            <div className="flex items-center gap-3 sm:gap-4 mb-2">
                              <div className="p-1.5 sm:p-2 bg-gold/10 rounded-xl border border-gold/20 icon-gold flex-shrink-0">
                                <SkillIcon className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-gold" />
                              </div>
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center justify-between mb-1.5 sm:mb-2">
                                  <span className="text-sm sm:text-base font-semibold text-foreground truncate">
                                    {skill.name}
                                  </span>
                                  <span className="text-xs sm:text-sm text-gold font-medium icon-glow-subtle flex-shrink-0">
                                    {skill.level}%
                                  </span>
                                </div>
                                <div className="h-1.5 sm:h-2 bg-gold/10 rounded-full overflow-hidden border border-gold/10">
                                  <motion.div
                                    initial={{ width: 0 }}
                                    animate={{ width: `${skill.level}%` }}
                                    transition={{ duration: 1, delay: 0.3 + index * 0.05 }}
                                    className="h-full progress-gold rounded-full"
                                  />
                                </div>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Additional Info */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="mt-8 sm:mt-12 text-center"
          >
            <div className="inline-flex items-center gap-2 sm:gap-3 glass-card luxury-border rounded-2xl px-4 sm:px-6 py-3 sm:py-4 gold-glow flex-wrap justify-center">
              <p className="text-muted-foreground text-sm sm:text-base">
                Always learning and adapting to new technologies. Currently exploring{" "}
              </p>
              <Badge className="badge-gold px-2 sm:px-3 py-1 text-xs sm:text-sm font-semibold">
                AWS
              </Badge>
              <Badge className="badge-gold px-2 sm:px-3 py-1 text-xs sm:text-sm font-semibold">
                Docker
              </Badge>
              <Badge className="badge-gold px-2 sm:px-3 py-1 text-xs sm:text-sm font-semibold">
                System Design
              </Badge>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
