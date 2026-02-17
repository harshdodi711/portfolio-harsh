"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { bucketList } from "@/lib/data";
import { Check, Circle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function BucketList() {
  const [items, setItems] = useState(bucketList);

  const toggleItem = (id: number) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    );
  };

  const completedCount = items.filter((item) => item.completed).length;
  const totalCount = items.length;
  const completionPercentage = Math.round((completedCount / totalCount) * 100);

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
              Bucket List
            </motion.h2>
            <Separator className="w-16 h-0.5 bg-zinc-900 dark:bg-white mx-auto" />
            <p className="text-zinc-600 dark:text-zinc-400 mt-4 text-sm">
              Things I want to achieve. {completedCount} of {totalCount} completed so far!
            </p>
            <Badge variant="secondary" className="mt-4 bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300">
              {completionPercentage}% Complete
            </Badge>
          </div>

          {/* Progress Bar */}
          <div className="mb-12">
            <div className="h-2 bg-zinc-200 dark:bg-zinc-800 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${completionPercentage}%` }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="h-full bg-gradient-to-r from-zinc-400 to-zinc-900 dark:from-zinc-600 dark:to-white rounded-full"
              />
            </div>
          </div>

          {/* Bucket List Items */}
          <div className="grid sm:grid-cols-2 gap-4">
            <AnimatePresence>
              {items.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Card
                    onClick={() => toggleItem(item.id)}
                    className={`bg-white dark:bg-zinc-900/50 border-zinc-200 dark:border-zinc-800 transition-all cursor-pointer hover:scale-[1.02] ${
                      item.completed ? "opacity-75" : "hover:border-zinc-300 dark:hover:border-zinc-700"
                    } shadow-sm dark:shadow-none`}
                  >
                    <CardContent className="pt-6">
                      <div className="flex items-start gap-4">
                        {/* Checkbox */}
                        <div
                          className={`mt-0.5 flex-shrink-0 transition-all ${
                            item.completed ? "text-green-500" : "text-zinc-400 dark:text-zinc-600"
                          }`}
                        >
                          <AnimatePresence mode="wait">
                            {item.completed ? (
                              <motion.div
                                key="check"
                                initial={{ scale: 0, rotate: -90 }}
                                animate={{ scale: 1, rotate: 0 }}
                                exit={{ scale: 0, rotate: 90 }}
                                transition={{ duration: 0.2, type: "spring" }}
                              >
                                <Check className="h-5 w-5" />
                              </motion.div>
                            ) : (
                              <motion.div
                                key="circle"
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                exit={{ scale: 0 }}
                                transition={{ duration: 0.2 }}
                              >
                                <Circle className="h-5 w-5" />
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>

                        {/* Text */}
                        <div className="flex-1">
                          <motion.p
                            key={item.completed ? "completed" : "pending"}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className={`text-sm leading-relaxed transition-all ${
                              item.completed
                                ? "text-zinc-400 dark:text-zinc-500 line-through"
                                : "text-zinc-700 dark:text-zinc-300"
                            }`}
                          >
                            {item.text}
                          </motion.p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Fun Note */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="mt-12 text-center"
          >
            <p className="text-zinc-500 dark:text-zinc-500 text-xs italic">
              "The only limit to our realization of tomorrow is our doubts of today." - Franklin D. Roosevelt
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
