import { Plus } from "lucide-react";
import type { ReactNode } from "react";

/** A closed line that opens for the detail, so the page stays scannable. */
export default function Row({
  id,
  title,
  note,
  meta,
  children,
}: {
  id?: string;
  title: string;
  note?: string;
  meta?: string;
  children: ReactNode;
}) {
  return (
    <details id={id} className="group scroll-mt-24 border-b border-rule">
      <summary className="flex cursor-pointer list-none items-start gap-4 py-5 [&::-webkit-details-marker]:hidden">
        <span className="min-w-0 flex-1">
          <span className="block text-lg font-semibold leading-snug group-hover:text-signal">{title}</span>
          {note && <span className="mt-1 block leading-relaxed text-muted">{note}</span>}
          {meta && <span className="mt-1 block text-sm tabular-nums text-muted">{meta}</span>}
        </span>
        <Plus className="mt-1 h-5 w-5 shrink-0 text-signal transition-transform duration-200 group-open:rotate-45" aria-hidden="true" />
      </summary>
      <div className="max-w-[68ch] space-y-4 pb-7 leading-relaxed">{children}</div>
    </details>
  );
}
