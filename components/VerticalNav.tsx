"use client";

import { usePathname } from "next/navigation";
import { Link } from "next-view-transitions";
import {
  Home,
  GraduationCap,
  Briefcase,
  Wrench,
  FolderOpen,
  ListTodo,
  Mail,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

const navItems = [
  { href: "/", label: "Home", icon: Home },
  { href: "/education", label: "Education", icon: GraduationCap },
  { href: "/experience", label: "Experience", icon: Briefcase },
  { href: "/skills", label: "Skills", icon: Wrench },
  { href: "/projects", label: "Projects", icon: FolderOpen },
  { href: "/bucket-list", label: "Bucket List", icon: ListTodo },
  { href: "/contact", label: "Contact", icon: Mail },
];

export function VerticalNav() {
  const pathname = usePathname();

  return (
    <>
      {/* Desktop Floating Dock */}
      <motion.nav
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="hidden lg:flex fixed left-6 top-1/2 -translate-y-1/2 flex-col items-center z-50"
      >
        <div className="relative">
          {/* Dock Container */}
          <div className="bg-[hsl(var(--card)_/_0.8)] backdrop-blur-xl rounded-[26px] p-2.5 border border-gold-500/20 shadow-[0_8px_32px_rgb(0_0_0_/_0.5)] relative overflow-hidden">
            {/* Navigation Items */}
            <nav className="flex flex-col items-center gap-1.5">
              {navItems.map((item, index) => {
                const isActive = pathname === item.href;
                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05, duration: 0.4 }}
                  >
                    <Link
                      href={item.href}
                      className={cn(
                        "relative flex items-center justify-center w-11 h-11 rounded-xl transition-all duration-300 group",
                        isActive
                          ? "text-navy-900"
                          : "text-muted-foreground hover:text-gold-500 hover:bg-gold-500/10"
                      )}
                      style={isActive ? {
                        backgroundColor: 'hsl(45 60% 52%)',
                        boxShadow: '0 0 20px hsl(45 60% 52% / 0.4)'
                      } : undefined}
                    >
                      {/* Icon */}
                      <Icon className={cn(
                        "h-[18px] w-[18px] transition-transform duration-300 group-hover:scale-110"
                      )} />

                      {/* Active glow effect behind */}
                      {isActive && (
                        <motion.div
                          layoutId="dockGlow"
                          className="absolute -inset-1 rounded-xl bg-gold-400/30 blur-xl"
                          transition={{ type: "spring", stiffness: 300, damping: 25 }}
                        />
                      )}
                    </Link>
                  </motion.div>
                );
              })}
            </nav>
          </div>

          {/* Outer glow ring */}
          <div className="absolute -inset-[1px] rounded-[26px] bg-gradient-to-b from-gold-500/30 via-transparent to-gold-500/30 pointer-events-none -z-10" />
        </div>
      </motion.nav>

      {/* Spacer for desktop */}
      <div className="hidden lg:block w-24 flex-shrink-0" />
    </>
  );
}
