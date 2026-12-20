"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Loads the 3D scene after the page is readable. Drawn rings stand in while it
 * loads, and stay if WebGL is missing.
 */
export default function Universe() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = canvas.current;
    if (!el) return;
    let dispose: (() => void) | undefined;
    let cancelled = false;
    const start = async () => {
      try {
        const { mountUniverse } = await import("@/lib/universe");
        if (cancelled) return;
        dispose = mountUniverse(el, {
          compact: window.matchMedia("(max-width: 900px), (pointer: coarse)").matches,
          still: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
        });
        setReady(true);
      } catch {
        /* no WebGL: the drawn fallback remains */
      }
    };
    const idle = window.setTimeout(start, 200);
    return () => {
      cancelled = true;
      window.clearTimeout(idle);
      dispose?.();
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      <div className={`fallback ${ready ? "opacity-0" : ""}`}>
        <i />
        <i />
        <i />
      </div>
      <canvas ref={canvas} className={`h-full w-full transition-opacity duration-1000 ${ready ? "opacity-100" : "opacity-0"}`} />
    </div>
  );
}
