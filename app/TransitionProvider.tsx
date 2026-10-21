"use client";

import { useRef, useEffect, ReactNode } from "react";
import { TransitionRouter } from "next-transition-router";
import gsap from "gsap";

const BLOCK_SIZE = 48;

interface TransitionProviderProps {
  children: ReactNode;
}

export default function TransitionProvider({ children }: TransitionProviderProps) {
  const transitionGridRef = useRef<HTMLDivElement>(null);
  const blocksRef = useRef<HTMLDivElement[]>([]);

  const createTransitionGrid = () => {
    if (!transitionGridRef.current) return;

    const container = transitionGridRef.current;
    container.innerHTML = "";
    blocksRef.current = [];

    const gridWidth = window.innerWidth;
    const gridHeight = window.innerHeight;

    // Anchor block edges on the viewport centre, matching the background grid.
    const offsetX = gridWidth / 2 - Math.ceil(gridWidth / 2 / BLOCK_SIZE) * BLOCK_SIZE;
    const offsetY = gridHeight / 2 - Math.ceil(gridHeight / 2 / BLOCK_SIZE) * BLOCK_SIZE;

    const columns = Math.ceil((gridWidth - offsetX) / BLOCK_SIZE);
    const rows = Math.ceil((gridHeight - offsetY) / BLOCK_SIZE);

    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < columns; col++) {
        const block = document.createElement("div");
        block.className = "transition-block";

        block.style.cssText = `
      width: ${BLOCK_SIZE}px;
      height: ${BLOCK_SIZE}px;
      left: ${col * BLOCK_SIZE + offsetX}px;
      top: ${row * BLOCK_SIZE + offsetY}px;
    `;

        container.appendChild(block);
        blocksRef.current.push(block);
      }
    }
    gsap.set(blocksRef.current, { opacity: 0 });
  };

  useEffect(() => {
    createTransitionGrid();
    window.addEventListener("resize", createTransitionGrid);

    return () => window.removeEventListener("resize", createTransitionGrid);
  }, []);

  return (
    <TransitionRouter
      auto
      leave={(next:any) => {
        const tween = gsap.to(blocksRef.current, {
          opacity: 1,
          duration: 0.08,
          ease: "power2.inOut",
          stagger: { amount: 0.4, from: "random" },
          onComplete: () => {
            next();
          },
        });

        return () => {
          tween.kill();
        };
      }}
      enter={(next) => {
        // Ensure blocks are visible immediately
        gsap.set(blocksRef.current, { opacity: 1 });

        const tween = gsap.to(blocksRef.current, {
          opacity: 0,
          duration: 0.08,
          delay: 0.1,
          ease: "power2.inOut",
          stagger: { amount: 0.3, from: "random" },
          onComplete: () => {
            next();
          },
        });

        return () => {
          tween.kill();
        };
      }}
    >
      <div 
        ref={transitionGridRef} 
        className="transition-grid" 
        style={{ 
          position: "fixed", 
          inset: 0, 
          zIndex: 9999, 
          pointerEvents: "none" 
        }} 
      />
      {children}
    </TransitionRouter>
  );
}
  