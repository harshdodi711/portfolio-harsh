"use client";

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { projects } from "@/lib/data";
import { ExternalLink, Github } from "lucide-react";
import Image from "next/image";

export function Projects() {
  const featuredProjects = projects.filter((p) => p.featured);
  const otherProjects = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="py-24 relative bg-white dark:bg-zinc-950">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-zinc-900 dark:text-white mb-4">Featured Projects</h2>
            <Separator className="w-20 h-1 bg-zinc-900 dark:bg-white mx-auto" />
            <p className="text-zinc-600 dark:text-zinc-400 mt-4 max-w-2xl mx-auto">
              A selection of projects I've built. Each project was crafted with attention to detail,
              performance, and user experience.
            </p>
          </div>

          {/* Featured Projects */}
          <div className="grid md:grid-cols-2 gap-6 mb-12">
            {featuredProjects.map((project) => (
              <Card
                key={project.id}
                className="bg-white dark:bg-zinc-900/50 border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700 transition-all hover:scale-[1.02] group overflow-hidden shadow-sm dark:shadow-none"
              >
                {/* Project Image */}
                <div className="relative aspect-video bg-zinc-100 dark:bg-zinc-800 overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center text-zinc-400 dark:text-zinc-700">
                    <span className="text-6xl opacity-20 group-hover:opacity-40 transition-opacity">
                      📁
                    </span>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 dark:from-zinc-900 to-transparent opacity-60" />
                </div>

                <CardHeader>
                  <CardTitle className="text-xl text-zinc-900 dark:text-white group-hover:text-zinc-700 dark:group-hover:text-zinc-300 transition-colors">
                    {project.title}
                  </CardTitle>
                  <CardDescription className="text-zinc-600 dark:text-zinc-400 line-clamp-2">
                    {project.description}
                  </CardDescription>
                </CardHeader>

                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <Badge key={tech} variant="secondary" className="text-xs bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </CardContent>

                <CardFooter className="flex gap-3">
                  <Button size="sm" className="bg-zinc-900 dark:bg-white text-white dark:text-black hover:bg-zinc-700 dark:hover:bg-zinc-200 rounded-full flex-1">
                    <ExternalLink className="mr-2 h-4 w-4" />
                    Live Demo
                  </Button>
                  <Button size="sm" variant="outline" className="border-zinc-300 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-full">
                    <Github className="h-4 w-4" />
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>

          {/* Other Projects */}
          <div className="mt-16">
            <h3 className="text-2xl font-bold text-zinc-900 dark:text-white mb-8 text-center">More Projects</h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {otherProjects.map((project) => (
                <Card
                  key={project.id}
                  className="bg-white dark:bg-zinc-900/50 border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700 transition-all hover:scale-[1.02] group shadow-sm dark:shadow-none"
                >
                  <CardHeader>
                    <CardTitle className="text-lg text-zinc-900 dark:text-white group-hover:text-zinc-700 dark:group-hover:text-zinc-300 transition-colors">
                      {project.title}
                    </CardTitle>
                    <CardDescription className="text-sm text-zinc-600 dark:text-zinc-400 line-clamp-3">
                      {project.description}
                    </CardDescription>
                  </CardHeader>

                  <CardContent>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.technologies.slice(0, 3).map((tech) => (
                        <Badge key={tech} variant="secondary" className="text-xs bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400">
                          {tech}
                        </Badge>
                      ))}
                      {project.technologies.length > 3 && (
                        <Badge variant="secondary" className="text-xs bg-zinc-100 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-500">
                          +{project.technologies.length - 3}
                        </Badge>
                      )}
                    </div>
                  </CardContent>

                  <CardFooter className="flex gap-2">
                    <Button
                      size="sm"
                      variant="ghost"
                      className="text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-800 flex-1"
                    >
                      <ExternalLink className="mr-2 h-3 w-3" />
                      View
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      className="text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-800"
                    >
                      <Github className="h-4 w-4" />
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="mt-16 text-center">
            <p className="text-zinc-600 dark:text-zinc-400 mb-4">Want to see more?</p>
            <Button
              variant="outline"
              className="border-zinc-300 dark:border-zinc-700 text-zinc-900 dark:text-white hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-full"
              onClick={() => window.open("https://github.com/harshdodiya", "_blank")}
            >
              <Github className="mr-2 h-4 w-4" />
              View GitHub Profile
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
