"use client";

import { useState, useEffect } from "react";
import { DockNav } from "./DockNav";
import { MobileSidebar } from "./MobileSidebar";
import { MobileMenuButton } from "./MobileMenuButton";
import { ThemeToggle } from "./ThemeToggle";

export function Navigation() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Log state changes for debugging
  useEffect(() => {
    console.log("Mobile menu open:", isMobileMenuOpen);
  }, [isMobileMenuOpen]);

  const handleOpenMenu = () => {
    console.log("Opening menu");
    setIsMobileMenuOpen(true);
  };

  const handleCloseMenu = () => {
    console.log("Closing menu");
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      {/* Theme Toggle - Always visible */}
      <div className="fixed top-4 right-4 z-50">
        <ThemeToggle />
      </div>

      {/* Mobile Menu Button */}
      <MobileMenuButton onClick={handleOpenMenu} />

      {/* Mobile Sidebar */}
      <MobileSidebar
        isOpen={isMobileMenuOpen}
        onClose={handleCloseMenu}
      />

      {/* Desktop Dock Navigation */}
      <DockNav />
    </>
  );
}
