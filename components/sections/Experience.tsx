"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { experience } from "@/lib/data";
import { Building2, MapPin } from "lucide-react";
import { motion } from "framer-motion";

export function Experience() {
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
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
  };

  const lineVariants = {
    hidden: { scaleY: 0 },
    visible: {
      scaleY: 1,
      transition: {
        duration: 1,
        ease: "easeInOut",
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
              Experience
            </motion.h2>
            <Separator className="w-16 h-0.5 bg-zinc-900 dark:bg-white mx-auto" />
          </div>

          {/* Timeline */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-8"
          >
            {experience.map((job, index) => (
              <motion.div key={job.id} variants={itemVariants} className="relative">
                {/* Timeline line */}
                {index !== experience.length - 1 && (
                  <motion.div
                    variants={lineVariants}
                    className="absolute left-8 top-20 bottom-0 w-0.5 bg-gradient-to-b from-zinc-300 dark:from-zinc-700 to-transparent hidden md:block"
                  />
                )}

                {/* Timeline dot */}
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: index * 0.1, type: "spring", stiffness: 200 }}
                  className="absolute left-4 md:left-6 top-6 w-4 h-4 bg-white dark:bg-white rounded-full border-4 border-zinc-100 dark:border-zinc-950 z-10"
                />

                {/* Job Card */}
                <Card className="ml-12 md:ml-16 bg-white dark:bg-zinc-900/50 border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700 transition-all hover:scale-[1.02] shadow-sm dark:shadow-none">
                  <CardHeader>
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-2">
                      <CardTitle className="text-lg text-zinc-900 dark:text-white">{job.role}</CardTitle>
                      <Badge variant="outline" className="w-fit border-zinc-300 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300 text-xs">
                        {job.period}
                      </Badge>
                    </div>
                    <CardDescription className="flex items-center gap-4 text-zinc-600 dark:text-zinc-400">
                      <span className="flex items-center gap-1">
                        <Building2 className="h-4 w-4" />
                        {job.company}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="h-4 w-4" />
                        {job.location}
                      </span>
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-zinc-600 dark:text-zinc-400 text-sm">{job.description}</p>

                    {/* Responsibilities */}
                    <div>
                      <h4 className="text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-2 uppercase tracking-wide">
                        Key Responsibilities
                      </h4>
                      <ul className="space-y-1">
                        {job.responsibilities.map((resp, i) => (
                          <li key={i} className="text-sm text-zinc-600 dark:text-zinc-400 flex items-start gap-2">
                            <span className="text-zinc-400 dark:text-zinc-600 mt-0.5">▹</span>
                            <span>{resp}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Technologies */}
                    <div className="flex flex-wrap gap-2">
                      {job.technologies.map((tech) => (
                        <Badge
                          key={tech}
                          variant="secondary"
                          className="text-xs bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300"
                        >
                          {tech}
                        </Badge>
                      ))}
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
