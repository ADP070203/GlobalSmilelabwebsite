"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Fills the ring of each step while the page scrolls.
 *
 * Every step is a card in the grid and stays visible. This component only
 * writes `--q` (0 to 1) on each card: how far that card has travelled from
 * the lower part of the screen to its resting zone. CSS turns it into the
 * ring's fill, from the end of the previous step to the end of this one.
 * Cards that share a row start one after the other, in step order.
 *
 * With reduced motion `--q` is not written and everything shows its final
 * state.
 */
export function StepsScroller({ children }: { children: ReactNode }) {
  const wrap = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    if (!document.documentElement.classList.contains("js-motion")) return;
    const steps = Array.from(el.querySelectorAll<HTMLElement>(".step"));
    if (steps.length === 0) return;
    let frame = 0;

    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      // Layout positions, not painted ones: the cards move while they
      // settle in, and that must not feed back into the measurement.
      const list = steps[0].parentElement as HTMLElement;
      const listTop = list.getBoundingClientRect().top - list.offsetTop;
      const rects = steps.map((step) => ({ top: listTop + step.offsetTop }));
      let rowTop = Number.NaN;
      let column = 0;
      rects.forEach((rect, i) => {
        // position in its row, so neighbours fill in sequence
        if (Math.abs(rect.top - rowTop) < 2) column += 1;
        else {
          rowTop = rect.top;
          column = 0;
        }
        const start = vh * (0.86 - column * 0.09);
        const q = Math.min(1, Math.max(0, (start - rect.top) / (vh * 0.22)));
        steps[i].style.setProperty("--q", q.toFixed(3));
      });
    };
    const request = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
      steps.forEach((step) => step.style.removeProperty("--q"));
    };
  }, []);

  return (
    <div ref={wrap} className="steps-scroll section-body">
      {children}
    </div>
  );
}
