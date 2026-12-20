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
function Stage({ p, n, className = "", title, backdrop }: { p: Project; n: string; className?: string; title: ReactNode; backdrop?: ReactNode }) {
  const flip = Number(n) % 2 === 0;
  const text = flip ? "lg:col-start-1" : "lg:col-start-8";
  return (
    <article id={p.id} className={`project relative overflow-hidden px-5 py-20 sm:px-10 md:py-28 ${className}`}>
      {backdrop}
      <div className="relative mx-auto max-w-[90rem]">
        <Head p={p} n={n} />
        <div className="mt-10 grid gap-y-8 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:gap-x-12">
          <div className={`min-w-0 lg:col-span-5 lg:row-start-1 ${text}`}>{title}</div>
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

const NODES = [
  [8, 22], [22, 8], [31, 34], [16, 58], [38, 72], [52, 48], [61, 16], [70, 66], [84, 38], [93, 78], [47, 90], [90, 10],
];
const EDGES = [
  [0, 1], [0, 2], [2, 3], [2, 5], [3, 4], [4, 5], [5, 6], [5, 7], [6, 8], [7, 8], [8, 9], [4, 10], [6, 11], [7, 10],
];

/** A transaction graph behind Corvexa. */
const graph = (
  <svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none" className="graph">
    {EDGES.map(([a, b]) => (
      <line key={`${a}-${b}`} x1={NODES[a][0]} y1={NODES[a][1]} x2={NODES[b][0]} y2={NODES[b][1]} />
    ))}
    {NODES.map(([x, y], i) => (
      <path key={i} d={`M${x} ${y}h0`} className={i % 5 === 2 ? "hot" : ""} />
    ))}
  </svg>
);

const title = "display text-[clamp(2rem,3.3vw,3.1rem)]";

/* Each project keeps its own ground and title setting. */
const STAGES: Record<string, Omit<Parameters<typeof Stage>[0], "p" | "n">> = {
  vesperyn: {
    title: <h3 className={title}>Vesperyn</h3>,
    backdrop: <div aria-hidden="true" className="radar" />,
  },
  corvexa: {
    className: "bg-[var(--page-b)]",
    title: <h3 className={title}>Corvexa</h3>,
    backdrop: graph,
  },
  "softlligence-cloud": {
    className: "blueprint",
    title: (
      <h3 className={title}>
        Softlligence <span className="outline block">Cloud</span>
      </h3>
    ),
  },
  "kia-bangladesh": {
    title: <h3 className={title}>KIA Bangladesh</h3>,
  },
  "femur-physio": {
    className: "bg-[var(--page-b)]",
    title: (
      <h3 className={title}>
        Femur <span className="outline">Physio</span>
      </h3>
    ),
  },
};

export default function Work() {
  return (
    <section id="work" aria-label="Selected work">
      <div className="px-5 sm:px-10">
        <Chapter index="Work" title={<>Five selected<br />projects</>} note="Each one stands on its own. Open the engineering notes to see how it works." />
      </div>
      {featuredProjects.map((p, i) => (
        <Stage key={p.id} p={p} n={String(i + 1).padStart(2, "0")} {...STAGES[p.id]} />
      ))}
    </section>
  );
}
