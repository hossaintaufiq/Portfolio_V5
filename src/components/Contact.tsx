import { PORTFOLIO_DATA } from "@/data/portfolioData";
import ContactForm from "./ContactForm";

export default function Contact() {
  const { email, phone, links, location } = PORTFOLIO_DATA.identity;
  const rows = [
    ["Email", email, `mailto:${email}`],
    ["Phone", phone, `tel:${phone.replace(/[^+\d]/g, "")}`],
    ["WhatsApp", "Message me", `https://wa.me/${phone.replace(/\D/g, "")}`],
    ["LinkedIn", "Profile", links.linkedin],
    ["GitHub", "hossaintaufiq", links.github],
  ];
  return (
    <section id="contact" aria-labelledby="contact-title" className="horizon relative overflow-hidden px-5 pb-20 pt-28 sm:px-10 md:pt-44">
      <div aria-hidden="true" className="finale" />
      <p className="meta mb-6">05 / Contact</p>
      <h2 id="contact-title" className="display slide text-[clamp(3rem,13vw,12.5rem)]">
        Let&rsquo;s build<span className="text-signal">.</span>
      </h2>
      <div className="mt-16 grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="max-w-[40ch] text-xl leading-snug">
            Tell me what you are building and where you need help. I read every message and reply by email.
          </p>
          <ul className="mt-10">
            {rows.map(([label, value, href]) => (
              <li key={label}>
                <a
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  className="contact-row flex flex-wrap items-baseline justify-between gap-x-4 border-t border-rule py-4"
                >
                  <span className="meta">{label}</span>
                  <span className="break-all">{value}</span>
                </a>
              </li>
            ))}
          </ul>
          <p className="meta mt-6">{location} / GMT+6</p>
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <ContactForm email={email} />
        </div>
      </div>
    </section>
  );
}
