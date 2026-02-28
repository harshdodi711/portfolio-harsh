"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/badge";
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
    <section className="py-24 bg-navy relative overflow-hidden">
      {/* Background gold accents */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-gold/5 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl mx-auto">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-12"
          >
            <span className="text-gradient-luxury text-xs font-bold tracking-[0.2em] uppercase mb-3 block text-glow-subtle">Goals</span>
            <h2 className="text-4xl md:text-5xl font-bold text-gradient-premium mb-4">Bucket List</h2>
            <div className="w-16 h-1 bg-gradient-luxury rounded-full gold-glow"></div>
            <div className="flex items-center gap-4 mt-4">
              <p className="text-muted-foreground text-base">
                {completedCount} of {totalCount} completed
              </p>
              <Badge className="badge-gold text-sm px-3 py-1 font-semibold">
                {completionPercentage}%
              </Badge>
            </div>
          </motion.div>

          {/* Progress Bar */}
          <div className="mb-12">
            <div className="h-2 bg-muted rounded-full overflow-hidden border border-gold/20">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${completionPercentage}%` }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="h-full progress-gold rounded-full"
              />
            </div>
          </div>

          {/* Bucket List Items */}
          <div className="grid sm:grid-cols-2 gap-4">
            <AnimatePresence>
              {items.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ delay: index * 0.03 }}
                >
                  <div
                    onClick={() => toggleItem(item.id)}
                    className={`glass-card rounded-xl p-4 cursor-pointer transition-all hover:scale-[1.01] border border-gold/10 ${
                      item.completed ? "opacity-50" : ""
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      {/* Checkbox */}
                      <div className={`flex-shrink-0 ${item.completed ? "text-gold" : "text-muted-foreground/20"}`}>
                        <AnimatePresence mode="wait">
                          {item.completed ? (
                            <motion.div
                              key="check"
                              initial={{ scale: 0, rotate: -90 }}
                              animate={{ scale: 1, rotate: 0 }}
                              exit={{ scale: 0, rotate: 90 }}
                              transition={{ duration: 0.2 }}
                              className="icon-gold"
                            >
                              <Check className="h-4 w-4" />
                            </motion.div>
                          ) : (
                            <motion.div
                              key="circle"
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              exit={{ scale: 0 }}
                              transition={{ duration: 0.2 }}
                            >
                              <Circle className="h-4 w-4" />
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>

                      {/* Text */}
                      <p className={`text-sm leading-relaxed flex-1 ${
                        item.completed
                          ? "text-muted-foreground/40 line-through"
                          : "text-foreground"
                      }`}>
                        {item.text}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Quote */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-16 text-center text-muted-foreground text-base italic leading-relaxed max-w-lg mx-auto"
          >
            "The only limit to our realization of tomorrow is our doubts of today."
            <br />
            <span className="text-sm text-gold font-semibold">— Franklin D. Roosevelt</span>
          </motion.p>
        </div>
      </div>
    </section>
  );
}
