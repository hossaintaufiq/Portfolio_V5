import Image from "next/image";

const SENTENCE =
  "I take a problem from the data model to the deployed service: local models, multi-tenant platforms and the plumbing that keeps them honest.";

const FACTS = [
  ["3+", "years building software"],
  ["15", "people in the team I lead"],
  ["600+", "LeetCode problems solved"],
  ["3.83", "CGPA of 4.00 at North South"],
];

export default function Manifesto() {
  return (
    <section id="about" aria-label="About" className="relative px-5 py-20 sm:px-10 md:py-28">
      <p className="meta mb-10">About</p>
      <p className="display words max-w-[22ch] text-[clamp(1.7rem,4.6vw,4.2rem)] !leading-[1.12] !normal-case">
        {SENTENCE.split(" ").map((w, i) => (
          <span key={i} className="word">
            {w}{" "}
          </span>
        ))}
      </p>

      <div className="mt-16 grid gap-x-10 gap-y-14 lg:grid-cols-12">
        <figure className="portrait lg:col-span-5">
          <div className="relative aspect-[4/5] overflow-hidden">
            <Image src="/studio.webp" alt="Taufiq seated in a studio, being filmed" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover object-[58%_40%]" />
          </div>
          <figcaption className="meta mt-3 flex justify-between">
            <span>Hossain Ahmmed Taufiq</span>
            <span>Dhaka</span>
          </figcaption>
        </figure>
        <dl className="self-end lg:col-span-6 lg:col-start-7">
          {FACTS.map(([n, label]) => (
            <div key={label} className="reveal flex flex-row-reverse items-baseline justify-between gap-6 border-t border-rule py-6">
              <dt className="meta max-w-[18ch] text-right">{label}</dt>
              <dd className="display text-[clamp(3rem,8vw,6.5rem)]">{n}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
