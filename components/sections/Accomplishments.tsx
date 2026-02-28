"use client";

import { Badge } from "@/components/ui/badge";
import { accomplishments } from "@/lib/data";
import { Trophy } from "lucide-react";
import { motion } from "framer-motion";

export function Accomplishments() {
  return (
    <section className="py-24 bg-navy relative overflow-hidden">
      {/* Background gold accents */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-gold/5 rounded-full blur-3xl"></div>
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
            <span className="text-gradient-luxury text-xs font-bold tracking-[0.2em] uppercase mb-3 block text-glow-subtle">Recognition</span>
            <h2 className="text-4xl md:text-5xl font-bold text-gradient-premium mb-4">Accomplishments</h2>
            <div className="w-16 h-1 bg-gradient-luxury rounded-full gold-glow"></div>
            <p className="text-muted-foreground mt-4 text-base">
              Recognition and achievements throughout my career
            </p>
          </motion.div>

          {/* Accomplishments Grid */}
          <div className="grid sm:grid-cols-2 gap-6">
            {accomplishments.map((acc, index) => (
              <motion.div
                key={acc.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.08, duration: 0.5 }}
              >
                <div className="glass-card glass-card-hover luxury-border-animated rounded-2xl p-6 h-full">
                  <div className="flex items-start gap-4">
                    {/* Trophy Icon */}
                    <div className="p-3 bg-gradient-to-br from-gold/25 to-gold/10 rounded-2xl border border-gold/30 gold-glow flex-shrink-0">
                      <Trophy className="h-6 w-6 text-gold icon-gold" />
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <h3 className="text-foreground font-bold text-base mb-2 leading-tight">
                        {acc.title}
                      </h3>
                      <p className="text-muted-foreground text-sm mb-2">{acc.organization}</p>
                      <p className="text-muted-foreground/70 text-sm leading-relaxed mb-3">
                        {acc.description}
                      </p>
                      <Badge className="badge-gold text-xs px-3 py-1 font-semibold">
                        {acc.year}
                      </Badge>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
