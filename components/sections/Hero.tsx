"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "next-view-transitions";
import { personalInfo, socialLinks } from "@/lib/data";
import { Github, Linkedin, Twitter, Mail } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";

export function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center relative px-4 sm:px-6 md:px-8 py-20">
      

      <div className="max-w-6xl mx-auto w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-8 lg:gap-12 items-center">
          {/* Content - Left Side */}
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left order-2 lg:order-1">
            {/* Accent line */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="w-16 sm:w-24 h-0.5 bg-gradient-luxury rounded-full mb-6 sm:mb-8 gold-glow"
            />

    

            {/* Name */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gradient-premium mb-4 sm:mb-6 tracking-tight text-glow leading-tight"
            >
              {personalInfo.name}
            </motion.h1>

            {/* Title */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-4 mb-4 sm:mb-6"
            >
              <p className="text-base sm:text-lg md:text-xl text-muted-foreground">
                {personalInfo.title}
              </p>
              <span className="hidden sm:inline w-1 h-1 rounded-full bg-gold gold-glow"></span>
              <Badge className="badge-gold px-3 sm:px-4 py-1 text-[10px] sm:text-xs font-medium">
                {personalInfo.yearsOfExperience}+ years
              </Badge>
            </motion.div>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-muted-foreground text-sm sm:text-base max-w-2xl mb-8 sm:mb-10 leading-relaxed"
            >
              {personalInfo.bio}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-4 mb-8 sm:mb-12"
            >
              <Link href="/projects">
                <Button size="default" className="btn-luxury px-5 sm:px-7 h-10 sm:h-11 rounded-lg text-xs sm:text-sm">
                  Projects
                </Button>
              </Link>
              <Link href="/contact">
                <Button size="default" variant="outline" className="btn-luxury-outline px-5 sm:px-7 h-10 sm:h-11 rounded-lg text-xs sm:text-sm">
                  <Mail className="h-3.5 w-3.5 mr-2 icon-gold" />
                  Get In Touch
                </Button>
              </Link>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="flex items-center justify-center lg:justify-start gap-2 sm:gap-3"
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

          {/* Profile Image - Right Side */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="flex-shrink-0 order-1 lg:order-2"
          >
            <div className="relative w-48 h-48 sm:w-56 sm:h-56 lg:w-72 lg:h-96 mx-auto">
              {/* Outer glow - dark shadow */}
              <div className="absolute -inset-4 bg-gradient-to-br from-gold-500/20 via-transparent to-navy-900/40 rounded-[3rem] blur-2xl opacity-60" />

              {/* Middle dark shadow */}
              <div className="absolute -inset-2 bg-gradient-to-t from-black/60 via-transparent to-black/20 rounded-[2.5rem] blur-xl" />

              {/* Inner dark vignette */}
              <div className="absolute inset-0 bg-gradient-to-tr from-black/40 via-transparent to-black/20 rounded-[2rem] opacity-80" />

              {/* Image container */}
              <div className="relative w-full h-full rounded-[2rem] overflow-hidden border border-white/10 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.8)]">
                {/* Dark gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-black/30 via-transparent to-black/50 z-10 pointer-events-none" />

                <Image
                  src="/profile_linkedin.png"
                  alt="Profile"
                  fill
                  className="object-cover grayscale mix-blend-luminosity"
                  priority
                />

                {/* Subtle gold accent glow */}
                <div className="absolute inset-0 bg-gradient-to-br from-gold-500/10 via-transparent to-transparent z-20 pointer-events-none mix-blend-overlay" />

                {/* Bottom dark fade */}
                <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-black/60 to-transparent z-20 pointer-events-none" />
              </div>

              {/* Ambient shadow beneath */}
              <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-3/4 h-4 bg-black/40 blur-xl rounded-full" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
