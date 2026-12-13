"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown, Network } from "lucide-react";
import { showDesign } from "./DesignToggle";

const DESIGNS: [id: string, name: string][] = [
  ["softlligence-cloud", "Softlligence Manufacturing Cloud"],
  ["shorborno-cloud", "Shorborno Cloud"],
  ["kia-bangladesh", "Kia Bangladesh"],
  ["playpen-school", "Playpen School"],
  ["mango-ev", "Mango Electric Vehicle"],
  ["lucy-ai-assistant", "Lucy"],
];

/** Button that opens a list of the system designs and jumps to the chosen one. */
export default function SystemDesignButton({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const away = (e: Event) => {
      if (!box.current?.contains(e.target as Node)) setOpen(false);
    };
    const esc = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      box.current?.querySelector("button")?.focus();
    };
    document.addEventListener("pointerdown", away);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("pointerdown", away);
      document.removeEventListener("keydown", esc);
    };
  }, [open]);

  const trigger =
    tone === "dark"
      ? "border-white/40 hover:bg-white/10"
      : "border-ink/35 hover:bg-[var(--surface-hover)]";

  return (
    <div ref={box} className="relative inline-block">
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen((o) => !o)}
        className={`inline-flex items-center justify-center gap-2 border px-5 py-3 text-sm font-semibold ${trigger}`}
      >
        <Network className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
        System designs
        <ChevronDown
          className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`}
          strokeWidth={2}
          aria-hidden="true"
        />
      </button>
      {open && (
        <ul className="absolute left-0 top-full z-30 mt-2 w-72 max-w-[85vw] border border-rule bg-[var(--page-a)] py-1 text-left text-sm font-medium text-ink shadow-xl shadow-black/30">
          {DESIGNS.map(([id, name]) => (
            <li key={id}>
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  showDesign(id, true);
                }}
                className="block w-full px-4 py-3 text-left hover:bg-signal/10 focus-visible:-outline-offset-2! focus-visible:outline-signal!"
              >
                {name}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
