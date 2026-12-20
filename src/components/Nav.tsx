"use client";

import { useEffect, useState } from "react";
import PaletteButton from "./PaletteButton";

const LINKS = [
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "research", label: "Research" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

export default function Nav() {
  const [active, setActive] = useState("");

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-40% 0px -55% 0px" },
    );
    ["top", ...LINKS.map((l) => l.id)].forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return (
    <header className="nav">
      <div className="flex h-16 items-center gap-4 px-5 sm:px-10">
        <a href="#top" className="display mr-auto whitespace-nowrap text-base !tracking-normal">
          H. A. Taufiq
        </a>
        <nav aria-label="Primary" className="nav-links">
          <ul className="flex items-center gap-6 whitespace-nowrap">
            {LINKS.map((l) => (
              <li key={l.id}>
                <a href={`#${l.id}`} aria-current={active === l.id ? "true" : undefined} className="meta nav-link">
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <a href="/resume.pdf" target="_blank" rel="noreferrer" className="meta nav-link !text-signal">
                Resume
              </a>
            </li>
          </ul>
        </nav>
        <PaletteButton />
      </div>
      <div aria-hidden="true" className="progress" />
    </header>
  );
}
