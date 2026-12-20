"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";
import { isSpecific } from "@/data/projects";
import Chapter from "./Chapter";

const TITLES: Record<string, string> = {
  "res-rag": "Multimodal RAG with cross-modal hallucination reduction",
  "res-multitask": "Multi-task learning for band gap and formation energy prediction",
  "res-stock": "Validating stock market price prediction algorithms",
  "res-neptune": "NEPTUNE: a quantitative research and paper trading platform",
};

const LINKS: Record<string, { label: string; href: string }> = {
  "res-multitask": {
    label: "Read on ResearchGate",
    href: "https://www.researchgate.net/publication/398807584_Multi-Task_Machine_Learning_for_Accelerated_Prediction_of_Band_Gap_and_Formation_Energy",
  },
  "res-stock": { label: "Read the source", href: "https://github.com/hossaintaufiq/StockPricePrediction" },
};

/** Each line of research is a doorway; pointing at one opens it. Tap and keyboard focus do too. */
export default function Research() {
  const [open, setOpen] = useState(PORTFOLIO_DATA.research[0].id);
  return (
    <section id="research" aria-label="Research" className="px-5 py-20 sm:px-10 md:py-24">
      <Chapter index="06 / Research" title={<>Open<br /><span className="outline">doors</span></>} note="Retrieval, deep learning and markets. Step into one." />
      <ol className="gates">
        {PORTFOLIO_DATA.research.map((r) => {
          const link = LINKS[r.id] ?? (isSpecific(r.githubUrl) ? { label: "Read the source", href: r.githubUrl! } : undefined);
          const here = open === r.id;
          return (
            <li
              key={r.id}
              id={r.id}
              className="gate"
              data-open={here}
              onPointerEnter={(e) => e.pointerType === "mouse" && window.matchMedia("(min-width: 1100px)").matches && setOpen(r.id)}
            >
              <button type="button" aria-expanded={here} aria-controls={`${r.id}-body`} onClick={() => setOpen(r.id)} onFocus={() => setOpen(r.id)} className="gate-head">
                <span className="meta block">{r.timeline}</span>
                <span className="meta mt-1 block !text-signal">{r.status}</span>
                <span className={`display mt-6 block !normal-case !leading-[1.15] ${here ? "text-[clamp(1.6rem,2.6vw,2.4rem)]" : "text-xl"}`}>
                  {TITLES[r.id] ?? r.title}
                </span>
              </button>
              <div id={`${r.id}-body`} hidden={!here} className="gate-body">
                <p className="meta">
                  {r.institution}
                  {r.supervisor ? ` / Supervised by ${r.supervisor}` : ""}
                </p>
                <p className="mt-5 max-w-[60ch] leading-relaxed">{r.description}</p>
                <ul className="mt-5 max-w-[60ch] space-y-3 text-sm leading-relaxed text-muted">
                  {r.findings?.map((f) => (
                    <li key={f} className="border-l border-signal pl-4">
                      {f}
                    </li>
                  ))}
                </ul>
                {r.disclaimer && <p className="mt-4 text-xs text-muted">{r.disclaimer}</p>}
                {link && (
                  <a href={link.href} target="_blank" rel="noreferrer" className="pill mt-6">
                    {link.label}
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
