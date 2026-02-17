"use client";

import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { personalInfo, education, accomplishments } from "@/lib/data";
import { MapPin, Mail, Calendar, Briefcase, User } from "lucide-react";
import { motion } from "framer-motion";
import { Education } from "./Education";
import { Accomplishments } from "./Accomplishments";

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
    <>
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
                About Me
              </motion.h2>
              <Separator className="w-16 h-0.5 bg-zinc-900 dark:bg-white mx-auto" />
            </div>

            <div className="grid md:grid-cols-2 gap-12 items-start">
              {/* Left Column - Image Area */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                className="relative"
              >
                {/* Placeholder for image */}
                <div className="aspect-square bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg flex items-center justify-center overflow-hidden group">
                  <div className="text-center p-8">
                    <motion.div
                      animate={{ rotate: [0, 5, -5, 0] }}
                      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                      className="w-32 h-32 mx-auto mb-4 rounded-full bg-zinc-200 dark:bg-zinc-800 flex items-center justify-center"
                    >
                      <User className="h-16 w-16 text-zinc-400 dark:text-zinc-600" />
                    </motion.div>
                    <p className="text-zinc-500 dark:text-zinc-400 text-sm">Photo placeholder</p>
                  </div>
                </div>

                {/* Decorative geometric element */}
                <motion.div
                  animate={{ rotate: [0, 90] }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  className="absolute -top-4 -right-4 w-full h-full border border-zinc-200 dark:border-zinc-800 -z-10"
                />
              </motion.div>

              {/* Right Column - Content */}
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="space-y-8"
              >
                {/* Bio */}
                <div>
                  <h3 className="text-2xl font-semibold text-zinc-900 dark:text-white mb-4">
                    Senior Frontend Developer based in {personalInfo.location}
                  </h3>
                  <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed mb-4">
                    {personalInfo.bio}
                  </p>
                  <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    I'm passionate about clean code, performance optimization, and creating seamless user experiences. When I'm not coding, you'll find me exploring new technologies, contributing to open-source, or sharing knowledge with the developer community.
                  </p>
                </div>

                {/* Highlights */}
                <div className="grid grid-cols-2 gap-4">
                  {highlights.map((item, index) => (
                    <motion.div
                      key={item.label}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 + index * 0.1 }}
                      className="flex items-start gap-3"
                    >
                      <item.icon className="h-5 w-5 text-zinc-500 mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="text-xs text-zinc-500 uppercase tracking-wide">{item.label}</p>
                        <p className="text-zinc-900 dark:text-white font-medium">{item.value}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Tech Stack */}
                <div>
                  <h4 className="text-sm font-semibold text-zinc-600 dark:text-zinc-400 uppercase tracking-wide mb-3">
                    Tech Stack
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {techStack.map((tech, index) => (
                      <motion.div
                        key={tech}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.5 + index * 0.05 }}
                      >
                        <Badge variant="secondary" className="text-zinc-700 dark:text-zinc-300 bg-zinc-100 dark:bg-zinc-900 hover:bg-zinc-200 dark:hover:bg-zinc-800">
                          {tech}
                        </Badge>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Education Section embedded */}
      <Education />

      {/* Accomplishments Section embedded */}
      <Accomplishments />
    </>
  );
}
