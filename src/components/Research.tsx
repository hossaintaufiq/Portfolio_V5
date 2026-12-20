import { PORTFOLIO_DATA } from "@/data/portfolioData";
import { isSpecific } from "@/data/projects";
import Row from "./Row";
import Section from "./Section";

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
    <Section id="research" title="Research">
      <div className="border-t border-rule">
        {PORTFOLIO_DATA.research.map((r) => {
          const link =
            LINKS[r.id] ?? (isSpecific(r.githubUrl) ? { label: "Read the source", href: r.githubUrl! } : undefined);
          return (
            <Row key={r.id} title={TITLES[r.id] ?? r.title} note={`${r.status}. ${r.institution}.`} meta={r.timeline}>
              {r.supervisor && <p className="text-muted">Supervised by {r.supervisor}.</p>}
              <p>{r.description}</p>
              {r.findings && (
                <ul className="list-disc space-y-2 pl-5 marker:text-signal">
                  {r.findings.map((f) => <li key={f}>{f}</li>)}
                </ul>
              )}
              {r.disclaimer && <p className="text-sm text-muted">{r.disclaimer}</p>}
              {link && (
                <p className="text-sm">
                  <a href={link.href} target="_blank" rel="noreferrer" className="font-semibold text-signal underline underline-offset-4">
                    {link.label}
                  </a>
                </p>
              )}
            </Row>
          );
        })}
      </div>
    </Section>
  );
}
