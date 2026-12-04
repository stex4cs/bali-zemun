import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;
const base = {
  width: 20,
  height: 20,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.3,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

export const IconArea = (p: P) => (
  <svg {...base} {...p}>
    <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />
  </svg>
);
export const IconGuests = (p: P) => (
  <svg {...base} {...p}>
    <circle cx="9" cy="8" r="3.2" />
    <path d="M3.5 19c.6-3.2 2.8-5 5.5-5s4.9 1.8 5.5 5" />
    <path d="M15.5 5.2a3 3 0 0 1 0 5.6M17.5 14.4c1.6.6 2.7 2.2 3 4.6" />
  </svg>
);
export const IconBed = (p: P) => (
  <svg {...base} {...p}>
    <path d="M3 18V7M3 14h18v4M21 14v-2.5A2.5 2.5 0 0 0 18.5 9H11v5" />
    <circle cx="7" cy="11" r="1.6" />
  </svg>
);
export const IconArrow = (p: P) => (
  <svg {...base} {...p}>
    <path d="M4 12h16M14 6l6 6-6 6" />
  </svg>
);
export const IconChevronLeft = (p: P) => (
  <svg {...base} {...p}>
    <path d="M15 5l-7 7 7 7" />
  </svg>
);
export const IconChevronRight = (p: P) => (
  <svg {...base} {...p}>
    <path d="M9 5l7 7-7 7" />
  </svg>
);
export const IconClose = (p: P) => (
  <svg {...base} {...p}>
    <path d="M5 5l14 14M19 5L5 19" />
  </svg>
);
export const IconPhone = (p: P) => (
  <svg {...base} {...p}>
    <path d="M5 4h3.5l1.5 4-2 1.3a11 11 0 0 0 6.7 6.7L16 14l4 1.5V19a1.5 1.5 0 0 1-1.6 1.5C10.6 20 4 13.4 3.5 5.6A1.5 1.5 0 0 1 5 4z" />
  </svg>
);
export const IconMail = (p: P) => (
  <svg {...base} {...p}>
    <rect x="3" y="5.5" width="18" height="13" rx="1" />
    <path d="M3.5 6.5l8.5 6.5 8.5-6.5" />
  </svg>
);
export const IconPin = (p: P) => (
  <svg {...base} {...p}>
    <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" />
    <circle cx="12" cy="9.5" r="2.5" />
  </svg>
);
export const IconCheck = (p: P) => (
  <svg {...base} {...p}>
    <path d="M5 12.5l4.5 4.5L19 7.5" />
  </svg>
);
export const IconExpand = (p: P) => (
  <svg {...base} {...p}>
    <path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7" />
  </svg>
);

/** Brand mark: three arches — a nod to the Colosseum. */
export const ArchMark = (p: P) => (
  <svg viewBox="0 0 48 32" fill="none" stroke="currentColor" strokeWidth={1.4} aria-hidden {...p}>
    <path d="M2 31h44M4 31V13M44 31V13M2 12h44M4 8h40" />
    <path d="M9 31V21a5 5 0 0 1 10 0v10M19 31V21a5 5 0 0 1 10 0v10M29 31V21a5 5 0 0 1 10 0v10" />
    <path d="M14 4h20" />
  </svg>
);

/** WhatsApp: round speech bubble with a handset. */
export const IconWhatsApp = (p: P) => (
  <svg {...base} {...p}>
    <path d="M4.3 19.7l1.1-3.6A8.5 8.5 0 1 1 8.4 19l-4.1.7z" />
    <path d="M9.2 8.3c.3-.6.6-.6.9-.6h.5c.2 0 .4.1.5.4l.7 1.6c.1.2 0 .4-.1.6l-.5.6c-.1.1-.1.3 0 .5.6 1 1.4 1.8 2.4 2.3.2.1.4.1.5-.1l.6-.6c.2-.2.4-.2.6-.1l1.6.8c.2.1.3.3.3.5 0 .7-.4 1.4-1.1 1.6-.7.2-1.6.1-3.1-.6a9 9 0 0 1-3.6-3.6c-.6-1.2-.6-2.3-.2-3.3z" />
  </svg>
);

/** Viber: rounded bubble with a handset and signal arcs. */
export const IconViber = (p: P) => (
  <svg {...base} {...p}>
    <path d="M12 2.8c5.2 0 8.2 2.1 8.2 7.4s-3 7.3-8.2 7.3c-.8 0-1.5 0-2.2-.1L6.8 20v-3.3C4.6 15.6 3.8 13.4 3.8 10.2 3.8 4.9 6.8 2.8 12 2.8z" />
    <path d="M9.6 7.4c.2-.3.6-.4.9-.2l.9.7c.3.2.3.6.1.9l-.4.5c.4.9 1.1 1.6 2 2l.5-.4c.3-.2.7-.2.9.1l.7.9c.2.3.1.7-.2.9-.6.5-1.4.6-2.1.3a6.6 6.6 0 0 1-3.6-3.6c-.3-.7-.2-1.5.3-2.1z" />
    <path d="M13 5.6a3.6 3.6 0 0 1 3.4 3.4M13 7.3a1.9 1.9 0 0 1 1.7 1.7" />
  </svg>
);

/** Telegram: paper plane. */
export const IconTelegram = (p: P) => (
  <svg {...base} {...p}>
    <path d="M21 4.5L3 11.4l5.6 2.1L18 7.2l-7.4 7.4.2 5 3-3.4 3.7 2.8L21 4.5z" />
  </svg>
);
