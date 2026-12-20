import type { CSSProperties } from "react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";

/** On large screens the page holds still and the disciplines pass sideways. */
export default function Capabilities() {
  const { skills } = PORTFOLIO_DATA;
  return (
    <section id="skills" aria-label="Capabilities" className="pin" style={{ "--panels": skills.length } as CSSProperties}>
      <div className="pin-view">
        <div className="meta flex justify-between border-t border-rule px-5 pt-4 sm:px-10">
          <span>Capabilities</span>
          <span>Six disciplines, one stack</span>
        </div>
        <ol className="pin-track">
          {skills.map((c, i) => (
            <li key={c.categoryCode} className="pin-panel">
              <p aria-hidden="true" className="display outline text-[clamp(4rem,11vw,10rem)]">
                {String(i + 1).padStart(2, "0")}
              </p>
              <h3 className="display mt-6 text-[clamp(2rem,4vw,3.6rem)]">{c.name}</h3>
              <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-lg">
                {c.skills.map((s) => (
                  <li key={s} className="border-b border-rule pb-1">
                    {s}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
