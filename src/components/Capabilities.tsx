"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";
import { NAMES } from "@/data/projects";
import { goTo } from "@/lib/nav";
import Chapter from "./Chapter";

const { skills, projects } = PORTFOLIO_DATA;

const plain = (s: string) => s.toLowerCase().replace(/\.js\b/g, "").replace(/[^a-z0-9+]/g, "");

const builtWith = (skill: string) => projects.filter((p) => p.technologies.some((t) => plain(t) === plain(skill)));

const TOTAL = skills.reduce((n, c) => n + c.skills.length, 0);

/** A point on the dial, `turns` of the way round from twelve o'clock. */
function point(turns: number, r: number) {
  const a = turns * Math.PI * 2 - Math.PI / 2;
  return `${(100 + r * Math.cos(a)).toFixed(2)} ${(100 + r * Math.sin(a)).toFixed(2)}`;
}

/** One arc per discipline, each as long as its share of the skills. */
function Dial({ group }: { group: number }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 200 200">
      {Array.from({ length: 72 }, (_, i) => (
        <path key={i} d={`M${point(i / 72, i % 6 ? 90 : 86)}L${point(i / 72, 94)}`} className={i % 6 ? "tick" : "tick major"} />
      ))}
      {skills.map((c, i) => {
        const before = skills.slice(0, i).reduce((n, s) => n + s.skills.length, 0);
        const from = before / TOTAL + 0.005;
        const to = (before + c.skills.length) / TOTAL - 0.005;
        return <path key={c.categoryCode} d={`M${point(from, 79)}A79 79 0 ${to - from > 0.5 ? 1 : 0} 1 ${point(to, 79)}`} className={i === group ? "share on" : "share"} />;
      })}
    </svg>
  );
}

/** The line of light from the core to the chosen skill. */
function Beam({ x, y }: { x: number; y: number }) {
  return <line x1="50" y1="50" x2={x} y2={y} />;
}

/** Where the i-th of n skills sits on the tilted ring once it has turned by `turn` radians. */
function place(i: number, n: number, turn: number) {
  const angle = (i / n) * Math.PI * 2 - Math.PI / 2 + turn;
  const near = (Math.sin(angle) + 1) / 2; // 0 at the back of the ring, 1 at the front
  return {
    x: +(50 + 42 * Math.cos(angle)).toFixed(3),
    y: +(50 + 36 * Math.sin(angle)).toFixed(3),
    scale: +(0.86 + 0.22 * near).toFixed(3),
    fade: +(0.62 + 0.38 * near).toFixed(3),
    front: Math.round(near * 10),
  };
}

const vars = (at: ReturnType<typeof place>) =>
  ({ "--x": `${at.x}%`, "--y": `${at.y}%`, "--s": at.scale, "--o": at.fade, "--z": at.front + 1 }) as CSSProperties;

/** Each discipline is a system turning round a lit core; each skill can show where it has been used. */
export default function Capabilities() {
  const [group, setGroup] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const current = skills[group];
  const used = picked ? builtWith(picked) : [];
  const stage = useRef<HTMLDivElement>(null);
  const [turn, setTurn] = useState(0);
  const count = current.skills.length;
  const chosen = picked ? current.skills.indexOf(picked) : -1;

  // Turn slowly; hold still while someone is reaching for a skill, or has chosen one.
  useEffect(() => {
    const el = stage.current;
    if (!el || chosen >= 0 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    let last = 0;
    let seen = false;
    const io = new IntersectionObserver(([e]) => (seen = e.isIntersecting));
    io.observe(el);
    const tick = (now: number) => {
      frame = window.requestAnimationFrame(tick);
      const dt = last ? Math.min(now - last, 50) : 0;
      last = now;
      if (!seen || el.matches(":hover, :focus-within")) return;
      setTurn((t) => t + dt * 0.00006);
    };
    frame = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(frame);
      io.disconnect();
    };
  }, [chosen]);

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

      <div id="orbit" ref={stage} role="tabpanel" aria-label={current.name} className="orbit">
        <svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none">
          <ellipse cx="50" cy="50" rx="48" ry="45" className="faint" />
          <ellipse cx="50" cy="50" rx="42" ry="36" />
          <ellipse cx="50" cy="50" rx="42" ry="36" pathLength="100" className="comet" />
          <ellipse cx="50" cy="50" rx="27" ry="23" className="faint" />
          {chosen >= 0 && <Beam {...place(chosen, count, turn)} />}
        </svg>
        <div className="orbit-core">
          <Dial group={group} />
          <p className="display text-6xl !leading-none tabular-nums">{picked ? used.length : count}</p>
          <p className="meta mt-2 !text-[0.625rem]">{picked ? (used.length === 1 ? "project uses it" : "projects use it") : `of ${TOTAL} skills`}</p>
          <p className="meta mt-1 max-w-[9rem] !text-[0.625rem] !text-signal">{picked ?? current.name}</p>
        </div>
        {current.skills.map((s, i) => (
          <button
            key={s}
            type="button"
            aria-pressed={picked === s}
            onClick={() => setPicked(picked === s ? null : s)}
            className="moon"
            style={{ ...vars(place(i, count, turn)), animationDelay: `${i * 40}ms` }}
          >
            {s}
          </button>
        ))}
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
