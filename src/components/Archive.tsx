import { ArrowUpRight, Plus } from "lucide-react";
import { ARCHITECTURES } from "@/data/architectures";
import { FEATURED, moreProjects, NAMES, isSpecific } from "@/data/projects";
import type { Project } from "@/data/portfolioData";
import { DesignButton, DesignPanel } from "./DesignToggle";
import Chapter from "./Chapter";

const link = "inline-flex min-h-11 items-center gap-1 text-signal underline underline-offset-4";

function Entry({ p, i }: { p: Project; i: number }) {
  const live = isSpecific(p.liveUrl) ? p.liveUrl : undefined;
  const source = isSpecific(p.githubUrl) ? p.githubUrl : undefined;
  return (
    <details id={p.id} className="entry group scroll-mt-20 border-b border-rule">
      <summary className="grid cursor-pointer list-none grid-cols-[2.5rem_1fr_auto] items-baseline gap-3 py-6 [&::-webkit-details-marker]:hidden md:grid-cols-[5rem_1fr_16rem_auto]">
        <span className="meta">{String(i + FEATURED.length + 1).padStart(2, "0")}</span>
        <span className="entry-name display text-[clamp(1.3rem,3.6vw,3rem)]">{NAMES[p.id] ?? p.title}</span>
        <span className="meta hidden md:block">{p.category}</span>
        <Plus className="h-5 w-5 self-center text-signal transition-transform duration-300 group-open:rotate-45" aria-hidden="true" />
      </summary>
      <div className="max-w-3xl space-y-5 pb-10 md:ml-[5.75rem]">
        <p className="text-lg leading-relaxed">{p.subtitle}</p>
        <p className="leading-relaxed text-muted">{p.description}</p>
        {p.result && <p className="leading-relaxed text-muted">{p.result}</p>}
        <p className="meta !leading-loose">{p.technologies.join("  /  ")}</p>
        <p className="flex flex-wrap gap-6 text-sm">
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
        {ARCHITECTURES[p.id] && <DesignButton id={p.id} />}
        {ARCHITECTURES[p.id] && <DesignPanel id={p.id} arch={ARCHITECTURES[p.id]} />}
      </div>
    </details>
  );
}

export default function Archive() {
  return (
    <section id="more-projects" aria-label="More projects" className="px-5 py-24 sm:px-10">
      <Chapter index="Archive" title="Also built" note="Products, tools and experiments. Open any line." />
      <div className="border-t border-rule">
        {moreProjects.map((p, i) => (
          <Entry key={p.id} p={p} i={i} />
        ))}
      </div>
    </section>
  );
}
