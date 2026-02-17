"use client";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "next-view-transitions";
import { personalInfo, socialLinks } from "@/lib/data";
import { Github, Linkedin, Twitter, Mail } from "lucide-react";

export function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center relative geometric-pattern bg-white dark:bg-zinc-950">
      {/* Decorative geometric elements */}
      <div className="absolute top-20 left-10 w-32 h-32 border border-zinc-200 dark:border-zinc-800 rotate-45 hidden lg:block" />
      <div className="absolute bottom-20 right-10 w-24 h-24 border border-zinc-200 dark:border-zinc-800 rotate-12 hidden lg:block" />
      <div className="absolute top-1/4 right-20 w-2 h-2 bg-zinc-300 dark:bg-zinc-700 hidden lg:block" />
      <div className="absolute top-1/4 right-24 w-2 h-2 bg-zinc-300 dark:bg-zinc-700 hidden lg:block" />
      <div className="absolute top-1/4 right-28 w-2 h-2 bg-zinc-300 dark:bg-zinc-700 hidden lg:block" />

      <div className="container mx-auto px-4 py-20 text-center">
        <div className="max-w-4xl mx-auto">
          {/* Greeting */}
          <p className="text-zinc-500 dark:text-zinc-400 mb-4 text-lg tracking-wide">Hi, I'm</p>

          {/* Name */}
          <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold text-zinc-900 dark:text-white mb-6 tracking-tight">
            {personalInfo.name}
          </h1>

          {/* Title with badge */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
            <p className="text-2xl md:text-3xl text-zinc-700 dark:text-zinc-300">
              {personalInfo.title}
            </p>
            <Badge variant="secondary" className="text-sm py-1 px-3 bg-zinc-200 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300">
              {personalInfo.yearsOfExperience}+ years exp
            </Badge>
          </div>

          {/* Description */}
          <p className="text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto mb-12 leading-relaxed">
            {personalInfo.bio}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <Link href="/projects">
              <Button
                size="lg"
                className="bg-zinc-900 text-white hover:bg-zinc-700 dark:bg-white dark:text-black dark:hover:bg-zinc-200 px-8 rounded-full"
              >
                View Projects
              </Button>
            </Link>
            <Link href="/contact">
              <Button
                size="lg"
                variant="outline"
                className="border-zinc-300 dark:border-zinc-700 text-zinc-900 dark:text-white hover:bg-zinc-100 dark:hover:bg-zinc-800 px-8 rounded-full"
              >
                <Mail className="mr-2 h-4 w-4" />
                Get In Touch
              </Button>
            </Link>
          </div>

          {/* Social Links */}
          <div className="flex items-center justify-center gap-6">
            <a
              href={socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-500 hover:text-zinc-900 dark:hover:text-white transition-colors"
              aria-label="GitHub"
            >
              <Github className="h-6 w-6" />
            </a>
            <a
              href={socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-500 hover:text-zinc-900 dark:hover:text-white transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-6 w-6" />
            </a>
            <a
              href={socialLinks.twitter}
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-500 hover:text-zinc-900 dark:hover:text-white transition-colors"
              aria-label="Twitter"
            >
              <Twitter className="h-6 w-6" />
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              className="text-zinc-500 hover:text-zinc-900 dark:hover:text-white transition-colors"
              aria-label="Email"
            >
              <Mail className="h-6 w-6" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
