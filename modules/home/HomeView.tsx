"use client";

import type { Profile, Project, Testimonial } from "@/lib/types";
import { ArrowRight, Star } from "lucide-react";
import Link from "next/link";
import {
  FadeIn,
  FadeInLeft,
  FadeInRight,
  StaggerContainer,
  StaggerItem,
  ScaleIn,
} from "@/components/Animations";

import SvgWave from "@/components/SvgWave";
import Testimonials from "@/components/Testimonials";
import Image from "next/image";

interface HomeViewProps {
  profile: Profile;
  featuredProjects: Project[];
  testimonials: Testimonial[];
}

export default function HomeView({
  profile,
  featuredProjects,
  testimonials,
}: HomeViewProps) {
  return (
    <div className="">
      <div className="">
        {/* Hero Section */}
        <FadeIn duration={0.5}>
          <div className="flex justify-between items-center">
            <div className="mb-12">
              <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">
                Hey,
              </h1>
              <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">
                I'm{" "}
                <span className="text-primary ">
                  {profile.name.split(" ")[0]}{" "}
                </span>
                <span>{profile.name.split(" ").at(-1)}</span>
              </h1>
              <p className="text-base text-muted-foreground leading-relaxed max-w-2xl">
                Building products that matter.
              </p>
            </div>

            <Image
              src={"/HarshDodiya.png"}
              alt="Harsh Dodiya"
              width={200}
              height={250}
              className="opacity-10 hidden lg:block"
            />
          </div>
        </FadeIn>

        {/* Animated Gradient Divider */}
        <SvgWave />

        {/* Featured Projects */}
        <FadeIn delay={0.1} duration={0.4}>
          <div className="mb-24">
            <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-8">
              Stuff I've Built
            </h2>
            <StaggerContainer staggerDelay={0.08}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {featuredProjects.map((project) => (
                  <StaggerItem key={project.id}>
                    <Link
                      href={`/projects/${project.id}`}
                      className="group block overflow-hidden rounded-2xl p-[3px] hover:shadow-2xl transition-all hover:-translate-y-2"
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
                    </Link>
                  </StaggerItem>
                ))}
              </div>
            </StaggerContainer>
            <div className="mt-8 text-center">
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 text-primary hover:underline font-medium"
              >
                View All Projects
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </FadeIn>

        {/* Testimonials */}
        <FadeIn delay={0.2} duration={0.4}>
          <Testimonials testimonials={testimonials} />
        </FadeIn>

        {/* Contact Section */}
        <FadeIn delay={0.3} duration={0.4}>
          <div className="py-16 border-t border-border/30">
            <div className="text-center max-w-2xl mx-auto">
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-3">
                Let's Build Something Together
              </h2>
              <p className="text-base sm:text-lg text-muted-foreground mb-8 leading-relaxed">
                Got an idea? Let's ship it.
              </p>
              <div className="flex flex-wrap gap-4 justify-center items-center">
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground rounded-xl hover:bg-primary/90 transition-all hover:shadow-lg hover:scale-105 font-semibold"
                >
                  Get In Touch
                  <ArrowRight className="w-4 h-4" />
                </a>
                {profile.socials.github && (
                  <a
                    href={profile.socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-8 py-4 border-2 border-border rounded-xl hover:border-primary/50 hover:bg-muted/50 transition-all hover:scale-105 font-semibold"
                  >
                    GitHub
                  </a>
                )}
                {profile.socials.linkedin && (
                  <a
                    href={profile.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-8 py-4 border-2 border-border rounded-xl hover:border-primary/50 hover:bg-muted/50 transition-all hover:scale-105 font-semibold"
                  >
                    LinkedIn
                  </a>
                )}
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </div>
  );
}
