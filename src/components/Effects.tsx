"use client";

import { useEffect } from "react";

/** On desktop, elements marked data-magnetic lean toward the pointer. */
export default function Effects() {
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;
    let held: HTMLElement | null = null;
    const move = (e: PointerEvent) => {
      const magnet = (e.target as Element).closest<HTMLElement>("[data-magnetic]");
      if (held && held !== magnet) held.style.translate = "";
      held = magnet;
      if (!magnet) return;
      const r = magnet.getBoundingClientRect();
      magnet.style.translate = `${(e.clientX - r.left - r.width / 2) * 0.18}px ${(e.clientY - r.top - r.height / 2) * 0.3}px`;
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);

  return null;
}
