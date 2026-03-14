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
    <div className="fixed z-50
      left-1/2 top-auto bottom-6 -translate-x-1/2
      md:left-[12%] md:top-1/2 md:-translate-y-1/2 md:bottom-auto md:translate-x-0">
      <div className="flex items-center gap-2 px-4 py-2.5 bg-background/90 backdrop-blur-md border border-border/50 rounded-3xl shadow-xl
        md:flex-col md:px-3 md:py-2.5">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center justify-center w-12 h-12 rounded-2xl transition-all duration-300",
                isActive
                  ? "bg-primary text-primary-foreground shadow-md scale-110"
                  : "text-muted-foreground hover:bg-muted/50 hover:text-foreground hover:scale-110"
              )}
              title={item.label}
            >
              <Icon className="w-5 h-5" />
            </Link>
          );
        })}
        <div className=" bg-border/50 mx-1 md:mx-0 md:my-1" />
        <div className="flex items-center justify-center w-12 h-12">
          <ThemeToggle />
        </div>
      </div>
    </div>
  );
}
