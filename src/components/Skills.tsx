import { PORTFOLIO_DATA } from "@/data/portfolioData";
import Section from "./Section";

export default function Skills() {
  return (
    <Section id="skills" title="Skills">
      <dl className="border-t border-rule">
        {PORTFOLIO_DATA.skills.map((c) => (
          <div key={c.categoryCode} className="grid gap-1 border-b border-rule py-4 sm:grid-cols-[11rem_1fr] sm:gap-6">
            <dt className="font-semibold">{c.name}</dt>
            <dd className="leading-relaxed text-muted">{c.skills.join(", ")}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
