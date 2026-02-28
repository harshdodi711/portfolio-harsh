"use client";

import { useState, useEffect } from "react";
import { VerticalNav } from "./VerticalNav";
import { MobileSidebar } from "./MobileSidebar";
import { MobileMenuButton } from "./MobileMenuButton";

export function Navigation() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleOpenMenu = () => {
    setIsMobileMenuOpen(true);
  };

  const handleCloseMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      {/* Desktop Vertical Navigation */}
      <VerticalNav />

      {/* Mobile Menu Button */}
      <MobileMenuButton onClick={handleOpenMenu} />

      {/* Mobile Sidebar */}
      <MobileSidebar
        isOpen={isMobileMenuOpen}
        onClose={handleCloseMenu}
      />
    </>
  );
}
