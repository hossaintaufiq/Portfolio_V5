"use client";

import { useEffect, useState } from "react";
import { Network, X } from "lucide-react";
import ArchDiagram from "./ArchDiagram";
import type { Architecture } from "@/data/architectures";
import { goTo } from "@/lib/nav";

const EVENT = "toggle-design";
type Detail = { id: string; force?: boolean };

/** Ask a project's system design to open (or flip), then scroll to it. */
export function showDesign(id: string, force?: boolean) {
  window.dispatchEvent(new CustomEvent<Detail>(EVENT, { detail: { id, force } }));
  window.setTimeout(() => goTo(`${id}-design`), 60);
}

export function DesignButton({ id }: { id: string }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = (e: Event) => {
      const d = (e as CustomEvent<Detail>).detail;
      if (d.id === id) setOpen((o) => d.force ?? !o);
    };
    window.addEventListener(EVENT, on);
    return () => window.removeEventListener(EVENT, on);
  }, [id]);
  return (
    <button
      type="button"
      aria-expanded={open}
      aria-controls={`${id}-design`}
      onClick={() => (open ? window.dispatchEvent(new CustomEvent<Detail>(EVENT, { detail: { id, force: false } })) : showDesign(id, true))}
      className="inline-flex items-center gap-2 border border-signal px-3.5 py-2 text-sm font-semibold text-signal hover:bg-signal hover:text-white"
    >
      <Network className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
      {open ? "Hide system design" : "System design"}
    </button>
  );
}

export function DesignPanel({ id, arch }: { id: string; arch: Architecture }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = (e: Event) => {
      const d = (e as CustomEvent<Detail>).detail;
      if (d.id === id) setOpen((o) => d.force ?? !o);
    };
    window.addEventListener(EVENT, on);
    return () => window.removeEventListener(EVENT, on);
  }, [id]);
  return (
    <div id={`${id}-design`} className="scroll-mt-24">
      {open && (
        <div className="pt-6">
          <ArchDiagram arch={arch} />
          <button
            type="button"
            onClick={() =>
              window.dispatchEvent(new CustomEvent<Detail>(EVENT, { detail: { id, force: false } }))
            }
            className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-muted underline underline-offset-4 hover:text-signal"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
            Hide system design
          </button>
        </div>
      )}
    </div>
  );
}
