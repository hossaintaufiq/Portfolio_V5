import { Download, Mail } from "lucide-react";
import { siGithub } from "simple-icons";
import { PORTFOLIO_DATA } from "@/data/portfolioData";

export default function Hero() {
  const { email, links, availability } = PORTFOLIO_DATA.identity;
  return (
    <section id="top" className="pb-14 pt-10 md:pb-20 md:pt-20">
      {availability && (
        <p className="mb-6 flex items-center gap-2.5 text-sm font-medium text-muted">
          <span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full bg-[#1f9d57]" />
          {availability}
        </p>
      )}
      <h1 className="max-w-[17ch] text-balance font-serif text-[clamp(2.25rem,10vw,5.25rem)] font-semibold leading-[0.98] tracking-[-0.035em]">
        I build backend and AI systems for real businesses.
      </h1>
      <p className="mt-7 max-w-[56ch] text-lg leading-relaxed text-muted sm:text-xl">
        Now building a self-hosted AI speaking examiner at Edumax, and leading a 15-person team at Softlligence
        Technologies, which I founded.
      </p>
      <div className="mt-9 flex flex-wrap gap-3">
        <a href="/resume.pdf" target="_blank" rel="noreferrer" className="btn btn-solid">
          <Download className="h-4 w-4" aria-hidden="true" />
          Resume
        </a>
        <a href={`mailto:${email}`} className="btn btn-line">
          <Mail className="h-4 w-4" aria-hidden="true" />
          Email me
        </a>
        <a href={links.github} target="_blank" rel="noreferrer" className="btn btn-line">
          <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4" fill="currentColor">
            <path d={siGithub.path} />
          </svg>
          GitHub
        </a>
        <a href={links.linkedin} target="_blank" rel="noreferrer" className="btn btn-line">
          LinkedIn
        </a>
      </div>
    </section>
  );
}
