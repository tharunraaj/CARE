"use client";

import { useEffect } from "react";
import Lenis from "lenis";

export default function SmoothScroll() {
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    let scroll: Lenis | undefined;
    function syncMotion() {
      scroll?.destroy();
      scroll = motion.matches ? new Lenis({
        autoRaf: true,
        lerp: 0.115,
        allowNestedScroll: true,
        prevent: (element) => element.matches("textarea, select, [role=dialog]"),
      }) : undefined;
    }
    syncMotion();
    motion.addEventListener("change", syncMotion);
    return () => {
      motion.removeEventListener("change", syncMotion);
      scroll?.destroy();
    };
  }, []);
  return null;
}
