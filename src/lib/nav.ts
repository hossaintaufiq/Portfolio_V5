/** Scroll to a section or project and pulse it so the eye finds it. */
export function goTo(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  // Open any closed row that hides the target.
  for (let d = el.closest("details"); d; d = d.parentElement?.closest("details") ?? null) d.open = true;
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({ behavior: calm ? "auto" : "smooth", block: "start" });
  el.classList.remove("nav-flash");
  void el.offsetWidth; // restart the animation if it is already running
  el.classList.add("nav-flash");
  window.setTimeout(() => el.classList.remove("nav-flash"), 1800);
}

export const OPEN_PALETTE = "open-palette";
export const OPEN_GUIDE = "open-guide";
