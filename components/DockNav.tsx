"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { Home, User, FolderOpen, FileText } from "lucide-react";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "@/components/ThemeToggle";
import { useState } from "react";

const navItems = [
  { href: "/", label: "Home", icon: Home },
  { href: "/about", label: "About", icon: User },
  { href: "/projects", label: "Projects", icon: FolderOpen },
  { href: "/blog", label: "Blog", icon: FileText },
];

function NavItem({ item, isActive }: { item: typeof navItems[0]; isActive: boolean }) {
  const [showTooltip, setShowTooltip] = useState(false);
  const Icon = item.icon;

  return (
    <div
      className="relative"
      onMouseEnter={() => setShowTooltip(true)}
      onMouseLeave={() => setShowTooltip(false)}
    >
      <Link
        href={item.href}
        className={cn(
          "flex items-center justify-center w-12 h-12 rounded-2xl transition-all duration-300",
          isActive
            ? "bg-primary text-primary-foreground shadow-md scale-110"
            : "text-muted-foreground hover:bg-muted/50 hover:text-foreground hover:scale-110"
        )}
      >
        <Icon className="w-5 h-5" />
      </Link>

      {/* Tooltip */}
      {showTooltip && (
        <div
          className={cn(
            "absolute left-full ml-3 px-3 py-1.5 bg-foreground text-background text-sm font-medium rounded-lg shadow-lg whitespace-nowrap pointer-events-none",
            "animate-in fade-in slide-in-from-left-2 duration-200",
            "md:left-full md:ml-3 md:top-1/2 md:-translate-y-1/2",
            "md:bottom-auto md:top-1/2",
            // Mobile: show above
            "max-md:left-1/2 max-md:-translate-x-1/2 max-md:bottom-full max-md:mb-2"
          )}
        >
          {item.label}
          {/* Arrow */}
          <div
            className={cn(
              "absolute w-2 h-2 bg-foreground rotate-45",
              "md:left-0 md:-ml-1 md:top-1/2 md:-translate-y-1/2",
              "max-md:left-1/2 max-md:-translate-x-1/2 max-md:top-full max-md:-mt-1"
            )}
          />
        </div>
      )}
    </div>
  );
}

export function DockNav() {
  const pathname = usePathname();

  return (
    <div className="fixed z-50
      left-1/2 top-auto bottom-6 -translate-x-1/2
      md:left-[12%] md:top-1/2 md:-translate-y-1/2 md:bottom-auto md:translate-x-0">
      <div className="flex items-center gap-2 px-4 py-2.5 bg-background/90 backdrop-blur-md border border-border/50 rounded-3xl shadow-xl
        md:flex-col md:px-3 md:py-2.5">
        {navItems.map((item) => (
          <NavItem key={item.href} item={item} isActive={pathname === item.href} />
        ))}
        <div className=" bg-border/50 mx-1 md:mx-0 md:my-1" />
        <div className="flex items-center justify-center w-12 h-12">
          <ThemeToggle />
        </div>
      </div>
    </div>
  );
}
