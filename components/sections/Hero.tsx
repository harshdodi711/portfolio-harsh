"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "next-view-transitions";
import { personalInfo, socialLinks } from "@/lib/data";
import { Github, Linkedin, Twitter, Mail } from "lucide-react";
import { motion } from "framer-motion";

export function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center relative px-4 sm:px-6 md:px-8 py-20">
      {/* Gold accent lines - hidden on small mobile */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="hidden sm:block absolute top-20 left-10 w-64 h-px bg-gradient-luxury opacity-20"></div>
        <div className="hidden sm:block absolute bottom-20 right-10 w-64 h-px bg-gradient-luxury opacity-20"></div>
        <div className="hidden md:block absolute top-1/2 left-20 w-px h-64 bg-gradient-to-b from-transparent via-gold/20 to-transparent"></div>
        <div className="hidden md:block absolute top-1/2 right-20 w-px h-64 bg-gradient-to-b from-transparent via-gold/20 to-transparent"></div>
      </div>

      <div className="max-w-4xl mx-auto w-full relative z-10">
        {/* Accent line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="w-16 sm:w-24 h-0.5 bg-gradient-luxury rounded-full mb-6 sm:mb-8 gold-glow"
        />

        {/* Greeting */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-3 sm:mb-4"
        >
          <span className="text-gradient-luxury text-[10px] sm:text-xs font-medium tracking-[0.2em] sm:tracking-[0.3em] uppercase block">
            Welcome to my portfolio
          </span>
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-gradient-premium mb-4 sm:mb-6 tracking-tight text-glow leading-tight"
        >
          {personalInfo.name}
        </motion.h1>

        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-wrap items-center gap-3 sm:gap-4 mb-4 sm:mb-6"
        >
          <p className="text-lg sm:text-xl md:text-2xl text-muted-foreground">
            {personalInfo.title}
          </p>
          <span className="hidden sm:inline w-1 h-1 rounded-full bg-gold gold-glow"></span>
          <Badge className="badge-gold px-3 sm:px-4 py-1 text-xs sm:text-sm font-medium">
            {personalInfo.yearsOfExperience}+ years
          </Badge>
        </motion.div>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-muted-foreground text-base sm:text-lg max-w-2xl mb-8 sm:mb-10 leading-relaxed"
        >
          {personalInfo.bio}
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex flex-wrap items-center gap-3 sm:gap-4 mb-8 sm:mb-12"
        >
          <Link href="/projects">
            <Button size="lg" className="btn-luxury px-6 sm:px-8 h-11 sm:h-12 rounded-lg text-sm sm:text-base">
              View Projects
            </Button>
          </Link>
          <Link href="/contact">
            <Button size="lg" variant="outline" className="btn-luxury-outline px-6 sm:px-8 h-11 sm:h-12 rounded-lg text-sm sm:text-base">
              <Mail className="h-4 w-4 mr-2 icon-gold" />
              Get In Touch
            </Button>
          </Link>
        </motion.div>

        {/* Social Links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="flex items-center gap-2 sm:gap-3"
        >
          {[
            { href: socialLinks.github, icon: Github, label: "GitHub" },
            { href: socialLinks.linkedin, icon: Linkedin, label: "LinkedIn" },
            { href: socialLinks.twitter, icon: Twitter, label: "Twitter" },
            { href: `mailto:${personalInfo.email}`, icon: Mail, label: "Email" },
          ].map((social) => {
            const Icon = social.icon;
            return (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl luxury-border flex items-center justify-center text-muted-foreground hover:text-gold hover:scale-110 transition-all group tap-target"
                aria-label={social.label}
              >
                <Icon className="h-4 w-4 group-hover:icon-gold transition-all" />
              </a>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
