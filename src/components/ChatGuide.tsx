"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ArrowRight, ArrowUp, ExternalLink, MessageCircle, X } from "lucide-react";
import { FIRST_CHIPS, reply, type Action, type Reply } from "@/lib/guide";
import { OPEN_GUIDE, goTo } from "@/lib/nav";

type Message = { id: number; from: "bot" | "user"; text: string; actions?: Action[] };

const GREETING: Reply = {
  text: "Hi, I am the guide for this portfolio. Ask me about the projects, experience or skills, or tell me where to go and I will scroll you there.",
  chips: FIRST_CHIPS,
};

// Phones and short windows (a phone on its side) get a full-screen chat.
const COMPACT = "(max-width: 639px), (max-height: 500px)";

const subscribeCompact = (onChange: () => void) => {
  const query = window.matchMedia(COMPACT);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
};

export default function ChatGuide() {
  const compact = useSyncExternalStore(
    subscribeCompact,
    () => window.matchMedia(COMPACT).matches,
    () => false,
  );
  const [open, setOpen] = useState(false);
  const [typing, setTyping] = useState(false);
  const [input, setInput] = useState("");
  const [chips, setChips] = useState<string[]>(GREETING.chips ?? []);
  const [messages, setMessages] = useState<Message[]>([
    { id: 0, from: "bot", text: GREETING.text },
  ]);
  const nextId = useRef(1);
  const log = useRef<HTMLDivElement>(null);
  const field = useRef<HTMLInputElement>(null);
  const timer = useRef<number | undefined>(undefined);
  const panel = useRef<HTMLDivElement>(null);
  const launcher = useRef<HTMLButtonElement>(null);
  const closer = useRef<HTMLButtonElement>(null);
  const refocus = useRef(false);

  const close = () => {
    refocus.current = true;
    setOpen(false);
  };

  // A link ending in #guide, or an "open guide" event, opens the chat.
  useEffect(() => {
    const t = window.setTimeout(() => {
      if (window.location.hash === "#guide") setOpen(true);
    }, 0);
    const onOpen = () => {
      setOpen(true);
    };
    window.addEventListener(OPEN_GUIDE, onOpen);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener(OPEN_GUIDE, onOpen);
    };
  }, []);

  // Keep the newest message in view.
  useEffect(() => {
    const el = log.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, typing, open, compact]);

  // On touch screens, focusing the field would throw the keyboard over the chat
  // before the visitor has read anything, so focus the close button instead.
  useEffect(() => {
    if (open) {
      const touch = window.matchMedia("(pointer: coarse)").matches;
      (touch ? closer : field).current?.focus();
    } else if (refocus.current) {
      refocus.current = false;
      launcher.current?.focus();
    }
  }, [open]);

  // Full screen: hold the page still, keep focus inside, and fit the panel to
  // the visible area so the on-screen keyboard never covers the input.
  useEffect(() => {
    const el = panel.current;
    if (!open || !compact || !el) return;
    const root = document.documentElement;
    const overflow = root.style.overflow;
    root.style.overflow = "hidden";

    const view = window.visualViewport;
    const fit = () => {
      // While pinch-zoomed, leave the panel alone so it can be panned.
      if (!view || view.scale > 1.01) return;
      el.style.top = `${view.offsetTop}px`;
      el.style.height = `${view.height}px`;
      if (log.current) log.current.scrollTop = log.current.scrollHeight;
    };
    fit();
    view?.addEventListener("resize", fit);
    view?.addEventListener("scroll", fit);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        refocus.current = true;
        setOpen(false);
        return;
      }
      if (e.key !== "Tab") return;
      const items = el.querySelectorAll<HTMLElement>("a[href], button:not(:disabled), input");
      const first = items[0];
      const last = items[items.length - 1];
      const inside = el.contains(document.activeElement);
      if (e.shiftKey && (!inside || document.activeElement === first)) {
        e.preventDefault();
        last?.focus();
      } else if (!e.shiftKey && (!inside || document.activeElement === last)) {
        e.preventDefault();
        first?.focus();
      }
    };
    window.addEventListener("keydown", onKey);

    return () => {
      root.style.overflow = overflow;
      view?.removeEventListener("resize", fit);
      view?.removeEventListener("scroll", fit);
      window.removeEventListener("keydown", onKey);
      el.style.top = "";
      el.style.height = "";
    };
  }, [open, compact]);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  // Scroll to a target. A full-screen chat steps aside first, and the scroll
  // waits a moment so the page is unlocked again.
  const travel = (id: string) => {
    if (!window.matchMedia(COMPACT).matches) return goTo(id);
    setOpen(false);
    window.setTimeout(() => goTo(id), 50);
  };

  const send = (raw: string) => {
    const text = raw.trim();
    if (!text || typing) return;
    setInput("");
    setChips([]);
    setMessages((m) => [...m, { id: nextId.current++, from: "user", text }]);
    setTyping(true);
    timer.current = window.setTimeout(() => {
      const r = reply(text);
      setMessages((m) => [
        ...m,
        { id: nextId.current++, from: "bot", text: r.text, actions: r.actions },
      ]);
      setChips(r.chips ?? FIRST_CHIPS);
      setTyping(false);
      if (r.autoNav) travel(r.autoNav);
    }, 450);
  };

  const run = (a: Action) => {
    if (a.kind === "nav") travel(a.id);
  };

  return (
    <div className="fixed bottom-4 right-4 z-[60] sm:bottom-6 sm:right-6">
      {open && (
        <div
          ref={panel}
          role="dialog"
          aria-label="Portfolio guide"
          aria-modal={compact}
          onKeyDown={(e) => !compact && e.key === "Escape" && close()}
          className={`flex flex-col overflow-hidden bg-[var(--arch-node)] text-ink ${
            compact
              ? "fixed inset-x-0 top-0 h-dvh"
              : "absolute bottom-16 right-0 h-[min(34rem,calc(100dvh-7rem))] w-[24rem] border border-rule shadow-[0_30px_70px_-20px_rgba(0,0,0,0.8)]"
          }`}
        >
          <div className="flex items-center justify-between border-b border-rule bg-[var(--page-b)] px-4 py-3">
            <div className="flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-signal font-serif text-sm font-semibold text-paper">
                T
              </span>
              <div className="leading-tight">
                <p className="text-sm font-semibold">Portfolio guide</p>
                <p className="flex items-center gap-1.5 text-xs text-muted">
                  <span className="h-1.5 w-1.5 rounded-full bg-signal" />
                  Ask, or tell me where to go
                </p>
              </div>
            </div>
            <button
              ref={closer}
              type="button"
              onClick={close}
              aria-label="Close the guide"
              className="-mr-2 flex h-11 w-11 items-center justify-center rounded text-muted hover:text-ink"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <div
            ref={log}
            role="log"
            aria-live="polite"
            className="min-h-0 flex-1 space-y-3 overflow-y-auto overscroll-contain px-4 py-4"
          >
            {messages.map((m) => (
              <div key={m.id} className={m.from === "user" ? "flex justify-end" : "flex"}>
                <div
                  className={`max-w-[min(88%,34rem)] whitespace-pre-line [overflow-wrap:anywhere] px-3.5 py-2.5 text-sm leading-relaxed ${
                    m.from === "user"
                      ? "bg-signal text-paper"
                      : "border border-rule bg-[var(--surface)]"
                  }`}
                >
                  {m.text}
                  {m.actions && m.actions.length > 0 && (
                    <span className="mt-3 flex flex-wrap gap-2">
                      {m.actions.map((a) =>
                        a.kind === "nav" ? (
                          <button
                            key={a.label + a.id}
                            type="button"
                            onClick={() => run(a)}
                            className="inline-flex min-h-8 items-center gap-1 border border-signal px-2.5 py-1 text-xs font-medium text-signal hover:bg-signal hover:text-[var(--arch-node)]"
                          >
                            {a.label}
                            <ArrowRight className="h-3 w-3" aria-hidden="true" />
                          </button>
                        ) : (
                          <a
                            key={a.label + a.href}
                            href={a.href}
                            target={a.href.startsWith("mailto:") ? undefined : "_blank"}
                            rel="noreferrer"
                            className="inline-flex min-h-8 items-center gap-1 border border-rule px-2.5 py-1 text-xs font-medium hover:border-signal hover:text-signal"
                          >
                            {a.label}
                            <ExternalLink className="h-3 w-3" aria-hidden="true" />
                          </a>
                        ),
                      )}
                    </span>
                  )}
                </div>
              </div>
            ))}
            {typing && (
              <div className="flex">
                <div className="flex items-center gap-1 border border-rule bg-[var(--surface)] px-3.5 py-3" aria-label="Typing">
                  {[0, 1, 2].map((i) => (
                    <span
                      key={i}
                      className="h-1.5 w-1.5 rounded-full bg-muted motion-safe:animate-bounce"
                      style={{ animationDelay: `${i * 120}ms` }}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>

          {chips.length > 0 && !typing && (
            <div
              className={`flex gap-2 border-t border-rule px-4 [&>*]:shrink-0 ${
                compact ? "overflow-x-auto whitespace-nowrap py-2" : "flex-wrap py-3"
              }`}
            >
              {chips.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => send(c)}
                  className="min-h-9 pointer-coarse:min-h-11 rounded-full border border-rule px-3.5 py-1.5 text-xs font-medium hover:border-signal hover:text-signal"
                >
                  {c}
                </button>
              ))}
            </div>
          )}

          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
            className="flex items-center gap-2 border-t border-rule px-3 py-3"
          >
            <label htmlFor="guide-input" className="sr-only">
              Ask the guide
            </label>
            <input
              id="guide-input"
              ref={field}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Try: show me the Kia project"
              autoComplete="off"
              maxLength={200}
              className="min-w-0 flex-1 bg-transparent px-2 py-2 text-sm max-sm:text-base pointer-coarse:text-base placeholder:text-muted focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Send"
              disabled={!input.trim() || typing}
              className="flex h-9 w-9 shrink-0 pointer-coarse:h-11 pointer-coarse:w-11 items-center justify-center bg-signal text-paper disabled:opacity-40"
            >
              <ArrowUp className="h-4 w-4" aria-hidden="true" />
            </button>
          </form>
        </div>
      )}

      <button
        ref={launcher}
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-label={open ? "Close the portfolio guide" : "Open the portfolio guide"}
        className={`relative h-14 w-14 items-center justify-center rounded-full border border-rule bg-[var(--page-b)] text-signal transition-transform hover:scale-105 ${
          open && compact ? "hidden" : "flex"
        }`}
      >
        {open ? (
          <X className="h-6 w-6" aria-hidden="true" />
        ) : (
          <MessageCircle className="h-6 w-6" aria-hidden="true" />
        )}
        {!open && (
          <span className="absolute right-0.5 top-0.5 flex h-3 w-3">
            <span className="absolute inline-flex h-full w-full rounded-full bg-signal opacity-70 motion-safe:animate-ping" />
            <span className="relative inline-flex h-3 w-3 rounded-full border-2 border-[var(--page-b)] bg-signal" />
          </span>
        )}
      </button>
    </div>
  );
}
