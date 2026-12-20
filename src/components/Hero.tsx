"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Mouse, Play, X } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";

type Scene = { ready: Promise<void>; explore: (on: boolean) => void; dispose: () => void };

export default function Hero() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const scene = useRef<Scene | null>(null);
  const [live, setLive] = useState(false);
  const [exploring, setExploring] = useState(false);

  // A still of the scene shows at once; the 3D loads once the browser is idle.
  useEffect(() => {
    const el = canvas.current;
    if (!el) return;
    let cancelled = false;
    let wait = 0;
    const start = async () => {
      try {
        const { mountHero } = await import("@/lib/heroscene");
        if (cancelled) return;
        scene.current = mountHero(el, {
          compact: window.matchMedia("(max-width: 900px), (pointer: coarse)").matches,
          still: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
        });
        await scene.current.ready;
        if (!cancelled) setLive(true);
      } catch {
        /* no capable GPU: the still stays */
      }
    };
    const queue = () => {
      wait = window.setTimeout(() => (window.requestIdleCallback ?? window.setTimeout)(() => void start()), 400);
    };
    if (document.readyState === "complete") queue();
    else window.addEventListener("load", queue, { once: true });
    return () => {
      cancelled = true;
      window.removeEventListener("load", queue);
      window.clearTimeout(wait);
      scene.current?.dispose();
      scene.current = null;
    };
  }, []);

  useEffect(() => {
    scene.current?.explore(exploring);
    if (!exploring) return;
    window.scrollTo({ top: 0 });
    const key = (e: KeyboardEvent) => e.key === "Escape" && setExploring(false);
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [exploring]);

  return (
    <section id="top" data-exploring={exploring} className="hero">
      <div aria-hidden="true" className="hero-scene">
        <picture>
          <source media="(max-width: 899px)" srcSet="/hero-poster-tall.webp" />
          <img src="/hero-poster.webp" alt="" fetchPriority="high" className="h-full w-full object-cover" />
        </picture>
        <canvas ref={canvas} className={`absolute inset-0 h-full w-full transition-opacity duration-[1400ms] ${live ? "opacity-100" : "opacity-0"}`} />
      </div>
      <div aria-hidden="true" className="hero-shade" />

      <div className="hero-body hero-ui">
        <h1 className="hero-title">
          <span className="line">
            <span>I build</span>
          </span>
          <span className="line">
            <span>intelligent</span>
          </span>
          <span className="line">
            <span>
              systems<em aria-hidden="true" />
            </span>
          </span>
        </h1>
        <p className="hero-role">Backend AI Engineer · Distributed Systems / Applied AI</p>
        <p className="hero-blurb">Engineering intelligent products, scalable backend systems, and applied AI experiences.</p>
        <ul className="hero-actions">
          <li>
            <button type="button" onClick={() => setExploring(true)} disabled={!live}>
              <span className="orb" aria-hidden="true">
                <Play className="h-3.5 w-3.5" />
              </span>
              Explore the universe
            </button>
          </li>
          <li>
            <a href="#work">
              View selected work <ArrowRight className="h-3.5 w-3.5 text-signal" aria-hidden="true" />
            </a>
          </li>
          <li>
            <a href="#contact">Contact</a>
          </li>
        </ul>
      </div>

      <div className="hero-foot hero-ui">
        <a href="#about" className="flex min-h-11 items-center gap-4">
          <Mouse className="h-6 w-6" strokeWidth={1.25} aria-hidden="true" />
          Scroll to explore
        </a>
        <p className="hidden sm:block">{PORTFOLIO_DATA.identity.location} · Code · Build · Innovate</p>
      </div>

      {exploring && (
        <button type="button" autoFocus onClick={() => setExploring(false)} className="hero-exit">
          <X className="h-4 w-4" aria-hidden="true" />
          Back to intro
        </button>
      )}
    </section>
  );
}
