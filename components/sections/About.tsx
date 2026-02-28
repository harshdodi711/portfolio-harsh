"use client";

import { Badge } from "@/components/ui/badge";
import { MapPin, Mail, Calendar, Briefcase, User } from "lucide-react";
import { motion } from "framer-motion";
import { personalInfo } from "@/lib/data";

export function About() {
  const highlights = [
    { label: "Experience", value: `${personalInfo.yearsOfExperience}+ Years`, icon: Briefcase },
    { label: "Location", value: personalInfo.location, icon: MapPin },
    { label: "Email", value: personalInfo.email, icon: Mail },
    { label: "Available", value: "Open to opportunities", icon: Calendar },
  ];

  const techStack = [
    "React", "Next.js", "TypeScript", "Vue.js", "Node.js",
    "Tailwind CSS", "Git", "REST APIs", "GraphQL"
  ];

  return (
    <section className="py-16 sm:py-20 md:py-24 bg-navy relative overflow-hidden">
      {/* Background gold accents */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-64 h-64 sm:w-96 sm:h-96 bg-gold/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 sm:w-96 sm:h-96 bg-gold/5 rounded-full blur-3xl"></div>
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
            <span className="text-gradient-luxury text-[10px] sm:text-xs font-bold tracking-[0.15em] sm:tracking-[0.2em] uppercase mb-2 sm:mb-3 block text-glow-subtle">About Me</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gradient-premium mb-3 sm:mb-4 leading-tight">Building Digital Excellence</h2>
            <div className="w-12 sm:w-16 h-1 bg-gradient-luxury rounded-full gold-glow"></div>
          </motion.div>

          <div className="grid md:grid-cols-[320px_1fr] gap-8 md:gap-12">
            {/* Image Area */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="order-1 md:order-none"
            >
              <div className="aspect-square rounded-2xl sm:rounded-3xl luxury-border-animated flex items-center justify-center bg-gradient-to-br from-gold/10 to-gold/5 relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-br from-gold/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <User className="h-16 w-16 sm:h-24 sm:w-24 text-gold/70 relative z-10 icon-gold" />
              </div>
            </motion.div>

            {/* Content */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="space-y-6 sm:space-y-8 order-2 md:order-none"
            >
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-foreground mb-3 sm:mb-4 leading-tight">
                  Senior Frontend Developer based in {personalInfo.location}
                </h3>
                <p className="text-muted-foreground leading-relaxed mb-3 sm:mb-4 text-base sm:text-lg">
                  {personalInfo.bio}
                </p>
                <p className="text-muted-foreground/70 leading-relaxed text-sm sm:text-base">
                  I'm passionate about clean code, performance optimization, and creating seamless user experiences. When I'm not coding, you'll find me exploring new technologies, contributing to open-source, or sharing knowledge with the developer community.
                </p>
              </div>

              {/* Highlights */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-5">
                {highlights.map((item, index) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 + index * 0.05 }}
                    className="glass-card glass-card-hover flex items-start gap-3 sm:gap-4 p-3 sm:p-4 rounded-xl sm:rounded-2xl border border-gold/10"
                  >
                    <div className="p-2 bg-gold/10 rounded-lg sm:rounded-xl icon-gold flex-shrink-0">
                      <item.icon className="h-4 w-4 sm:h-5 sm:w-5 text-gold" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-[10px] sm:text-xs text-muted-foreground uppercase tracking-wide mb-0.5 sm:mb-1">{item.label}</p>
                      <p className="text-foreground font-semibold text-sm sm:text-base truncate">{item.value}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Tech Stack */}
              <div>
                <p className="text-xs sm:text-sm font-bold text-foreground uppercase tracking-wide mb-3 sm:mb-4 flex items-center gap-2">
                  <span className="w-6 sm:w-8 h-0.5 bg-gradient-luxury rounded-full gold-glow"></span>
                  Tech Stack
                </p>
                <div className="flex flex-wrap gap-2">
                  {techStack.map((tech, index) => (
                    <Badge
                      key={tech}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.4 + index * 0.02 }}
                      className="badge-gold px-3 sm:px-4 py-1 sm:py-1.5 text-xs sm:text-sm font-medium hover:text-gold transition-colors cursor-default"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
