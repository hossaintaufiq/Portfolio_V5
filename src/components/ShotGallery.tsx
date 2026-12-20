"use client";

import Image from "next/image";
import { useState } from "react";

/** One large screenshot, with named buttons when there are more. */
export default function ShotGallery({ name, shots }: { name: string; shots: { src: string; label: string }[] }) {
  const [active, setActive] = useState(0);
  const shot = shots[active];
  return (
    <figure className="min-w-0 self-start">
      <a href={shot.src} target="_blank" rel="noreferrer" className="block border border-rule">
        <Image
          src={shot.src}
          alt={`${name}: ${shot.label} screen. Opens full size.`}
          width={1440}
          height={900}
          sizes="(min-width: 1024px) 580px, 100vw"
          className="aspect-[16/10] w-full object-cover object-top"
        />
      </a>
      {shots.length > 1 && (
        <figcaption className="mt-3 flex flex-wrap gap-2">
          {shots.map((s, i) => (
            <button
              key={s.src}
              type="button"
              aria-pressed={i === active}
              onClick={() => setActive(i)}
              className={`min-h-11 cursor-pointer border px-3 text-sm font-medium ${
                i === active ? "border-signal bg-signal/15" : "border-rule text-muted hover:text-ink"
              }`}
            >
              {s.label}
            </button>
          ))}
        </figcaption>
      )}
    </figure>
  );
}
