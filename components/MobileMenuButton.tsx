"use client";

import { Menu } from "lucide-react";
import { cn } from "@/lib/utils";

interface MobileMenuButtonProps {
  onClick: () => void;
}

export function MobileMenuButton({ onClick }: MobileMenuButtonProps) {
  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    console.log("Menu button clicked!");
    onClick();
  };

  return (
    <button
      onClick={handleClick}
      className={cn(
        "fixed top-4 left-4 z-[10] md:hidden p-4 bg-zinc-900 backdrop-blur-xl border-2 border-zinc-700 rounded-xl shadow-2xl",
        "hover:bg-zinc-800 hover:border-zinc-600 active:scale-95 transition-all duration-200 cursor-pointer"
      )}
      aria-label="Open menu"
      type="button"
    >
      <Menu className="h-6 w-6 text-white" />
    </button>
  );
}
