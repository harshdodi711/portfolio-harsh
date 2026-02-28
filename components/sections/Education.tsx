"use client";

import { education } from "@/lib/data";
import { GraduationCap, MapPin, Calendar } from "lucide-react";
import { motion } from "framer-motion";

export function Education() {
  return (
    <section className="py-24 bg-navy-light relative overflow-hidden">
      {/* Background gold accents */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 right-0 w-72 h-72 bg-gold/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 left-0 w-72 h-72 bg-gold/5 rounded-full blur-3xl"></div>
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
            <span className="text-gradient-luxury text-xs font-bold tracking-[0.2em] uppercase mb-3 block text-glow-subtle">Education</span>
            <h2 className="text-4xl md:text-5xl font-bold text-gradient-premium mb-4">Academic Background</h2>
            <div className="w-16 h-1 bg-gradient-luxury rounded-full gold-glow"></div>
          </motion.div>

          {/* Education Cards */}
          <div className="space-y-6">
            {education.map((edu, index) => (
              <motion.div
                key={edu.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
              >
                <div className="glass-card glass-card-hover luxury-border-animated rounded-2xl p-8">
                  <div className="flex flex-col sm:flex-row sm:items-start gap-6">
                    {/* Icon */}
                    <div className="flex-shrink-0">
                      <div className="p-4 bg-gradient-to-br from-gold/15 to-gold/5 rounded-2xl border border-gold/30 gold-glow">
                        <GraduationCap className="h-7 w-7 text-gold icon-gold" />
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-foreground mb-2">
                        {edu.degree}
                      </h3>
                      <p className="text-gold mb-3 text-lg font-semibold">
                        {edu.institution}
                      </p>

                      <p className="text-muted-foreground text-base mb-4 leading-relaxed">
                        {edu.description}
                      </p>

                      <div className="flex flex-wrap gap-6 text-sm text-muted-foreground">
                        <span className="flex items-center gap-2">
                          <Calendar className="h-4 w-4 text-gold icon-gold" />
                          {edu.period}
                        </span>
                        <span className="flex items-center gap-2">
                          <MapPin className="h-4 w-4 text-gold icon-gold" />
                          {edu.location}
                        </span>
                      </div>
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
