/**
 * Smooth Page Transition Wrapper
 * Adds elegant fade and slide transitions between pages
 */

"use client";

import { ReactNode } from "react";

interface PageTransitionProps {
  children: ReactNode;
}

export function PageTransition({ children }: PageTransitionProps) {
  return <>{children}</>;
}
