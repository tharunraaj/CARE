"use client";

import { useEffect, useRef } from "react";

export default function ClickRipple() {
  const layer = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");

    function ripple(event: MouseEvent) {
      if (!layer.current || motion.matches || event.detail === 0 || event.button !== 0) return;

      for (const delay of [0, 100]) {
        const ring = document.createElement("span");
        ring.className = "care-ripple";
        ring.style.left = event.clientX + "px";
        ring.style.top = event.clientY + "px";
        layer.current.appendChild(ring);
        const animation = ring.animate(
          [
            { width: "6px", height: "6px", opacity: 0.95 },
            { width: "26px", height: "26px", opacity: 0 },
          ],
          { duration: 460, delay, easing: "ease-out", fill: "forwards" },
        );
        animation.onfinish = animation.oncancel = () => ring.remove();
      }
    }

    document.addEventListener("click", ripple, true);
    return () => document.removeEventListener("click", ripple, true);
  }, []);

  return <div ref={layer} className="care-ripple-layer" aria-hidden="true" />;
}
