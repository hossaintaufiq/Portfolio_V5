"use client";

import { useEffect, useState, type KeyboardEvent, type ReactNode } from "react";

/**
 * One highlighted project at a time. Every panel is rendered on the server
 * and only hidden, so the text stays in the page for search engines.
 */
export default function ProjectTabs({
  tabs,
  panels,
}: {
  tabs: { id: string; name: string; kind: string }[];
  panels: ReactNode[];
}) {
  const [active, setActive] = useState(0);

  // A link such as /#corvexa opens that project.
  useEffect(() => {
    const fromHash = () => {
      const id = window.location.hash.slice(1);
      const i = tabs.findIndex((t) => t.id === id);
      if (i < 0) return;
      setActive(i);
      document.getElementById("work")?.scrollIntoView();
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, [tabs]);

  const onKey = (e: KeyboardEvent) => {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    const next =
      e.key === "Home" ? 0 : e.key === "End" ? tabs.length - 1 : step ? (active + step + tabs.length) % tabs.length : -1;
    if (next < 0) return;
    e.preventDefault();
    setActive(next);
    document.getElementById(`${tabs[next].id}-tab`)?.focus();
  };

  return (
    <>
      <div role="tablist" aria-label="Highlighted projects" onKeyDown={onKey} className="grid grid-cols-2 border-b border-rule lg:grid-cols-4">
        {tabs.map((t, i) => (
          <button
            key={t.id}
            id={`${t.id}-tab`}
            type="button"
            role="tab"
            aria-selected={i === active}
            aria-controls={t.id}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            className={`cursor-pointer border-b-2 px-4 py-4 text-left transition-colors focus-visible:-outline-offset-2! sm:px-6 sm:py-5 ${
              i === active ? "border-signal bg-[var(--surface-hover)]" : "border-transparent text-muted hover:text-ink"
            }`}
          >
            <span className="block font-serif text-base font-semibold leading-tight sm:text-lg">{t.name}</span>
            <span className="mt-1 block text-xs text-muted sm:text-sm">{t.kind}</span>
          </button>
        ))}
      </div>
      {panels.map((panel, i) => (
        <div
          key={tabs[i].id}
          id={tabs[i].id}
          role="tabpanel"
          aria-labelledby={`${tabs[i].id}-tab`}
          hidden={i !== active}
          className="stage-panel p-5 sm:p-8 lg:p-12"
        >
          {panel}
        </div>
      ))}
    </>
  );
}
