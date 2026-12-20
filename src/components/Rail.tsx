"use client";

import { useActive } from "@/lib/useActive";

const STOPS = [
  { id: "top", label: "Intro" },
  { id: "work", label: "Work" },
  { id: "engineering", label: "Engineering" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "research", label: "Research" },
  { id: "contact", label: "Contact" },
];
const IDS = STOPS.map((s) => s.id);

/** The numbered index down the left edge of wide screens. */
export default function Rail() {
  const active = useActive(IDS);
  return (
    <nav aria-label="Page index" className="rail">
      <ol>
        {STOPS.map((s, i) => (
          <li key={s.id}>
            <a href={`#${s.id}`} aria-current={active === s.id ? "true" : undefined}>
              <span>{String(i + 1).padStart(2, "0")}</span>
              {s.label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
