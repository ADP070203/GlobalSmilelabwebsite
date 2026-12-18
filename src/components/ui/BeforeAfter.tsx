"use client";

import { useId, useState } from "react";
import type { Asset } from "@/lib/assets";

export interface ComparePair {
  key: string;
  label: string;
  before: Asset;
  after: Asset;
  beforeAlt: string;
  afterAlt: string;
}

/**
 * Before and after as two small photographs side by side. The lab's photo
 * pairs are not shot from the same position, so they are shown next to each
 * other rather than overlaid. A two-option control (native radio buttons, so
 * arrow keys work) switches between pairs.
 */
export function BeforeAfter({
  pairs,
  legend,
  before,
  after,
}: {
  pairs: ComparePair[];
  legend: string;
  before: string;
  after: string;
}) {
  const group = useId();
  const [active, setActive] = useState(pairs[0].key);
  const pair = pairs.find((p) => p.key === active) ?? pairs[0];
  const shots = [
    { tag: before, asset: pair.before, alt: pair.beforeAlt },
    { tag: after, asset: pair.after, alt: pair.afterAlt },
  ];

  return (
    <div className="ba">
      <div className="ba-pair" data-pair={pair.key}>
        {shots.map((s) => (
          <figure key={s.asset.src} className="ba-shot">
            <img
              src={s.asset.src}
              width={s.asset.width}
              height={s.asset.height}
              alt={s.alt}
              loading="lazy"
              decoding="async"
            />
            <figcaption className="ba-tag t-label">{s.tag}</figcaption>
          </figure>
        ))}
      </div>
      <fieldset className="pair-switch">
        <legend className="sr-only">{legend}</legend>
        {pairs.map((p) => (
          <label key={p.key} className="pair-option t-label">
            <input
              type="radio"
              name={group}
              value={p.key}
              checked={p.key === active}
              onChange={() => setActive(p.key)}
            />
            <span>{p.label}</span>
          </label>
        ))}
      </fieldset>
    </div>
  );
}
