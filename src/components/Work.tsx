import { ArrowUpRight, ChevronDown } from "lucide-react";
import { siGithub } from "simple-icons";
import { ARCHITECTURES } from "@/data/architectures";
import { featuredProjects, NAMES, SHOTS, isSpecific } from "@/data/projects";
import type { Project } from "@/data/portfolioData";
import { DesignButton, DesignPanel } from "./DesignToggle";
import ProjectTabs from "./ProjectTabs";
import ShotGallery from "./ShotGallery";
import TechList from "./TechList";

const KINDS: Record<string, string> = {
  vesperyn: "Incident intelligence",
  corvexa: "Fraud detection",
  "softlligence-cloud": "Multi-tenant ERP",
  "kia-bangladesh": "Client platforms",
};

/** The system in order: what goes in at the top, what comes out at the bottom. */
function Flow({ steps }: { steps: string[] }) {
  return (
    <ol aria-label="How it works" className="self-start">
      {steps.map((step, i) => (
        <li key={step} className="relative pb-3 last:pb-0">
          {i < steps.length - 1 && <span aria-hidden="true" className="absolute bottom-0 left-5 h-3 w-px bg-signal" />}
          <span
            className={`flex min-h-12 items-center gap-4 border px-4 py-3 text-sm font-medium leading-snug sm:text-base ${
              i === steps.length - 1 ? "border-signal bg-signal/15" : "border-rule bg-[var(--surface)]"
            }`}
          >
            <span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full bg-signal" />
            {step}
          </span>
        </li>
      ))}
    </ol>
  );
}

function Panel({ p }: { p: Project }) {
  const source = isSpecific(p.githubUrl) ? p.githubUrl : undefined;
  return (
    <>
      <div className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12">
        <div>
          {p.status && (
            <p className="mb-4 flex items-center gap-2 text-sm text-[#ffcf7a]">
              <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[#ffcf7a]" />
              {p.status}
            </p>
          )}
          <h3 className="text-balance font-serif text-3xl font-semibold leading-[1.05] tracking-tight sm:text-4xl">
            {p.subtitle}
          </h3>
          <p className="mt-5 max-w-[52ch] leading-relaxed text-muted">{p.description}</p>

          <ul className="mt-8 flex flex-wrap gap-3">
            {p.links?.map((l) => (
              <li key={l.href}>
                <a href={l.href} target="_blank" rel="noreferrer" className="btn btn-solid">
                  {l.label}
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </li>
            ))}
            {source && (
              <li>
                <a href={source} target="_blank" rel="noreferrer" className="btn btn-line">
                  <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4" fill="currentColor">
                    <path d={siGithub.path} />
                  </svg>
                  Source
                </a>
              </li>
            )}
          </ul>
        </div>
        {SHOTS[p.id] && <ShotGallery name={NAMES[p.id] ?? p.title} shots={SHOTS[p.id]} />}
      </div>

      <details className="group mt-10 border-t border-rule pt-5">
        <summary className="flex cursor-pointer list-none items-center gap-2 text-sm font-semibold text-signal [&::-webkit-details-marker]:hidden">
          How it works and stack
          <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" aria-hidden="true" />
        </summary>
        <div className="mt-5 grid gap-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-12">
          <ul className="list-disc space-y-2 pl-5 leading-relaxed marker:text-signal">
            {p.points?.map((pt) => <li key={pt}>{pt}</li>)}
          </ul>
          {p.flow && <Flow steps={p.flow} />}
        </div>
        <TechList items={p.technologies} className="mt-6 text-sm text-muted" />
      </details>

      {ARCHITECTURES[p.id] && (
        <>
          <div className="mt-5">
            <DesignButton id={p.id} />
          </div>
          <DesignPanel id={p.id} arch={ARCHITECTURES[p.id]} />
        </>
      )}
    </>
  );
}

export default function Work() {
  return (
    <section id="work" aria-labelledby="work-title" className="scroll-mt-20 pb-16 md:pb-24">
      <h2 id="work-title" className="mb-5 font-serif text-2xl font-semibold tracking-tight">
        Selected work
      </h2>
      <div className="stage">
        <ProjectTabs
          tabs={featuredProjects.map((p) => ({ id: p.id, name: NAMES[p.id] ?? p.title, kind: KINDS[p.id] ?? p.category }))}
          panels={featuredProjects.map((p) => <Panel key={p.id} p={p} />)}
        />
      </div>
    </section>
  );
}
