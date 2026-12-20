"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import PaletteButton from "./PaletteButton";
import { useActive } from "@/lib/useActive";

const LINKS = [
  { id: "work", label: "Work" },
  { id: "engineering", label: "Engineering" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "research", label: "Research" },
  { id: "contact", label: "Contact" },
];

const IDS = ["top", ...LINKS.map((l) => l.id)];

export default function Nav() {
  const active = useActive(IDS);
  const [solid, setSolid] = useState(false);
  const menu = useRef<HTMLDialogElement>(null);
  const close = () => menu.current?.close();

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="nav" data-solid={solid}>
      <div className="flex h-20 items-center gap-5 px-5 sm:px-10">
        <a href="#top" className="brand">
          <svg viewBox="0 0 44 40" aria-hidden="true">
            <path d="M3 37V16L12 4v33M12 22h10M22 37V4l10 12v21M32 4h9v33" />
          </svg>
          <span>
            Hossain Ahmmed
            <br />
            Taufiq
          </span>
        </a>
        <nav aria-label="Primary" className="nav-wide ml-auto">
          <ul className="flex items-center gap-7">
            {LINKS.map((l) => (
              <li key={l.id}>
                <a href={`#${l.id}`} aria-current={active === l.id ? "true" : undefined} className="nav-text nav-link">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a href="/resume.pdf" target="_blank" rel="noreferrer" className="nav-text nav-resume text-signal">
          Resume
        </a>
        <div className="nav-wide">
          <PaletteButton />
        </div>
        <button type="button" onClick={() => menu.current?.showModal()} aria-haspopup="dialog" className="nav-text nav-burger min-w-11 justify-center">
          <span className="max-[379px]:sr-only">Menu</span>
          <Menu className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
        </button>
      </div>
      <div aria-hidden="true" className="progress" />

      <dialog ref={menu} aria-label="Menu" className="menu">
        <div className="flex h-20 items-center justify-between gap-4 px-5 sm:px-10">
          {/* The palette opens over the page, so the menu closes first. */}
          <div onClick={close}>
            <PaletteButton />
          </div>
          <button type="button" onClick={close} className="nav-text flex items-center gap-3">
            Close
            <X className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>
        <nav aria-label="Primary" className="px-5 pb-10 sm:px-10">
          <ul>
            {LINKS.map((l, i) => (
              <li key={l.id} className="border-t border-rule">
                <a href={`#${l.id}`} onClick={close} className="menu-link">
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </dialog>
    </header>
  );
}
