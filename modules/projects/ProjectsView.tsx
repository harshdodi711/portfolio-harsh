"use client";


import { ExternalLink, Github, ArrowRight, FolderOpen } from "lucide-react";
import Link from "next/link";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/Animations";
import type { Project } from "@/lib/types";

function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      key={project.id}
      href={`/projects/${project.id}`}
      className="group block overflow-hidden rounded-2xl p-[3px] hover:shadow-2xl transition-all hover:-translate-y-2"
    >
      <div
        className="bg-background rounded-2xl h-full overflow-hidden"
        style={{
          background: 'linear-gradient(135deg, hsl(var(--primary) / 0.5), hsl(280, 70%, 50% / 0.4), hsl(var(--primary) / 0.5))'
        }}
      >
        <div className="bg-background rounded-2xl h-full overflow-hidden">
          {/* Project Image */}
          <div className="aspect-video w-full relative overflow-hidden">
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          </div>

          {/* Project Content */}
          <div className="p-6">
            <h3 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors mb-3">
              {project.title}
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {project.description}
            </p>
          </div>
        </div>
      </div>
    </Link>
  );
}

export default function ProjectsView({ projects }: { projects: Project[] }) {
  const clientProjects = projects.filter(project => project.type === "client");
  const personalProjects = projects.filter(project => project.type === "personal");

  return (
    <div className="">
      <div className="">
        {/* Header */}
        <FadeIn duration={0.5}>
          <header className="text-center mb-16">
            <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Things I've <span className="text-primary">Shipped</span>
            </h1>
          </header>
        </FadeIn>

        {/* Filter Tabs */}
        <FadeIn delay={0.1} duration={0.4}>
          <Tabs defaultValue="client" className="w-full">
            <div className="flex justify-center mb-8">
              <TabsList className="w-full max-w-md">
                <TabsTrigger value="client">Client Projects</TabsTrigger>
                <TabsTrigger value="personal">Personal Projects</TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="client">
              <StaggerContainer staggerDelay={0.08}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {clientProjects.map((project) => (
                    <StaggerItem key={project.id}>
                      <ProjectCard project={project} />
                    </StaggerItem>
                  ))}
                </div>
              </StaggerContainer>
            </TabsContent>

            <TabsContent value="personal">
              <StaggerContainer staggerDelay={0.08}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {personalProjects.map((project) => (
                    <StaggerItem key={project.id}>
                      <ProjectCard project={project} />
                    </StaggerItem>
                  ))}
                </div>
              </StaggerContainer>
            </TabsContent>
          </Tabs>
        </FadeIn>
      </div>
    </div>
  );
}
