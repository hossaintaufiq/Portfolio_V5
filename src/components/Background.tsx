import { PORTFOLIO_DATA } from "@/data/portfolioData";

export default function Background() {
  const { education, certifications, volunteering, languages } = PORTFOLIO_DATA;
  return (
    <section id="background" aria-label="Background" className="px-5 py-24 sm:px-10 md:py-32">
      <h2 className="meta border-t border-rule pt-4">Education and background</h2>
      <ul>
        {education.map((e) => (
          <li key={e.id} className="reveal grid items-end gap-4 border-b border-rule py-10 md:grid-cols-[auto_1fr] md:gap-14">
            <p className="display text-[clamp(4rem,12vw,11rem)]">{e.cgpa.split(" ")[0]}</p>
            <div className="md:pb-3">
              <h3 className="text-2xl leading-snug">{e.degree}</h3>
              <p className="meta mt-3">
                {e.institution} / {e.cgpa} / {e.timeline}
              </p>
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-16 grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <h3 className="meta !text-ink">Leadership and volunteering</h3>
          <ul className="mt-5">
            {volunteering.map((v) => (
              <li key={v.id} className="border-t border-rule py-5">
                <p className="leading-snug">{v.role}</p>
                <p className="mt-1 text-sm text-muted">
                  {v.organization}. {v.period}.
                </p>
              </li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-3">
          <h3 className="meta !text-ink">Certifications</h3>
          <ul className="mt-5">
            {certifications.map((c) => (
              <li key={c.name} className="border-t border-rule py-3 text-sm">
                {c.name}
                <span className="block text-muted">{c.issuer}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="space-y-8 lg:col-span-3">
          <div>
            <h3 className="meta !text-ink">Open source and practice</h3>
            <p className="mt-5 border-t border-rule pt-4 text-sm leading-relaxed text-muted">
              600+ problems on{" "}
              <a href="https://github.com/hossaintaufiq/LeetCode" target="_blank" rel="noreferrer" className="text-signal underline underline-offset-4">
                LeetCode
              </a>
              . Contributing to the Google Summer of Code open-source ecosystem since March 2024.
            </p>
          </div>
          <div>
            <h3 className="meta !text-ink">Languages</h3>
            <p className="mt-5 border-t border-rule pt-4 text-sm leading-relaxed text-muted">
              {languages.map((l) => `${l.name}: ${l.proficiency}`).join(". ")}.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
