"use client";

import { useState } from "react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";
import { NAMES } from "@/data/projects";
import { goTo } from "@/lib/nav";
import Chapter from "./Chapter";

const { skills, projects } = PORTFOLIO_DATA;

const plain = (s: string) => s.toLowerCase().replace(/\.js\b/g, "").replace(/[^a-z0-9+]/g, "");

const builtWith = (skill: string) => projects.filter((p) => p.technologies.some((t) => plain(t) === plain(skill)));

/** Each discipline is an orbit; each skill can show where it has been used. */
export default function Capabilities() {
  const [group, setGroup] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const current = skills[group];
  const used = picked ? builtWith(picked) : [];

  return (
    <section id="skills" aria-label="Skills" className="px-5 py-20 sm:px-10 md:py-24">
      <Chapter index="05 / Skills" title={<>In<br /><span className="outline">orbit</span></>} note="Choose a discipline, then a skill to see what it built." />

      <div role="tablist" aria-label="Disciplines" className="tabs">
        {skills.map((c, i) => (
          <button
            key={c.categoryCode}
            type="button"
            role="tab"
            aria-selected={i === group}
            aria-controls="orbit"
            onClick={() => {
              setGroup(i);
              setPicked(null);
            }}
            className="tab meta"
          >
            {c.name}
          </button>
        ))}
      </div>

      <div id="orbit" role="tabpanel" aria-label={current.name} className="orbit">
        <svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none">
          <ellipse cx="50" cy="50" rx="41" ry="40" />
          <ellipse cx="50" cy="50" rx="41" ry="40" pathLength="400" className="lit" />
          <ellipse cx="50" cy="50" rx="27" ry="25" />
        </svg>
        <div className="orbit-core">
          <p className="display text-4xl">{current.name}</p>
          <p className="meta mt-3">{current.skills.length} skills</p>
        </div>
        {current.skills.map((s, i) => {
          const angle = (i / current.skills.length) * Math.PI * 2 - Math.PI / 2;
          return (
            <button
              key={s}
              type="button"
              aria-pressed={picked === s}
              onClick={() => setPicked(picked === s ? null : s)}
              className="moon"
              style={{ left: `${50 + 41 * Math.cos(angle)}%`, top: `${50 + 40 * Math.sin(angle)}%`, animationDelay: `${i * 40}ms` }}
            >
              {s}
            </button>
          );
        })}
      </div>

      <div role="status" className="min-h-[5rem] border-t border-rule pt-5">
        {!picked && <p className="meta">Pick a skill to trace it to the work.</p>}
        {picked && !used.length && <p className="text-muted">{picked} is part of my toolkit; no project on this page lists it.</p>}
        {picked && used.length > 0 && (
          <div className="flex flex-wrap items-center gap-3">
            <p className="meta mr-2 !text-ink">{picked} built</p>
            {used.map((p) => (
              <button key={p.id} type="button" onClick={() => goTo(p.id)} className="pill">
                {NAMES[p.id] ?? p.title}
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
