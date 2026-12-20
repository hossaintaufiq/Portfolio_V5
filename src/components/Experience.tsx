import { PORTFOLIO_DATA } from "@/data/portfolioData";
import Row from "./Row";
import Section from "./Section";
import TechList from "./TechList";

export default function Experience() {
  return (
    <Section id="experience" title="Experience">
      <div className="border-t border-rule">
        {PORTFOLIO_DATA.experience.map((e) => (
          <Row key={e.id} id={e.id} title={`${e.role}, ${e.company}`} note={e.description} meta={e.period}>
            <ul className="list-disc space-y-2 pl-5 marker:text-signal">
              {e.points?.map((pt) => <li key={pt}>{pt}</li>)}
            </ul>
            <TechList items={e.technologies} className="text-sm text-muted" />
          </Row>
        ))}
      </div>
    </Section>
  );
}
