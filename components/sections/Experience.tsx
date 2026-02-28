"use client";

import { Badge } from "@/components/ui/badge";
import { experience } from "@/lib/data";
import { Building2, MapPin } from "lucide-react";
import { motion } from "framer-motion";

export function Experience() {
  return (
    <section className="py-24 bg-navy-light relative overflow-hidden">
      {/* Background gold accents */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-0 w-64 h-64 bg-gold/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-0 w-64 h-64 bg-gold/5 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-12"
          >
            <span className="text-gradient-luxury text-xs font-bold tracking-[0.2em] uppercase mb-3 block text-glow-subtle">Career Journey</span>
            <h2 className="text-4xl md:text-5xl font-bold text-gradient-premium mb-4">Work Experience</h2>
            <div className="w-16 h-1 bg-gradient-luxury rounded-full gold-glow"></div>
          </motion.div>

          {/* Timeline */}
          <div className="space-y-8">
            {experience.map((job, index) => (
              <motion.div
                key={job.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="relative"
              >
                {/* Timeline line */}
                {index !== experience.length - 1 && (
                  <div className="absolute left-[19px] top-16 bottom-0 w-0.5 bg-gradient-to-b from-gold via-gold/40 to-gold/20 hidden md:block"></div>
                )}

                <div className="flex gap-8">
                  {/* Timeline dot */}
                  <div className="relative hidden md:block">
                    <div className="w-12 h-12 rounded-2xl bg-card border-2 border-gold/50 flex items-center justify-center flex-shrink-0 gold-glow">
                      <Building2 className="h-6 w-6 text-gold icon-gold" />
                    </div>
                  </div>

                  {/* Job Card */}
                  <div className="flex-1 glass-card glass-card-hover luxury-border rounded-2xl p-8">
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-5">
                      <div>
                        <h3 className="text-xl font-bold text-foreground mb-2">
                          {job.role}
                        </h3>
                        <div className="flex flex-wrap items-center gap-4 text-muted-foreground">
                          <span className="flex items-center gap-2">
                            <Building2 className="h-4 w-4 text-gold icon-gold" />
                            <span className="font-medium text-gold-light">{job.company}</span>
                          </span>
                          <span className="flex items-center gap-2">
                            <MapPin className="h-4 w-4 text-gold icon-gold" />
                            {job.location}
                          </span>
                        </div>
                      </div>
                      <Badge className="badge-gold whitespace-nowrap text-sm px-4 py-1.5 font-semibold">
                        {job.period}
                      </Badge>
                    </div>

                    <p className="text-muted-foreground text-base mb-5 leading-relaxed">
                      {job.description}
                    </p>

                    {/* Responsibilities */}
                    <div className="mb-6">
                      <p className="text-sm font-bold text-foreground uppercase tracking-wide mb-3 flex items-center gap-2">
                        <span className="w-6 h-0.5 bg-gradient-luxury rounded-full"></span>
                        Key Responsibilities
                      </p>
                      <ul className="space-y-2">
                        {job.responsibilities.map((resp, i) => (
                          <li key={i} className="text-muted-foreground flex items-start gap-3">
                            <span className="text-gold mt-1 text-lg icon-glow-subtle">▹</span>
                            <span className="leading-relaxed">{resp}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Technologies */}
                    <div className="flex flex-wrap gap-2">
                      {job.technologies.map((tech) => (
                        <Badge
                          key={tech}
                          className="badge-gold px-3 py-1 font-medium hover:text-gold transition-colors cursor-default"
                        >
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
