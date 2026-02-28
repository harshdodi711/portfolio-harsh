"use client";

import { Button } from "@/components/ui/button";
import { contactInfo } from "@/lib/data";
import {
  Mail,
  Linkedin,
  Github,
  Twitter,
  Send,
  Phone,
} from "lucide-react";
import { motion } from "framer-motion";

const socialIcons = {
  LinkedIn: Linkedin,
  GitHub: Github,
  Twitter: Twitter,
};

export function Contact() {
  return (
    <section className="py-24 bg-navy-lighter relative overflow-hidden">
      {/* Background gold accents */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl"></div>
        <div className="absolute top-0 left-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-12"
          >
            <span className="text-gradient-luxury text-xs font-bold tracking-[0.2em] uppercase mb-3 block text-glow-subtle">Get In Touch</span>
            <h2 className="text-4xl md:text-5xl font-bold text-gradient-premium mb-4">Let's Connect</h2>
            <div className="w-16 h-1 bg-gradient-luxury rounded-full gold-glow"></div>
            <p className="text-muted-foreground mt-6 text-lg">
              Have a project in mind or just want to chat? I'd love to hear from you.
            </p>
          </motion.div>

          {/* Contact Cards */}
          <div className="grid md:grid-cols-2 gap-6 mb-10">
            {/* Email Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <a href={`mailto:${contactInfo.email}`}>
                <div className="glass-card glass-card-hover luxury-border-animated rounded-2xl p-8 cursor-pointer h-full group">
                  <div className="flex items-start gap-5">
                    <div className="p-4 bg-gold/10 rounded-2xl group-hover:bg-gold/20 transition-colors icon-gold">
                      <Mail className="h-6 w-6 text-gold" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-foreground mb-2">
                        Send Email
                      </h3>
                      <p className="text-gold-500 text-base">
                        {contactInfo.email}
                      </p>
                    </div>
                  </div>
                </div>
              </a>
            </motion.div>

            {/* Phone Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
            >
              <a href={`tel:${contactInfo.phone}`}>
                <div className="glass-card glass-card-hover luxury-border-animated rounded-2xl p-8 cursor-pointer h-full group">
                  <div className="flex items-start gap-5">
                    <div className="p-4 bg-gold/10 rounded-2xl group-hover:bg-gold/20 transition-colors icon-gold">
                      <Phone className="h-6 w-6 text-gold" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-foreground mb-2">
                        Call Me
                      </h3>
                      <p className="text-gold-500 text-base font-medium">
                        {contactInfo.phone}
                      </p>
                    </div>
                  </div>
                </div>
              </a>
            </motion.div>
          </div>

          {/* Availability & Location */}
          <div className="grid md:grid-cols-2 gap-6 mb-10">
            {/* Availability Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <div className="glass-card luxury-border rounded-2xl p-8 h-full">
                <div className="flex items-start gap-5">
                  <div className="p-4 bg-gold/10 rounded-2xl gold-glow">
                    <Send className="h-6 w-6 text-gold icon-gold" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-foreground mb-2">
                      Availability
                    </h3>
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 rounded-full bg-gold-500 animate-pulse gold-glow-strong"></div>
                      <p className="text-foreground text-base font-medium">
                        {contactInfo.availability}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Location Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
            >
              <div className="glass-card luxury-border rounded-2xl p-8 h-full">
                <div className="flex items-start gap-5">
                  <div className="p-4 bg-gold/10 rounded-2xl gold-glow">
                    <Send className="h-6 w-6 text-gold icon-gold" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-foreground mb-2">
                      Location
                    </h3>
                    <p className="text-foreground text-base font-medium">
                      {contactInfo.location}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-12"
          >
            <div className="glass-card luxury-border rounded-2xl p-8 gold-glow">
              <p className="text-base font-semibold text-foreground mb-6 text-center">
                Connect with me
              </p>
              <div className="grid grid-cols-3 gap-4">
                {contactInfo.socials.map((social) => {
                  const Icon = socialIcons[social.name as keyof typeof socialIcons];
                  return (
                    <a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group"
                    >
                      <div className="p-5 bg-card border border-gold/30 rounded-2xl hover:border-gold hover:bg-gold/5 transition-all text-center">
                        <Icon className="h-7 w-7 text-muted-foreground group-hover:text-gold group-hover:scale-110 transition-all mx-auto mb-2 icon-gold" />
                        <p className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                          {social.name}
                        </p>
                      </div>
                    </a>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* CTA Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-center"
          >
            <Button
              size="lg"
              className="btn-luxury px-10 h-14 rounded-xl font-semibold text-lg"
              onClick={() => (window.location.href = `mailto:${contactInfo.email}`)}
            >
              <Mail className="h-5 w-5 mr-2" />
              Send Message
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
