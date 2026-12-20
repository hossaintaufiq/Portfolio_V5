"use client";

import { useEffect, useRef, useState } from "react";
import { affected, CALLS, SERVICES, SOURCES } from "@/lib/incident";

type Controller = { set: (fault: string | null, investigating: boolean) => void; dispose: () => void };

/**
 * A working miniature of what Vesperyn does: break a service, watch the
 * evidence come in, get a likely cause. The 3D code loads after the page.
 */
export default function SystemMap() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const labels = useRef<Record<string, HTMLElement | null>>({});
  const map = useRef<Controller | null>(null);
  const [ready, setReady] = useState(false);
  const [fault, setFault] = useState<string | null>(null);
  const [step, setStep] = useState(0);
  const found = step >= SOURCES.length;
  const service = SERVICES.find((s) => s.id === fault);
  const knock = fault ? affected(fault) : [];

  useEffect(() => {
    const el = canvas.current;
    if (!el) return;
    let cancelled = false;
    let wait = 0;
    const start = async () => {
      try {
        const { mountSystemMap } = await import("@/lib/systemmap");
        if (cancelled) return;
        map.current = mountSystemMap(el, {
          compact: window.matchMedia("(max-width: 900px), (pointer: coarse)").matches,
          still: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
          place: (id, x, y) => {
            const node = labels.current[id];
            if (!node) return;
            node.style.left = node.style.top = "0";
            node.style.transform = `translate3d(${x}px, ${y}px, 0)`;
          },
        });
        setReady(true);
      } catch {
        /* no WebGL: the flat map of buttons still works */
      }
    };
    // Wait until the page has loaded and the browser is idle.
    const queue = () => {
      wait = window.setTimeout(() => (window.requestIdleCallback ?? window.setTimeout)(() => void start()), 600);
    };
    if (document.readyState === "complete") queue();
    else window.addEventListener("load", queue, { once: true });
    return () => {
      cancelled = true;
      window.removeEventListener("load", queue);
      window.clearTimeout(wait);
      map.current?.dispose();
      map.current = null;
    };
  }, []);

  useEffect(() => {
    map.current?.set(fault, Boolean(fault) && !found);
  }, [fault, found, ready]);

  // One source of evidence at a time.
  useEffect(() => {
    if (!fault || found) return;
    const t = window.setTimeout(() => setStep((s) => s + 1), 700);
    return () => window.clearTimeout(t);
  }, [fault, step, found]);

  const inject = (id: string | null) => {
    setStep(0);
    setFault(id);
  };

  return (
    <div className="system">
      <div className="system-stage">
        {!ready && (
          <svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none" className="system-lines">
            {CALLS.map(([a, b]) => {
              const [x1, y1] = SERVICES.find((s) => s.id === a)!.flat;
              const [x2, y2] = SERVICES.find((s) => s.id === b)!.flat;
              return <line key={a + b} x1={x1} y1={y1} x2={x2} y2={y2} />;
            })}
            {SERVICES.map((s) => (
              <line key={s.id} x1={s.flat[0]} y1={s.flat[1]} x2={50} y2={16} />
            ))}
          </svg>
        )}
        <canvas ref={canvas} aria-hidden="true" className={`h-full w-full transition-opacity duration-1000 ${ready ? "opacity-100" : "opacity-0"}`} />
        <span
          ref={(el) => {
            labels.current.agent = el;
          }}
          className="node-tag node-agent"
          style={{ left: "50%", top: "16%" }}
        >
          Agent on a local LLM
        </span>
        {SERVICES.map((s) => (
          <button
            key={s.id}
            type="button"
            ref={(el) => {
              labels.current[s.id] = el;
            }}
            onClick={() => inject(s.id)}
            aria-label={`Break ${s.name}`}
            data-state={s.id === fault ? "down" : knock.includes(s.id) ? "slow" : "ok"}
            className="node-tag"
            style={{ left: `${s.flat[0]}%`, top: `${s.flat[1]}%` }}
          >
            <i aria-hidden="true" />
            {s.name}
          </button>
        ))}
      </div>

      <div className="console">
        <div className="flex items-center justify-between gap-3">
          <p className="meta !text-ink">{!service ? "All services healthy" : found ? "Likely root cause" : "Investigating"}</p>
          <button type="button" className="meta console-action" onClick={() => inject(service ? null : "payment")}>
            {service ? "Resolve" : "Break something"}
          </button>
        </div>
        <ol className="meta mt-2 flex gap-4" aria-label="Evidence sources">
          {SOURCES.map((s, i) => (
            <li key={s} className={service && i < step ? "!text-signal" : ""}>
              {s}
            </li>
          ))}
        </ol>
        <p role="status" className="mt-2 min-h-[3.2em] text-sm leading-relaxed">
          {!service && <span className="text-muted">Click any service to break it and watch the fault get traced.</span>}
          {service && !found && <span className="text-muted">{step ? service.evidence[step - 1] : `${service.name} is failing.`}</span>}
          {service && found && (
            <>
              <strong className="font-semibold">
                {service.name}: {service.cause.toLowerCase()}.
              </strong>{" "}
              <span className="text-muted">{service.evidence[1]}. {service.evidence[3]}.</span>
            </>
          )}
        </p>
        <p className="meta mt-1 !text-[0.625rem]">A scripted simulation of how Vesperyn works</p>
      </div>
    </div>
  );
}
