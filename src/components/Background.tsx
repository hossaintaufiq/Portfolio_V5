import { PORTFOLIO_DATA } from "@/data/portfolioData";
import Row from "./Row";
import Section from "./Section";

export default function Background() {
  const { education, certifications, volunteering, languages } = PORTFOLIO_DATA;
  return (
    <Section id="background" title="Background">
      <div className="border-t border-rule">
        {education.map((e) => (
          <div key={e.id} className="border-b border-rule py-5">
            <p className="text-lg font-semibold leading-snug">{e.degree}</p>
            <p className="mt-1 text-muted">
              {e.institution}. {e.cgpa}. {e.timeline}.
            </p>
          </div>
        ))}
        <Row title="Problem solving and open source" note="600+ LeetCode problems solved.">
          <p>
            Data structures and algorithms, with solutions{" "}
            <a href="https://github.com/hossaintaufiq/LeetCode" target="_blank" rel="noreferrer" className="text-signal underline underline-offset-4">
              kept on GitHub
            </a>
            . Contributing to projects in the Google Summer of Code open-source ecosystem since March 2024.
          </p>
        </Row>
        <Row title="Leadership and volunteering" note="NSU ACM Student Chapter, BYLC, Notre Dame Nature Study Club.">
          <ul className="space-y-4">
            {volunteering.map((v) => (
              <li key={v.id}>
                <p className="font-medium">{v.role}</p>
                <p className="text-sm text-muted">
                  {v.organization}. {v.period}.
                </p>
              </li>
            ))}
          </ul>
        </Row>
        <Row title="Certifications and languages" note={languages.map((l) => `${l.name} (${l.proficiency.split(" (")[0].toLowerCase()})`).join(", ")}>
          <ul className="space-y-1">
            {certifications.map((c) => (
              <li key={c.name}>
                <span className="font-medium">{c.name}</span>
                <span className="text-muted">, {c.issuer}</span>
              </li>
            ))}
          </ul>
        </Row>
      </div>
    </Section>
  );
}
