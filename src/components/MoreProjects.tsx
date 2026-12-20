import { ArrowUpRight } from "lucide-react";
import { ARCHITECTURES } from "@/data/architectures";
import { moreProjects, NAMES, isSpecific } from "@/data/projects";
import type { Project } from "@/data/portfolioData";
import { DesignButton, DesignPanel } from "./DesignToggle";
import Row from "./Row";
import Section from "./Section";
import TechList from "./TechList";

const SHOWN = 4;
const link = "inline-flex items-center gap-1 font-semibold text-signal underline underline-offset-4";

function Item({ p }: { p: Project }) {
  const live = isSpecific(p.liveUrl) ? p.liveUrl : undefined;
  const source = isSpecific(p.githubUrl) ? p.githubUrl : undefined;
  return (
    <Row id={p.id} title={NAMES[p.id] ?? p.title} note={p.subtitle}>
      <p>{p.description}</p>
      {p.result && <p className="text-muted">{p.result}</p>}
      <TechList items={p.technologies} className="text-sm text-muted" />
      <p className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
        {live && (
          <a href={live} target="_blank" rel="noreferrer" className={link}>
            Visit the site
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        )}
        {source && (
          <a href={source} target="_blank" rel="noreferrer" className={link}>
            Read the source
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        )}
        {p.isPrivateRepo && <span className="text-muted">Private repository</span>}
      </p>
      {ARCHITECTURES[p.id] && (
        <>
          <DesignButton id={p.id} />
          <DesignPanel id={p.id} arch={ARCHITECTURES[p.id]} />
        </>
      )}
    </Row>
  );
}

export default function MoreProjects() {
  const rest = moreProjects.slice(SHOWN);
  return (
    <Section id="more-projects" title="More projects">
      <div className="border-t border-rule">
        {moreProjects.slice(0, SHOWN).map((p) => (
          <Item key={p.id} p={p} />
        ))}
      </div>
      <details className="group/all">
        <summary className="btn btn-line mt-6 list-none [&::-webkit-details-marker]:hidden">
          <span className="group-open/all:hidden">Show {rest.length} more projects</span>
          <span className="hidden group-open/all:inline">Show fewer projects</span>
        </summary>
        <div className="mt-6 border-t border-rule">
          {rest.map((p) => (
            <Item key={p.id} p={p} />
          ))}
        </div>
      </details>
    </Section>
  );
}
