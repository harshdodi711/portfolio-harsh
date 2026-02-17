"use client";

import { usePathname } from "next/navigation";
import { Link } from "next-view-transitions";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import {
  Home,
  User,
  Briefcase,
  Wrench,
  FolderOpen,
  Rocket,
  ListTodo,
  BookOpen,
  Mail,
} from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/", label: "Home", icon: Home },
  { href: "/about", label: "About", icon: User },
  { href: "/experience", label: "Experience", icon: Briefcase },
  { href: "/skills", label: "Skills", icon: Wrench },
  { href: "/projects", label: "Projects", icon: FolderOpen },
  { href: "/freelance", label: "Freelance", icon: Rocket },
  { href: "/bucket-list", label: "Bucket List", icon: ListTodo },
  { href: "/blogs", label: "Blogs", icon: BookOpen },
  { href: "/contact", label: "Contact", icon: Mail },
];

export function DockNav() {
  const pathname = usePathname();

  return (
    <TooltipProvider delayDuration={200}>
      {/* Desktop Dock Navigation */}
      <div className="hidden md:block fixed bottom-6 left-1/2 -translate-x-1/2 z-50 group">
        <div className="flex items-center gap-1 px-3 py-2 bg-white/80 dark:bg-zinc-900/90 backdrop-blur-xl border border-zinc-200 dark:border-zinc-800 rounded-2xl shadow-xl dark:shadow-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-y-4 group-hover:translate-y-0">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;

            return (
              <Tooltip key={item.href}>
                <TooltipTrigger asChild>
                  <Link
                    href={item.href}
                    className={cn(
                      "relative p-3 rounded-xl transition-all duration-300 group",
                      "hover:bg-zinc-100 dark:hover:bg-zinc-800 hover:-translate-y-2",
                      isActive && "bg-zinc-100 dark:bg-zinc-800 -translate-y-2 shadow-lg dark:shadow-none"
                    )}
                  >
                    {/* Active indicator */}
                    {isActive && (
                      <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-zinc-900 dark:bg-white rounded-full shadow-sm" />
                    )}

                    <Icon
                      className={cn(
                        "h-5 w-5 transition-colors",
                        isActive ? "text-zinc-900 dark:text-white" : "text-zinc-500 dark:text-zinc-400 group-hover:text-zinc-700 dark:group-hover:text-zinc-300"
                      )}
                    />
                  </Link>
                </TooltipTrigger>
                <TooltipContent
                  side="top"
                  sideOffset={8}
                  className="bg-zinc-100 dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700 text-zinc-900 dark:text-white text-sm px-3 py-1.5 [&[data-state=delayed-open]]:data-[side=top]:animate-in [&[data-state=delayed-open]]:data-[side=bottom]:animate-in [&[data-state=delayed-open]]:fade-in-0 [&[data-state=delayed-open]]:zoom-in-95"
                >
                  {item.label}
                  <style>{`
                    [data-radix-tooltip-arrow] {
                      background-color: rgb(244 244 245);
                    }
                    .dark [data-radix-tooltip-arrow] {
                      background-color: rgb(39 39 42);
                    }
                  `}</style>
                </TooltipContent>
              </Tooltip>
            );
          })}
        </div>
      </div>
    </TooltipProvider>
  );
}
