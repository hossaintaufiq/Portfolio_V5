import type { ReactNode } from "react";

/** A page section: the name on the left, its content on the right. */
export default function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="grid gap-6 border-t border-rule py-14 md:grid-cols-[14rem_minmax(0,1fr)] md:gap-12 md:py-20"
    >
      <h2 id={`${id}-title`} className="font-serif text-3xl font-semibold leading-none tracking-tight md:sticky md:top-24 md:self-start">
        {title}
      </h2>
      <div className="min-w-0">{children}</div>
    </section>
  );
}
