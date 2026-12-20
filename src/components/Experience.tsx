import { PORTFOLIO_DATA } from "@/data/portfolioData";
import Chapter from "./Chapter";

export default function Experience() {
  return (
    <section id="experience" aria-label="Experience" className="px-5 py-24 sm:px-10 md:py-32">
      <Chapter index="Experience" title={<>Where the<br /><span className="outline">work happened</span></>} note="Newest first, with what I owned in each role." />
      <ol>
        {PORTFOLIO_DATA.experience.map((e) => {
          const [from, to] = e.period.split(" – ");
          return (
            <li key={e.id} className="grid gap-6 border-t border-rule py-12 lg:grid-cols-12">
              {/* The year holds still while its role scrolls past. */}
              <div className="lg:col-span-4">
                <div className="lg:sticky lg:top-24">
                  <p aria-hidden="true" className="display text-[clamp(3.5rem,8vw,7rem)] text-muted/40">
                    {from.slice(-4)}
                  </p>
                  <p className={`meta mt-3 ${to === "Present" ? "text-signal" : ""}`}>{e.period}</p>
                </div>
              </div>
              <div className="reveal lg:col-span-8">
                <h3 className="display text-[clamp(1.6rem,3.6vw,3rem)] !normal-case">{e.company}</h3>
                <p className="meta mt-3 !text-ink">{e.role}</p>
                <p className="mt-6 max-w-[52ch] text-xl leading-snug">{e.description}</p>
                <ul className="mt-6 max-w-[68ch] space-y-3 text-muted">
                  {e.points?.map((pt) => (
                    <li key={pt} className="border-l border-rule pl-4 leading-relaxed">
                      {pt}
                    </li>
                  ))}
                </ul>
                <p className="meta mt-6 !leading-loose">{e.technologies.join("  /  ")}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
