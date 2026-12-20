"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

/**
 * A product's captures, flat and uncropped. One shows at a time; with more, the
 * arrows or a swipe move between them.
 */
export default function Screens({ name, shots }: { name: string; shots: { src: string; label: string }[] }) {
  const track = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);
  const many = shots.length > 1;

  const go = (i: number) => {
    const el = track.current;
    if (!el) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: ((i + shots.length) % shots.length) * el.clientWidth, behavior: calm ? "auto" : "smooth" });
  };

  return (
    <figure aria-roledescription={many ? "carousel" : undefined} aria-label={many ? `${name} screenshots` : undefined}>
      <ul
        ref={track}
        onScroll={(e) => setActive(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
        className={many ? "slides" : "pan"}
      >
        {shots.map((s, i) => (
          <li key={s.src}>
            <a href={s.src} target="_blank" rel="noreferrer" tabIndex={i === active ? undefined : -1} className="screen">
              <Image
                src={s.src}
                alt={`${name}: ${s.label}. Opens full size.`}
                width={1440}
                height={900}
                quality={90}
                sizes={`(min-width: 1520px) 820px, (min-width: 1024px) 56vw, ${many ? "100vw" : "(min-width: 640px) 100vw, 200vw"}`}
                className="h-auto w-full"
              />
            </a>
          </li>
        ))}
      </ul>
      <figcaption className="meta mt-3 flex min-h-11 items-center justify-between gap-3">
        <span aria-live="polite">{shots[active].label}</span>
        {many ? (
          <span className="flex items-center gap-3">
            <button type="button" onClick={() => go(active - 1)} aria-label="Previous screenshot" className="arrow">
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <span>
              {active + 1} / {shots.length}
            </span>
            <button type="button" onClick={() => go(active + 1)} aria-label="Next screenshot" className="arrow">
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </span>
        ) : (
          <span className="sm:hidden">Swipe to look around</span>
        )}
      </figcaption>
    </figure>
  );
}
