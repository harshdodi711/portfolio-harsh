"use client";

import { Card, CardContent } from "@/components/ui/card";
import { education } from "@/lib/data";
import { GraduationCap, MapPin, Calendar } from "lucide-react";
import { motion } from "framer-motion";

export function Education() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
  };

  return (
    <section className="py-16 relative bg-white dark:bg-zinc-950">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-12">
            <motion.h2
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-3xl font-bold text-zinc-900 dark:text-white mb-3"
            >
              Education
            </motion.h2>
            <div className="w-16 h-0.5 bg-zinc-900 dark:bg-white mx-auto" />
          </div>

          {/* Education Cards */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-6"
          >
            {education.map((edu) => (
              <motion.div key={edu.id} variants={itemVariants}>
                <Card className="bg-white dark:bg-zinc-900/50 border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700 transition-all shadow-sm dark:shadow-none">
                  <CardContent className="pt-6">
                    <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                      {/* Icon */}
                      <div className="flex-shrink-0">
                        <div className="p-3 bg-zinc-100 dark:bg-zinc-800 rounded-xl">
                          <GraduationCap className="h-6 w-6 text-zinc-700 dark:text-white" />
                        </div>
                      </div>

                      {/* Content */}
                      <div className="flex-1 space-y-3">
                        <div>
                          <h3 className="text-xl font-semibold text-zinc-900 dark:text-white mb-1">
                            {edu.degree}
                          </h3>
                          <p className="text-zinc-700 dark:text-zinc-300 font-medium">
                            {edu.institution}
                          </p>
                        </div>

                        <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed">
                          {edu.description}
                        </p>

                        <div className="flex flex-wrap gap-4 text-sm text-zinc-500 dark:text-zinc-500">
                          <span className="flex items-center gap-1.5">
                            <Calendar className="h-4 w-4" />
                            {edu.period}
                          </span>
                          <span className="flex items-center gap-1.5">
                            <MapPin className="h-4 w-4" />
                            {edu.location}
                          </span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
