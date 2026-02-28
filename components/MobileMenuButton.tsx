"use client";

import { Menu } from "lucide-react";

interface MobileMenuButtonProps {
  onClick: () => void;
}

export function MobileMenuButton({ onClick }: MobileMenuButtonProps) {
  return (
    <button
      onClick={onClick}
      className="fixed top-4 sm:top-5 left-4 sm:left-5 z-40 p-3 glass-card border border-gold-500/30 rounded-xl hover:border-gold-500 hover:shadow-gold-glow hover:scale-105 transition-all group tap-target flex lg:!hidden"
      aria-label="Open menu"
      type="button"
    >
      <Menu className="h-5 w-5 text-foreground group-hover:text-gold-500 group-hover:icon-gold transition-all" />
    </button>
  );
}
