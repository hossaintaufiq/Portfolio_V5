import { useEffect, useState } from "react";

/**
 * The id of the section crossing the middle of the screen.
 * Sections are looked up on every check, so one that is re-rendered
 * after the page loads is still followed.
 */
export function useActive(ids: readonly string[]) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    let frame = 0;
    const check = () => {
      frame = 0;
      const line = window.innerHeight * 0.46;
      const passed = ids.filter((id) => {
        const el = document.getElementById(id);
        return el && el.getBoundingClientRect().top <= line;
      });
      setActive(passed.at(-1) ?? ids[0]);
    };
    const queue = () => {
      frame ||= window.requestAnimationFrame(check);
    };
    queue();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
    };
  }, [ids]);
  return active;
}
