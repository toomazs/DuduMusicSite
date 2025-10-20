"use client";

import { useEffect } from "react";

export function PageLoaded() {
  useEffect(() => {
    // Force scroll to top immediately
    if (typeof window !== "undefined") {
      // Restore scroll immediately
      window.history.scrollRestoration = "manual";
      window.scrollTo(0, 0);
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    }

    // Add loaded class after mount to prevent transition flicker
    const timer = setTimeout(() => {
      document.body.classList.add("loaded");
    }, 50);

    return () => clearTimeout(timer);
  }, []);

  return null;
}
