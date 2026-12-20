import { PORTFOLIO_DATA } from "@/data/portfolioData";
import Universe from "./Universe";

export default function Hero() {
  const { email, availability, location } = PORTFOLIO_DATA.identity;
  return (
    <section id="top" className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden">
      <div aria-hidden="true" className="grid-floor" />
      <Universe />

      <p className="meta absolute left-5 top-24 flex items-center gap-2.5 sm:left-10">
        <span aria-hidden="true" className="h-1.5 w-1.5 bg-signal" />
        {availability}
      </p>
      <p className="meta absolute right-5 top-24 hidden text-right sm:right-10 md:block">
        {location}
        <br />
        23.81° N, 90.41° E
      </p>

      <div className="hero-copy relative px-5 pb-10 sm:px-10">
        <h1 className="display hero-title">
          <span className="line">
            <span>I build</span>
          </span>
          <span className="line indent">
            <span className="outline">intelligent</span>
          </span>
          <span className="line">
            <span>
              systems<em>.</em>
            </span>
          </span>
        </h1>

        <div className="mt-10 grid gap-6 border-t border-rule pt-6 md:grid-cols-[1.1fr_1.4fr_auto] md:items-end md:pr-20">
          <p className="meta !text-ink">Backend AI Engineer · Distributed Systems · Applied AI</p>
          <p className="max-w-[46ch] text-sm leading-relaxed text-muted">
            Now building a self-hosted AI speaking examiner at Edumax, and leading a 15-person team at Softlligence
            Technologies, which I founded.
          </p>
          <div className="flex gap-3">
            <a href="#work" data-magnetic className="pill pill-solid">
              Enter the work
            </a>
            <a href={`mailto:${email}`} data-magnetic className="pill">
              Email
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
