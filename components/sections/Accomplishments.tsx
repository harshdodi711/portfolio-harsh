"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { accomplishments } from "@/lib/data";
import { Trophy } from "lucide-react";
import { motion } from "framer-motion";

export function Accomplishments() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.4,
        ease: "easeOut",
      },
    },
  };

  return (
    <section className="py-16 relative geometric-pattern bg-white dark:bg-zinc-950">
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
              Accomplishments
            </motion.h2>
            <div className="w-16 h-0.5 bg-zinc-900 dark:bg-white mx-auto" />
            <p className="text-zinc-600 dark:text-zinc-400 mt-4 text-sm">
              Recognition and achievements throughout my career
            </p>
          </div>

          {/* Accomplishments Grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid sm:grid-cols-2 gap-4"
          >
            {accomplishments.map((acc) => (
              <motion.div key={acc.id} variants={itemVariants}>
                <Card className="bg-white dark:bg-zinc-900/50 border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700 transition-all hover:scale-105 h-full shadow-sm dark:shadow-none">
                  <CardContent className="pt-6">
                    <div className="flex items-start gap-3">
                      {/* Trophy Icon */}
                      <div className="flex-shrink-0">
                        <div className="p-2 bg-gradient-to-br from-yellow-500/20 to-orange-500/20 rounded-lg border border-yellow-500/30">
                          <Trophy className="h-5 w-5 text-yellow-500" />
                        </div>
                      </div>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <h3 className="text-zinc-900 dark:text-white font-semibold text-sm mb-1 line-clamp-1">
                          {acc.title}
                        </h3>
                        <p className="text-zinc-600 dark:text-zinc-400 text-xs mb-2">{acc.organization}</p>
                        <p className="text-zinc-500 dark:text-zinc-500 text-xs leading-relaxed line-clamp-2">
                          {acc.description}
                        </p>
                        <Badge variant="outline" className="mt-2 text-xs border-zinc-300 dark:border-zinc-700 text-zinc-600 dark:text-zinc-400">
                          {acc.year}
                        </Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>

          {/* Decorative Award */}
          <motion.div
            initial={{ opacity: 0, rotate: -180 }}
            animate={{ opacity: 0.1, rotate: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="hidden lg:block absolute top-10 right-10"
          >
            <Trophy className="h-32 w-32 text-zinc-300 dark:text-zinc-700" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
