"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { contactInfo, personalInfo } from "@/lib/data";
import {
  Mail,
  Linkedin,
  Github,
  Twitter,
  Send,
  MapPin,
  Clock,
  Sparkles,
} from "lucide-react";
import { motion } from "framer-motion";

const socialIcons = {
  LinkedIn: Linkedin,
  GitHub: Github,
  Twitter: Twitter,
};

export function Contact() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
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
              Get In Touch
            </motion.h2>
            <Separator className="w-16 h-0.5 bg-zinc-900 dark:bg-white mx-auto" />
            <p className="text-zinc-600 dark:text-zinc-400 mt-4 text-sm">
              Have a project in mind or just want to chat? I'd love to hear from you.
            </p>
          </div>

          {/* Contact Cards */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid md:grid-cols-2 gap-6 mb-12"
          >
            {/* Email Card */}
            <motion.div variants={itemVariants}>
              <a href={`mailto:${contactInfo.email}`}>
                <Card className="bg-white dark:bg-zinc-900/50 border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700 transition-all hover:scale-[1.02] h-full group cursor-pointer shadow-sm dark:shadow-none">
                  <CardContent className="pt-8 pb-8">
                    <div className="flex items-start gap-4">
                      <motion.div
                        whileHover={{ rotate: 15, scale: 1.1 }}
                        transition={{ type: "spring", stiffness: 300 }}
                        className="p-3 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-xl border border-blue-500/30"
                      >
                        <Mail className="h-6 w-6 text-blue-500" />
                      </motion.div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-lg font-semibold text-zinc-900 dark:text-white mb-2">
                          Send me an email
                        </h3>
                        <p className="text-zinc-600 dark:text-zinc-400 text-sm break-all">
                          {contactInfo.email}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </a>
            </motion.div>

            {/* Availability Card */}
            <motion.div variants={itemVariants}>
              <Card className="bg-white dark:bg-zinc-900/50 border-zinc-200 dark:border-zinc-800 h-full shadow-sm dark:shadow-none">
                <CardContent className="pt-8 pb-8">
                  <div className="flex items-start gap-4">
                    <motion.div
                      whileHover={{ rotate: -15, scale: 1.1 }}
                      transition={{ type: "spring", stiffness: 300 }}
                      className="p-3 bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-xl border border-green-500/30"
                    >
                      <Send className="h-6 w-6 text-green-500" />
                    </motion.div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-lg font-semibold text-zinc-900 dark:text-white mb-2">
                        Availability
                      </h3>
                      <div className="flex items-center gap-2 mb-1">
                        <motion.div
                          animate={{
                            scale: [1, 1.2, 1],
                            opacity: [1, 0.5, 1],
                          }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                            ease: "easeInOut",
                          }}
                          className="w-2 h-2 bg-green-500 rounded-full"
                        />
                        <p className="text-zinc-700 dark:text-zinc-300 text-sm font-medium">
                          {contactInfo.availability}
                        </p>
                      </div>
                      <p className="text-zinc-500 dark:text-zinc-500 text-xs">
                        Response time: Usually within 24 hours
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mb-12"
          >
            <Card className="bg-white dark:bg-zinc-900/50 border-zinc-200 dark:border-zinc-800 shadow-sm dark:shadow-none">
              <CardContent className="pt-8 pb-8">
                <div className="flex items-center justify-center gap-2 mb-6">
                  <Sparkles className="h-5 w-5 text-zinc-500" />
                  <h3 className="text-lg font-semibold text-zinc-900 dark:text-white">
                    Connect with me
                  </h3>
                  <Sparkles className="h-5 w-5 text-zinc-500" />
                </div>
                <div className="grid grid-cols-3 gap-4">
                  {contactInfo.socials.map((social) => {
                    const Icon = socialIcons[social.name as keyof typeof socialIcons];
                    return (
                      <motion.a
                        key={social.name}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.05, y: -5 }}
                        whileTap={{ scale: 0.95 }}
                        className="group"
                      >
                        <div className="p-6 bg-zinc-100 dark:bg-zinc-800/50 rounded-xl border border-zinc-200 dark:border-zinc-700 hover:border-zinc-300 dark:hover:border-zinc-600 transition-all text-center">
                          <Icon className="h-8 w-8 text-zinc-500 dark:text-zinc-400 group-hover:text-zinc-900 dark:group-hover:text-white transition-colors mx-auto mb-2" />
                          <p className="text-xs text-zinc-600 dark:text-zinc-400 group-hover:text-zinc-900 dark:group-hover:text-zinc-300 transition-colors">
                            {social.name}
                          </p>
                        </div>
                      </motion.a>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* CTA Button */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6, type: "spring", stiffness: 200 }}
            className="text-center"
          >
            <Button
              size="lg"
              className="bg-zinc-900 text-white dark:bg-white dark:text-black hover:bg-zinc-700 dark:hover:bg-zinc-200 px-8 rounded-full group"
              onClick={() => (window.location.href = `mailto:${contactInfo.email}`)}
            >
              <motion.span
                className="flex items-center gap-2"
                whileHover={{ x: 2 }}
              >
                <Mail className="h-4 w-4" />
                Say Hello
                <motion.div
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  👋
                </motion.div>
              </motion.span>
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
