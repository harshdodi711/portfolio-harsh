"use client";

import { usePathname } from "next/navigation";
import { Link } from "next-view-transitions";
import {
  X,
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
import { useEffect, useRef } from "react";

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

interface MobileSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileSidebar({ isOpen, onClose }: MobileSidebarProps) {
  const pathname = usePathname();
  const prevPathname = useRef(pathname);

  console.log("MobileSidebar rendered with isOpen:", isOpen);

  // Close sidebar when route changes
  useEffect(() => {
    if (prevPathname.current !== pathname) {
      console.log("Route changed from", prevPathname.current, "to", pathname);
      onClose();
      prevPathname.current = pathname;
    }
  }, [pathname, onClose]);

  // Prevent body scroll when sidebar is open
  useEffect(() => {
    console.log("Sidebar isOpen changed to:", isOpen);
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
        className={cn(
          "fixed inset-0 bg-black/60 backdrop-blur-sm z-[60] md:hidden transition-opacity duration-300",
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        )}
        onClick={onClose}
      />

      {/* Sidebar */}
      <div
        className={cn(
          "fixed left-0 top-0 bottom-0 w-72 bg-zinc-950 border-r border-zinc-800 z-[70] md:hidden transform transition-transform duration-300 ease-out",
          isOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-zinc-800">
          <h2 className="text-lg font-semibold text-white">Menu</h2>
          <button
            onClick={onClose}
            className="p-2 text-zinc-400 hover:text-white transition-colors rounded-lg hover:bg-zinc-900"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Navigation Items */}
        <nav className="p-4 space-y-1 overflow-y-auto h-[calc(100%-73px)]">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200",
                  isActive
                    ? "bg-white text-black font-medium"
                    : "text-zinc-400 hover:text-white hover:bg-zinc-900"
                )}
              >
                <Icon className="h-5 w-5 flex-shrink-0" />
                <span className="text-sm">{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>
    </>
  );
}
