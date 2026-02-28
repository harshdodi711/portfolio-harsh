"use client";

import { usePathname } from "next/navigation";
import { Link } from "next-view-transitions";
import {
  X,
  Home,
  GraduationCap,
  Briefcase,
  Wrench,
  FolderOpen,
  ListTodo,
  Mail,
} from "lucide-react";
import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/", label: "Home", icon: Home },
  { href: "/education", label: "Education", icon: GraduationCap },
  { href: "/experience", label: "Experience", icon: Briefcase },
  { href: "/skills", label: "Skills", icon: Wrench },
  { href: "/projects", label: "Projects", icon: FolderOpen },
  { href: "/bucket-list", label: "Bucket List", icon: ListTodo },
  { href: "/contact", label: "Contact", icon: Mail },
];

interface MobileSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileSidebar({ isOpen, onClose }: MobileSidebarProps) {
  const pathname = usePathname();
  const prevPathname = useRef(pathname);

  useEffect(() => {
    if (prevPathname.current !== pathname) {
      onClose();
      prevPathname.current = pathname;
    }
  }, [pathname, onClose]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <>
      {/* Overlay */}
      <div
        className={`fixed inset-0 bg-foreground/20 backdrop-blur-sm z-[60] transition-opacity duration-200 md:hidden ${
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={onClose}
      />

      {/* Sidebar */}
      <div
        className={`fixed left-0 top-0 bottom-0 w-[280px] sm:w-80 glass-card border-r border-gold-500/20 z-[70] md:hidden transform transition-transform duration-300 ease-out ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 sm:p-6 border-b border-gold-500/10">
          <span className="font-semibold text-foreground text-base sm:text-lg">Navigation</span>
          <button
            onClick={onClose}
            className="p-3 text-muted-foreground hover:text-gold-500 rounded-lg hover:bg-gold-500/5 transition-colors tap-target"
            aria-label="Close menu"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Navigation Items */}
        <nav className="p-4 sm:p-6 space-y-2 overflow-y-auto h-[calc(100%-72px)]">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 sm:gap-4 px-4 py-3 sm:py-3 rounded-xl transition-all duration-200 group min-h-[48px] ${
                  isActive
                    ? "bg-gold-500 text-navy-900 font-medium shadow-luxury-md"
                    : "text-muted-foreground hover:text-gold-500 hover:bg-gold-500/5"
                }`}
              >
                <div className="relative flex-shrink-0">
                  <Icon className={cn(
                    "h-5 w-5 transition-transform duration-200 group-hover:scale-110",
                    isActive && "icon-gold"
                  )} />
                  {isActive && (
                    <div className="absolute inset-0 bg-gold-500/30 blur-md rounded-full" />
                  )}
                </div>
                <span className="text-sm sm:text-base">{item.label}</span>
                {isActive && (
                  <div className="ml-auto w-2 h-2 rounded-full bg-gold-500 shadow-gold-glow animate-pulse flex-shrink-0"></div>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Bottom decoration */}
        <div className="absolute bottom-6 left-6 right-6">
          <div className="h-0.5 bg-gradient-luxury rounded-full shadow-gold-glow relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-[shimmer_2s_infinite]" />
          </div>
        </div>
      </div>
    </>
  );
}
