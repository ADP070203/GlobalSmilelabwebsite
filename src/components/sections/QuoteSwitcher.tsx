"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";

/** Time each quote stays up before the next one, until the reader picks a name. */
const ROTATE_MS = 10_000;

interface Quote {
  name: string;
  quote: string;
}

/**
 * One testimonial at a time, large, chosen with the four names above it
 * (tabs). Every quote is in the HTML (search engines, find-in-page); only the
 * chosen one is shown. Until the reader picks a name the quotes follow each
 * other every ten seconds (owner's request); a click or an arrow key stops
 * that for good, and it waits while the pointer or the keyboard focus is on
 * the quotes, while the page is in a background tab, and it never runs with
 * reduced motion. Without JavaScript all four are listed (see the <noscript>
 * rule in Reviews.tsx).
 */
export function QuoteSwitcher({ items, label }: { items: readonly Quote[]; label: string }) {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const [held, setHeld] = useState(false);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    if (!auto || held || items.length < 2) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      if (!document.hidden) setActive((index) => (index + 1) % items.length);
    }, ROTATE_MS);
    return () => window.clearInterval(id);
  }, [auto, held, items.length]);

  const choose = (index: number) => {
    setAuto(false);
    setActive(index);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    let next = active;
    if (step) next = (active + step + items.length) % items.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = items.length - 1;
    else return;
    event.preventDefault();
    choose(next);
    tabs.current[next]?.focus();
  };

  return (
    <div
      className="quotes"
      onPointerEnter={() => setHeld(true)}
      onPointerLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={() => setHeld(false)}
    >
      <div className="quotes-stage">
        {items.map((item, index) => (
          <figure
            key={item.name}
            id={`quote-panel-${index}`}
            role="tabpanel"
            aria-labelledby={`quote-tab-${index}`}
            className="quote"
            data-active={index === active ? "" : undefined}
          >
            <blockquote>
              <p>{item.quote}</p>
            </blockquote>
            {/* Named again for the no-JavaScript list; the tab already names it otherwise. */}
            <figcaption className="quote-name t-body">{item.name}</figcaption>
          </figure>
        ))}
      </div>
      <div className="quote-tabs" role="tablist" aria-label={label} onKeyDown={onKeyDown}>
        {items.map((item, index) => (
          <button
            key={item.name}
            ref={(el) => {
              tabs.current[index] = el;
            }}
            type="button"
            role="tab"
            id={`quote-tab-${index}`}
            aria-controls={`quote-panel-${index}`}
            aria-selected={index === active}
            tabIndex={index === active ? 0 : -1}
            className="quote-tab"
            onClick={() => choose(index)}
          >
            {item.name}
          </button>
        ))}
      </div>
    </div>
  );
}
