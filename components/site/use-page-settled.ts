"use client";

import { useEffect, useState } from "react";

/** True once the page has loaded and the browser is idle, so heavy extras never delay the content. */
export function usePageSettled() {
  const [settled, setSettled] = useState(false);
  useEffect(() => {
    let cancel = () => {};
    const settle = () => {
      // Safari has no requestIdleCallback.
      if (typeof window.requestIdleCallback === "function") {
        const id = window.requestIdleCallback(() => setSettled(true), { timeout: 2000 });
        cancel = () => window.cancelIdleCallback(id);
      } else {
        const id = setTimeout(() => setSettled(true), 200);
        cancel = () => clearTimeout(id);
      }
    };
    if (document.readyState === "complete") settle();
    else window.addEventListener("load", settle, { once: true });
    return () => {
      window.removeEventListener("load", settle);
      cancel();
    };
  }, []);
  return settled;
}
