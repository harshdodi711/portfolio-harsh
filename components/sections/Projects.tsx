"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { projects } from "@/lib/data";
import { ExternalLink, Github } from "lucide-react";
import { motion } from "framer-motion";

export function Projects() {
  const featuredProjects = projects.filter((p) => p.featured);
  const otherProjects = projects.filter((p) => !p.featured);

  return (
    <section className="py-24 bg-navy relative overflow-hidden">
      {/* Background gold accents */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gold/5 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-6 lg:px-8 relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-12"
          >
            <span className="text-gradient-luxury text-xs font-bold tracking-[0.2em] uppercase mb-3 block text-glow-subtle">Featured Work</span>
            <h2 className="text-4xl md:text-5xl font-bold text-gradient-premium mb-4">Projects</h2>
            <div className="w-16 h-1 bg-gradient-luxury rounded-full gold-glow"></div>
            <p className="text-muted-foreground mt-6 max-w-2xl text-lg">
              A selection of projects I've built with attention to detail, performance, and user experience.
            </p>
          </motion.div>

          {/* Featured Projects */}
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            {featuredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
              >
                <div className="glass-card glass-card-hover luxury-border-animated rounded-2xl overflow-hidden h-full flex flex-col">
                  {/* Project Image placeholder */}
                  <div className="aspect-video bg-gradient-to-br from-gold/10 via-gold/5 to-gold-light/5 flex items-center justify-center border-b border-gold/20 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-gold/5 via-transparent to-transparent"></div>
                    <span className="text-5xl opacity-40 relative z-10">📁</span>
                  </div>

                  <div className="p-7 flex-1 flex flex-col">
                    <h3 className="text-xl font-bold text-foreground mb-2">
                      {project.title}
                    </h3>
                    <p className="text-muted-foreground text-base mb-5 flex-1 leading-relaxed">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-5">
                      {project.technologies.map((tech) => (
                        <Badge key={tech} className="badge-gold px-3 py-1 font-medium hover:text-gold transition-colors cursor-default">
                          {tech}
                        </Badge>
                      ))}
                    </div>

                    <div className="flex gap-3">
                      <Button className="flex-1 btn-luxury rounded-xl h-11 text-sm font-semibold">
                        <ExternalLink className="h-4 w-4 mr-2" />
                        Live Demo
                      </Button>
                      <Button variant="outline" className="btn-luxury-outline rounded-xl h-11 px-4">
                        <Github className="h-5 w-5 icon-gold" />
                      </Button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Other Projects */}
          <div className="mt-16">
            <h3 className="text-2xl font-bold text-foreground mb-8 flex items-center gap-3">
              <span className="w-10 h-0.5 bg-gradient-luxury rounded-full gold-glow"></span>
              More Projects
            </h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {otherProjects.map((project, index) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2 + index * 0.04 }}
                >
                  <div className="glass-card glass-card-hover rounded-2xl p-6 h-full flex flex-col border border-gold/10">
                    <h4 className="text-lg font-bold text-foreground mb-3">
                      {project.title}
                    </h4>
                    <p className="text-muted-foreground text-base mb-4 flex-1 leading-relaxed">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-5">
                      {project.technologies.slice(0, 3).map((tech) => (
                        <Badge key={tech} className="bg-gold/5 text-muted-foreground border border-gold/20 text-sm px-2 py-0.5 hover:text-gold hover:bg-gold/10 transition-colors cursor-default">
                          {tech}
                        </Badge>
                      ))}
                      {project.technologies.length > 3 && (
                        <Badge className="bg-muted text-muted-foreground border-0 text-sm px-2 py-0.5">
                          +{project.technologies.length - 3}
                        </Badge>
                      )}
                    </div>

                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="ghost"
                        className="flex-1 text-muted-foreground hover:text-gold hover:bg-gold/5 h-9 text-sm font-medium"
                      >
                        <ExternalLink className="h-4 w-4 mr-1" />
                        View
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        className="text-muted-foreground hover:text-gold hover:bg-gold/5 h-9 px-2"
                      >
                        <Github className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-16 text-center"
          >
            <p className="text-muted-foreground mb-5 text-lg">Want to see more of my work?</p>
            <Button
              className="btn-luxury rounded-xl h-11 px-8 font-semibold"
              onClick={() => window.open("https://github.com/harshdodiya", "_blank")}
            >
              <Github className="h-4 w-4 mr-2" />
              View GitHub Profile
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
