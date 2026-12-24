"use client";

import { useSyncExternalStore } from "react";
import { AGENTS_KEY, REDUCED_MOTION } from "./agents-store-boot";

// Whether the agents (and all other automatic motion) are running.
// The source of truth is <html data-agents>, set before first paint by the
// inline script in agents-store-boot.ts so content never flashes.

const listeners = new Set<() => void>();

const isRunning = () => document.documentElement.dataset.agents === "on";

export function setAgentsRunning(on: boolean) {
  document.documentElement.dataset.agents = on ? "on" : "off";
  try {
    localStorage.setItem(AGENTS_KEY, on ? "on" : "off");
  } catch {
    // Storage can be blocked; the choice then lasts for this page view only.
  }
  listeners.forEach((notify) => notify());
}

const subscribe = (notify: () => void) => {
  listeners.add(notify);
  return () => {
    listeners.delete(notify);
  };
};

export const useAgentsRunning = () => useSyncExternalStore(subscribe, isRunning, () => true);

export const useReducedMotion = () =>
  useSyncExternalStore(
    (notify) => {
      const query = matchMedia(REDUCED_MOTION);
      query.addEventListener("change", notify);
      return () => query.removeEventListener("change", notify);
    },
    () => matchMedia(REDUCED_MOTION).matches,
    () => false,
  );
