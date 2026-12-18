/** Inline icons. All decorative: the control that holds one has a text name. */

const base = {
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
  focusable: false,
} as const;

export function ArrowIcon({ className }: { className?: string }) {
  return (
    <svg {...base} className={className}>
      <path d="M4 12h15M13 6l6 6-6 6" />
    </svg>
  );
}

export function MenuIcon() {
  return (
    <svg {...base}>
      <path d="M3 8h18M3 16h18" />
    </svg>
  );
}

export function CloseIcon() {
  return (
    <svg {...base}>
      <path d="M5 5l14 14M19 5L5 19" />
    </svg>
  );
}

export function SliderIcon() {
  return (
    <svg {...base} strokeWidth={2}>
      <path d="M9 7l-5 5 5 5M15 7l5 5-5 5" />
    </svg>
  );
}

export function CheckIcon({ className }: { className?: string }) {
  return (
    <svg {...base} width={20} height={20} className={className}>
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  );
}

export function ChevronIcon() {
  return (
    <svg {...base} width={16} height={16} strokeWidth={2}>
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}
