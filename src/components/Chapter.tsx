import type { ReactNode } from "react";

/** A section opener: a small index line and a very large title. */
export default function Chapter({ index, title, note }: { index: string; title: ReactNode; note: string }) {
  return (
    <header className="reveal mb-14 md:mb-20">
      <div className="meta flex flex-col gap-2 border-t border-rule pt-4 sm:flex-row sm:justify-between sm:gap-6">
        <span>{index}</span>
        <span className="max-w-[34ch] sm:text-right">{note}</span>
      </div>
      <h2 className="display mt-8 text-[clamp(2.4rem,8.4vw,7.5rem)]">
        {title}
        <i aria-hidden="true" className="dot" />
      </h2>
    </header>
  );
}
