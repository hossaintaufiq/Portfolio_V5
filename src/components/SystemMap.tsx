"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { affected, CALLS, SERVICES, SOURCES } from "@/lib/incident";

const spot = (id: string) => SERVICES.find((s) => s.id === id)!;

/**
 * A working miniature of what Vesperyn does: knock a pillar down, watch the
 * agent gather evidence and fly to the likely cause.
 */
export default function SystemMap() {
  const [fault, setFault] = useState<string | null>(null);
  const [step, setStep] = useState(0);
  const found = step >= SOURCES.length;
  const service = fault ? spot(fault) : undefined;
  const knock = fault ? affected(fault) : [];
  const state = (id: string) => (id === fault ? "down" : knock.includes(id) ? "slow" : "ok");

  // One source of evidence at a time.
  useEffect(() => {
    if (!fault || found) return;
    const t = window.setTimeout(() => setStep((s) => s + 1), 800);
    return () => window.clearTimeout(t);
  }, [fault, step, found]);

  const inject = (id: string | null) => {
    setStep(0);
    setFault(id);
  };

  // While searching the agent visits the others; then it settles on the cause.
  const watch: [number, number] = !service ? [46, 48] : found ? service.at : SERVICES[(step + 1) % SERVICES.length].at;

  return (
    <div className="grid items-center gap-8 xl:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
      <div className="yard-stage">
        <div className="yard">
          <svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none">
            {CALLS.map(([a, b]) => (
              <line key={a + b} data-state={state(b)} x1={spot(a).at[0]} y1={spot(a).at[1]} x2={spot(b).at[0]} y2={spot(b).at[1]} />
            ))}
          </svg>
          {SERVICES.map((s) => (
            <div
              key={s.id}
              className="pillar"
              data-state={state(s.id)}
              style={{ left: `${s.at[0]}%`, top: `${s.at[1]}%`, "--h": `${s.height}rem` } as CSSProperties}
              onClick={() => inject(s.id)}
            >
              <i className="south" />
              <i className="west" />
              <i className="lid" />
              <span className="upright">
                <button type="button" aria-label={`Break ${s.name}`} className="node-tag">
                  {s.name}
                </button>
              </span>
            </div>
          ))}
          <div aria-hidden="true" className="eye" style={{ left: `${watch[0]}%`, top: `${watch[1]}%` }}>
            <i />
            <b />
            <b />
          </div>
        </div>
      </div>

      <div className="console">
        <div className="flex items-center justify-between gap-3">
          <p className="meta !text-ink">{!service ? "All services healthy" : found ? "Likely root cause" : "Investigating"}</p>
          <button type="button" className="meta console-action" onClick={() => inject(service ? null : "payment")}>
            {service ? "Resolve" : "Break something"}
          </button>
        </div>
        <ol className="mt-5" aria-label="Evidence gathered">
          {SOURCES.map((source, i) => (
            <li key={source} className="flex gap-4 border-t border-rule py-3">
              <span className={`meta w-20 shrink-0 ${service && i < step ? "!text-signal" : ""}`}>{source}</span>
              <span className="text-sm text-muted">{service && i < step ? service.evidence[i] : "\u2014"}</span>
            </li>
          ))}
        </ol>
        <p role="status" className="display mt-4 min-h-[3.2em] text-xl !normal-case !leading-snug">
          {!service && <span className="text-muted">Click any pillar to break it.</span>}
          {service && !found && <span className="text-muted">{service.name} is failing.</span>}
          {service && found && `${service.name}: ${service.cause.toLowerCase()}.`}
        </p>
        <p className="meta mt-4 !text-[0.625rem]">A scripted simulation of how Vesperyn works</p>
      </div>
    </div>
  );
}
