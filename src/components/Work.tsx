import type { ReactNode } from "react";
import { ArrowUpRight, Plus } from "lucide-react";
import { ARCHITECTURES } from "@/data/architectures";
import { featuredProjects, NAMES, SHOTS, isSpecific } from "@/data/projects";
import type { Project } from "@/data/portfolioData";
import { DesignButton, DesignPanel } from "./DesignToggle";
import Screens from "./Screens";
import Chapter from "./Chapter";

const CATEGORY: Record<string, string> = {
  vesperyn: "AIOps and incident intelligence",
  corvexa: "Graph machine learning for fraud",
  "softlligence-cloud": "Multi-tenant ERP and MIS",
  "kia-bangladesh": "Automotive 3D web",
  "femur-physio": "Healthcare platform",
};

const name = (p: Project) => NAMES[p.id] ?? p.title;

/** The facts every project shares, however it is staged. */
function Brief({ p }: { p: Project }) {
  const source = isSpecific(p.githubUrl) ? p.githubUrl : undefined;
  return (
    <div>
      <p className="max-w-[54ch] leading-relaxed text-muted">{p.description}</p>
      <p className="meta mt-6 max-w-[64ch] !leading-loose">{p.technologies.join("  /  ")}</p>
      <ul className="mt-7 flex flex-wrap gap-3">
        {p.links?.map((l) => (
          <li key={l.href}>
            <a href={l.href} target="_blank" rel="noreferrer" className="pill pill-solid">
              {l.label}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </li>
        ))}
        {source && (
          <li>
            <a href={source} target="_blank" rel="noreferrer" className="pill">
              Source
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </li>
        )}
      </ul>
    </div>
  );
}

/** How it works, on request: the flow, the decisions and the system design. */
function Notes({ p }: { p: Project }) {
  return (
    <>
      <details className="group mt-10 border-t border-rule">
        <summary className="meta flex min-h-14 cursor-pointer list-none items-center justify-between !text-ink [&::-webkit-details-marker]:hidden">
          Engineering notes
          <Plus className="h-5 w-5 text-signal transition-transform duration-300 group-open:rotate-45" aria-hidden="true" />
        </summary>
        <div className="pb-6">
          {p.flow && (
            <ol aria-label="How it works" className="grid gap-px bg-rule sm:grid-cols-2 lg:grid-flow-col lg:grid-cols-none lg:auto-cols-fr">
              {p.flow.map((step, i) => (
                <li key={step} className="bg-[var(--page-a)] py-5 pr-5 sm:px-5">
                  <span className="display block text-2xl text-signal">{i + 1}</span>
                  <span className="mt-3 block text-sm leading-snug">{step}</span>
                </li>
              ))}
            </ol>
          )}
          <ul className="mt-8 grid gap-x-10 gap-y-3 text-sm leading-relaxed text-muted md:grid-cols-2">
            {p.points?.map((pt) => (
              <li key={pt} className="border-l border-signal pl-4">
                {pt}
              </li>
            ))}
          </ul>
          {ARCHITECTURES[p.id] && (
            <div className="mt-8">
              <DesignButton id={p.id} />
            </div>
          )}
        </div>
      </details>
      {ARCHITECTURES[p.id] && <DesignPanel id={p.id} arch={ARCHITECTURES[p.id]} />}
    </>
  );
}

function Head({ p, n }: { p: Project; n: string }) {
  return (
    <div className="meta flex flex-wrap justify-between gap-3 border-t border-rule pt-4">
      <span>
        {n} / {CATEGORY[p.id]}
      </span>
      <span className={p.status ? "text-signal" : ""}>{p.status ?? "Shipped"}</span>
    </div>
  );
}

/**
 * Screens on one side, the story on the other, swapping sides from one project
 * to the next. Stacked, it reads title, screens, details.
 */
function Stage({ p, n }: { p: Project; n: number }) {
  const flip = n % 2 === 0;
  const text = flip ? "lg:col-start-1" : "lg:col-start-8";
  return (
    <article id={p.id} className={`project stage relative overflow-hidden px-5 py-20 sm:px-10 md:py-28 ${flip ? "stage-flip" : ""}`}>
      <div className="relative mx-auto max-w-[90rem]">
        <Head p={p} n={String(n).padStart(2, "0")} />
        <div className="mt-10 grid gap-y-8 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:gap-x-12">
          <div className={`min-w-0 lg:col-span-5 lg:row-start-1 ${text}`}>
            <h3 className={title}>{TITLES[p.id] ?? name(p)}</h3>
          </div>
          <div className={`reveal min-w-0 lg:col-span-7 lg:row-span-2 lg:row-start-1 ${flip ? "lg:col-start-6" : "lg:col-start-1"}`}>
            <Screens name={name(p)} shots={SHOTS[p.id]} />
          </div>
          <div className={`min-w-0 lg:col-span-5 lg:row-start-2 ${text}`}>
            <Brief p={p} />
          </div>
        </div>
        <Notes p={p} />
      </div>
    </article>
  );
}

const title = "display text-[clamp(2.1rem,3.6vw,3.5rem)]";

const TITLES: Record<string, ReactNode> = {
  vesperyn: "Vesperyn",
  corvexa: "Corvexa",
  "softlligence-cloud": (
    <>
      Softlligence <span className="outline block">Cloud</span>
    </>
  ),
  "kia-bangladesh": "KIA Bangladesh",
  "femur-physio": (
    <>
      Femur <span className="outline">Physio</span>
    </>
  ),
};

export default function Work() {
  return (
    <section id="work" aria-label="Selected work">
      <div className="px-5 sm:px-10">
        <Chapter index="02 / Work" title={<>Five selected<br />projects</>} note="Each one stands on its own. Open the engineering notes to see how it works." />
      </div>
      {featuredProjects.map((p, i) => (
        <Stage key={p.id} p={p} n={i + 1} />
      ))}
    </section>
  );
}
