"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { Home, User, FolderOpen } from "lucide-react";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "@/components/ThemeToggle";

const navItems = [
  { href: "/", label: "Home", icon: Home },
  { href: "/about", label: "About", icon: User },
  { href: "/projects", label: "Projects", icon: FolderOpen },
];

export function DockNav() {
  const pathname = usePathname();

  return (
    <div className="fixed top-4 sm:bottom-6 left-1/2 -translate-x-1/2 z-50">
      <div className="flex items-center gap-1 sm:gap-1.5 px-2 sm:px-3 py-2 sm:py-2.5 bg-background/90 backdrop-blur-md border border-border/50 rounded-full shadow-xl max-w-[95vw] sm:max-w-none overflow-x-auto">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-1.5  px-3 py-2 rounded-full transition-all duration-300 whitespace-nowrap",
                isActive
                  ? "bg-primary text-primary-foreground shadow-md scale-105"
                  : "text-muted-foreground hover:bg-muted/50 hover:text-foreground hover:scale-105"
              )}
              title={item.label}
            >
              <Icon className="w-4 h-4  shrink-0" />
              <span className="text-xs sm:text-sm font-medium hidden xs:inline">
                {item.label}
              </span>
            </Link>
          );
        })}
        <div className="w-px h-5 sm:h-6 bg-border/50 mx-1" />
        <ThemeToggle />
      </div>
    </div>
  );
}
