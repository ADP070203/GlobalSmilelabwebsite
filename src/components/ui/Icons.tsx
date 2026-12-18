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

/* ---------------------------------------------------------------------------
 * Content icons: one line style (24 px grid, 1.75 stroke, round joins), drawn
 * in the logo blue through `currentColor`. All decorative; the text beside an
 * icon always says the same thing.
 * ------------------------------------------------------------------------- */

const PATHS = {
  pin: (
    <>
      <path d="M12 21s-6.5-5.6-6.5-10.5a6.5 6.5 0 0 1 13 0C18.5 15.4 12 21 12 21z" />
      <circle cx="12" cy="10.5" r="2.25" />
    </>
  ),
  phone: (
    <path d="M6.6 3.5h2.9l1.5 4-2 1.5a12 12 0 0 0 6 6l1.5-2 4 1.5v2.9a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.6 5.7a2 2 0 0 1 2-2.2z" />
  ),
  mail: (
    <>
      <rect x="3" y="5.5" width="18" height="13" rx="2" />
      <path d="M3.5 7.5l8.5 6 8.5-6" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3.5 2" />
    </>
  ),
  tooth: (
    <path d="M7.5 3.5c-2.3 0-4 1.8-4 4.3 0 1.8.6 3 1 4.7.5 2 .7 4.3 1.2 6.3.3 1.2.9 1.7 1.5 1.7 1 0 1.3-1 1.5-2.5.2-1.7.6-3 1.8-3s1.6 1.3 1.8 3c.2 1.5.5 2.5 1.5 2.5.6 0 1.2-.5 1.5-1.7.5-2 .7-4.3 1.2-6.3.4-1.7 1-2.9 1-4.7 0-2.5-1.7-4.3-4-4.3-1.8 0-2.7 1-4.5 1s-2.7-1-4.5-1z" />
  ),
  denture: (
    <>
      <path d="M4 8h16v2a8 8 0 0 1-16 0z" />
      <path d="M8.5 8v8.2M12 8v10M15.5 8v8.2M4.3 12.5h15.4" />
    </>
  ),
  sparkle: (
    <>
      <path d="M11 3.5l1.8 5.2L18 10.5l-5.2 1.8L11 17.5l-1.8-5.2L4 10.5l5.2-1.8z" />
      <path d="M18.5 15.5v5M16 18h5" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3l7.5 3v5.5c0 4.5-3.2 8-7.5 9.5-4.3-1.5-7.5-5-7.5-9.5V6z" />
      <path d="M8.8 12l2.3 2.3 4.1-4.3" />
    </>
  ),
  /* The dental lab: a tooth with the technician's gear. */
  lab: (
    <>
      <path transform="translate(0.5 0.5) scale(0.8)" strokeWidth={2.1} d="M7.5 3.5c-2.3 0-4 1.8-4 4.3 0 1.8.6 3 1 4.7.5 2 .7 4.3 1.2 6.3.3 1.2.9 1.7 1.5 1.7 1 0 1.3-1 1.5-2.5.2-1.7.6-3 1.8-3s1.6 1.3 1.8 3c.2 1.5.5 2.5 1.5 2.5.6 0 1.2-.5 1.5-1.7.5-2 .7-4.3 1.2-6.3.4-1.7 1-2.9 1-4.7 0-2.5-1.7-4.3-4-4.3-1.8 0-2.7 1-4.5 1s-2.7-1-4.5-1z" />
      <circle cx="19.2" cy="19.2" r="1.3" />
      <path d="M19.2 15.6v1.2M19.2 21.6v1.2M15.6 19.2h1.2M21.6 19.2h1.2M16.7 16.7l.8.8M20.9 20.9l.8.8M21.7 16.7l-.8.8M17.5 20.9l-.8.8" />
    </>
  ),
  cog: (
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 3v2.6M12 18.4V21M3 12h2.6M18.4 12H21M5.6 5.6l1.9 1.9M16.5 16.5l1.9 1.9M18.4 5.6l-1.9 1.9M7.5 16.5l-1.9 1.9" />
      <circle cx="12" cy="12" r="6.5" />
    </>
  ),
  truck: (
    <>
      <path d="M2.5 6.5h11v10h-11zM13.5 10h4l3 3v3.5h-7" />
      <circle cx="7" cy="17.5" r="1.8" />
      <circle cx="17" cy="17.5" r="1.8" />
    </>
  ),
  route: (
    <>
      <circle cx="6" cy="18" r="2.25" />
      <circle cx="18" cy="6" r="2.25" />
      <path d="M8.25 18H15a3.5 3.5 0 0 0 0-7H9a3.5 3.5 0 0 1 0-7h6.75" />
    </>
  ),
  box: (
    <>
      <path d="M3.5 8L12 3.5 20.5 8v8L12 20.5 3.5 16z" />
      <path d="M3.5 8l8.5 4.5L20.5 8M12 12.5v8" />
    </>
  ),
  briefcase: (
    <>
      <rect x="3" y="7.5" width="18" height="12" rx="2" />
      <path d="M9 7.5V6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v1.5M3 13h18" />
    </>
  ),
  chat: <path d="M4 5.5h16v10.5H10l-4.5 3.5V16H4z" />,
  scan: (
    <>
      <path d="M4 8V5.5A1.5 1.5 0 0 1 5.5 4H8M16 4h2.5A1.5 1.5 0 0 1 20 5.5V8M20 16v2.5a1.5 1.5 0 0 1-1.5 1.5H16M8 20H5.5A1.5 1.5 0 0 1 4 18.5V16" />
      <path d="M3 12h18" />
    </>
  ),
  craft: (
    <>
      <path d="M4 20l1-4.5L16.5 4 20 7.5 8.5 19z" />
      <path d="M14 6.5l3.5 3.5" />
    </>
  ),
  layers: (
    <>
      <path d="M12 3.5l8.5 4.5-8.5 4.5L3.5 8z" />
      <path d="M3.5 12l8.5 4.5 8.5-4.5M3.5 16l8.5 4.5 8.5-4.5" />
    </>
  ),
} as const;

export type IconName = keyof typeof PATHS;

export function Icon({ name, size = 24 }: { name: IconName; size?: number }) {
  return (
    <svg {...base} width={size} height={size}>
      {PATHS[name]}
    </svg>
  );
}

/** An icon on a soft blue tile: the site's standard way to mark a topic. */
export function IconTile({
  name,
  className = "",
}: {
  name: IconName;
  className?: string;
}) {
  return (
    <span className={`icon-tile ${className}`} aria-hidden="true">
      <Icon name={name} size={28} />
    </span>
  );
}
