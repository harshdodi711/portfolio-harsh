"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { skills } from "@/lib/data";
import {
  Code,
  Server,
  Wrench,
  Palette,
  Atom,
  Triangle,
  FileCode,
  Sparkles,
  Smartphone,
  Globe,
  Zap,
  Plug,
  Hexagon,
  GitBranch,
  Package,
  PenTool,
  CheckCircle,
  type LucideIcon,
} from "lucide-react";
import { motion } from "framer-motion";

// Icon mapping
const iconMap: Record<string, LucideIcon> = {
  Atom,
  Triangle,
  FileCode,
  Code2: Code,
  Globe,
  Server,
  Zap,
  Plug,
  Hexagon,
  GitBranch,
  Package,
  PenTool,
  Palette,
  Sparkles,
  Smartphone,
  UniversalAccess: CheckCircle,
};

const categoryConfig = [
  { key: "frontend" as const, title: "Frontend", icon: Code, color: "text-blue-500", progressColor: "var(--progress-1)" },
  { key: "backend" as const, title: "Backend", icon: Server, color: "text-green-500", progressColor: "var(--progress-2)" },
  { key: "tools" as const, title: "Tools", icon: Wrench, color: "text-purple-500", progressColor: "var(--progress-3)" },
  { key: "design" as const, title: "Design", icon: Palette, color: "text-pink-500", progressColor: "var(--progress-4)" },
];

export function Skills() {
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
    <section className="py-16 relative geometric-pattern bg-white dark:bg-zinc-950">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-12">
            <motion.h2
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-3xl font-bold text-white mb-3"
            >
              Skills & Technologies
            </motion.h2>
            <Separator className="w-16 h-0.5 bg-white mx-auto" />
          </div>

          {/* Skills Grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid md:grid-cols-2 gap-6"
          >
            {categoryConfig.map((category) => {
              const categorySkills = skills[category.key];
              const Icon = category.icon;

              return (
                <motion.div key={category.key} variants={itemVariants}>
                  <Card className="bg-white dark:bg-zinc-900/50 border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700 transition-all hover:scale-[1.02] h-full shadow-sm dark:shadow-none">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-3 text-zinc-900 dark:text-white">
                        <div className={`p-2 rounded-lg bg-zinc-100 dark:bg-zinc-800 ${category.color}`}>
                          <Icon className="h-5 w-5" />
                        </div>
                        {category.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {categorySkills.map((skill, index) => {
                          const SkillIcon = iconMap[skill.icon] || Code;
                          const progressColor = [
                            "from-blue-500 to-cyan-400",
                            "from-green-500 to-emerald-400",
                            "from-purple-500 to-pink-400",
                            "from-pink-500 to-rose-400"
                          ][index % 4];

                          return (
                            <div key={skill.name}>
                              <div className="flex items-center gap-3 mb-2">
                                <div className="p-1.5 bg-zinc-100 dark:bg-zinc-800 rounded-lg border border-zinc-200 dark:border-zinc-700">
                                  <SkillIcon className="h-4 w-4 text-zinc-700 dark:text-zinc-400" />
                                </div>
                                <div className="flex-1">
                                  <div className="flex items-center justify-between mb-1">
                                    <span className="text-sm text-zinc-900 dark:text-zinc-100 font-medium">
                                      {skill.name}
                                    </span>
                                    <span className="text-xs text-zinc-600 dark:text-zinc-400">
                                      {skill.level}%
                                    </span>
                                  </div>
                                  <div className="h-2 bg-zinc-200 dark:bg-zinc-800 rounded-full overflow-hidden">
                                    <motion.div
                                      initial={{ width: 0 }}
                                      animate={{ width: `${skill.level}%` }}
                                      transition={{ duration: 1, delay: 0.3 + index * 0.1 }}
                                      className={`h-full rounded-full bg-gradient-to-r ${progressColor}`}
                                    />
                                  </div>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </motion.div>

          {/* Additional Info */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="mt-12 text-center"
          >
            <p className="text-zinc-600 dark:text-zinc-400 text-sm">
              Always learning and adapting to new technologies. Currently exploring{" "}
              <Badge variant="secondary" className="mx-1 text-zinc-700 dark:text-zinc-300 text-xs">
                Rust
              </Badge>
              {" "}and{" "}
              <Badge variant="secondary" className="mx-1 text-zinc-700 dark:text-zinc-300 text-xs">
                WebAssembly
              </Badge>
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
