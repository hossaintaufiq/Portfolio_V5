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

export default function Research() {
  return (
    <section id="research" aria-label="Research" className="bg-[var(--page-b)] px-5 py-24 sm:px-10 md:py-32">
      <Chapter index="Research" title={<>Open<br />questions</>} note="Academic and independent research in retrieval, deep learning and markets." />
      <ol className="grid gap-px bg-rule md:grid-cols-12">
        {PORTFOLIO_DATA.research.map((r, i) => {
          const link = LINKS[r.id] ?? (isSpecific(r.githubUrl) ? { label: "Read the source", href: r.githubUrl! } : undefined);
          return (
            <li key={r.id} className={`paper bg-[var(--page-b)] p-6 md:p-10 ${i % 3 === 0 ? "md:col-span-7" : "md:col-span-5"}`}>
              <p className="meta flex flex-wrap justify-between gap-2">
                <span>{r.timeline}</span>
                <span className="text-signal">{r.status}</span>
              </p>
              <h3 className="display mt-8 text-[clamp(1.4rem,2.4vw,2.2rem)] !normal-case !leading-[1.1]">{TITLES[r.id] ?? r.title}</h3>
              <p className="meta mt-4">
                {r.institution}
                {r.supervisor ? ` / Supervised by ${r.supervisor}` : ""}
              </p>
              <p className="mt-6 leading-relaxed text-muted">{r.description}</p>
              {r.findings && (
                <details className="mt-4">
                  <summary className="meta min-h-11 cursor-pointer content-center !text-ink">What it found</summary>
                  <ul className="mt-2 space-y-3 text-sm leading-relaxed text-muted">
                    {r.findings.map((f) => (
                      <li key={f} className="border-l border-signal pl-4">
                        {f}
                      </li>
                    ))}
                  </ul>
                </details>
              )}
              {r.disclaimer && <p className="mt-4 text-xs text-muted">{r.disclaimer}</p>}
              {link && (
                <a href={link.href} target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-1 text-sm text-signal underline underline-offset-4">
                  {link.label}
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
            </li>
          );
        })}
      </ol>
    </section>
  );
}
