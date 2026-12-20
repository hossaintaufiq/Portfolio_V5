import { Plus } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";
import Chapter from "./Chapter";

export default function Experience() {
  return (
    <section id="experience" aria-label="Experience" className="px-5 py-20 sm:px-10 md:py-24">
      <Chapter index="04 / Experience" title={<>Where the<br /><span className="outline">work happened</span></>} note="Newest first. Open a role to see what I owned." />
      <ol>
        {PORTFOLIO_DATA.experience.map((e) => {
          const [from, to] = e.period.split(" – ");
          return (
            <li key={e.id} className="reveal grid gap-4 border-t border-rule py-8 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <p aria-hidden="true" className="display text-[clamp(2.5rem,5vw,4.5rem)] text-muted/40">
                  {from.slice(-4)}
                </p>
                <p className={`meta mt-2 ${to === "Present" ? "text-signal" : ""}`}>{e.period}</p>
              </div>
              <div className="lg:col-span-8">
                <h3 className="display text-[clamp(1.4rem,2.8vw,2.4rem)] !normal-case">{e.company}</h3>
                <p className="meta mt-2 !text-ink">{e.role}</p>
                <p className="mt-4 max-w-[58ch] text-lg leading-snug">{e.description}</p>
                <details className="group mt-3">
                  <summary className="meta inline-flex min-h-11 cursor-pointer list-none items-center gap-2 !text-signal [&::-webkit-details-marker]:hidden">
                    What I did
                    <Plus className="h-4 w-4 transition-transform group-open:rotate-45" aria-hidden="true" />
                  </summary>
                  <ul className="mt-3 max-w-[68ch] space-y-3 text-muted">
                    {e.points?.map((pt) => (
                      <li key={pt} className="border-l border-rule pl-4 leading-relaxed">
                        {pt}
                      </li>
                    ))}
                  </ul>
                  <p className="meta mt-5 !leading-loose">{e.technologies.join("  /  ")}</p>
                </details>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
