import type { ReactNode } from "react";
import { VenetianMask } from "lucide-react";

import { themeLook, type ThemeIconName } from "@/lib/trip";

const svg = {
  viewBox: "0 0 24 24",
  "aria-hidden": true,
  focusable: false,
} as const;

// Our own drawings, on the same 24px grid as the lucide icons. They follow
// currentColor, so they turn white or navy with the text on the band.
const icons: Record<ThemeIconName, (className: string) => ReactNode> = {
  // A bob wig: full rounded crown, a side-swept fringe, and the angled cut
  // that is longer at the front than at the back.
  wig: (className) => (
    <svg {...svg} className={className}>
      <path
        fill="currentColor"
        d="M12 2.2c-5.4 0-8.6 3.7-8.6 8.4v5.2c0 1 .5 1.7 1.4 2l2.8 1.6V10.2c2.6-.1 4.8-1.2 6.2-3 .4 1.4 1.3 2.4 2.6 2.9v9.3l2.8-1.6c.9-.3 1.4-1 1.4-2v-5.2c0-4.7-3.2-8.4-8.6-8.4Z"
      />
    </svg>
  ),
  // Big ski goggles: one wide lens with a nose dip, a strap stub on each side.
  goggles: (className) => (
    <svg
      {...svg}
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path
        d="M5.2 6.5h13.6a3.2 3.2 0 0 1 3.2 3.2v2.6a3.7 3.7 0 0 1-3.7 3.7h-3a1.8 1.8 0 0 1-1.6-.9l-.8-1.4a1.1 1.1 0 0 0-1.8 0l-.8 1.4a1.8 1.8 0 0 1-1.6.9h-3A3.7 3.7 0 0 1 2 12.3V9.7a3.2 3.2 0 0 1 3.2-3.2Z"
        fill="currentColor"
        fillOpacity={0.3}
      />
      <path d="M2 9.3H1v3.4h1M22 9.3h1v3.4h-1" />
      <path d="M6 9.3c.8-.3 1.7-.4 2.5-.5" />
    </svg>
  ),
  // A cowboy hat: pinched crown with a dent on top, brim curling up at both ends.
  hat: (className) => (
    <svg {...svg} className={className}>
      <path
        fill="currentColor"
        d="M8.6 5.2c-1.4.3-2.1 2.1-2.4 4.4l-.5 4.1c2 .7 4.1 1 6.3 1s4.3-.3 6.3-1l-.5-4.1c-.3-2.3-1-4.1-2.4-4.4-1.1-.2-1.9.6-3.4.6s-2.3-.8-3.4-.6Z"
      />
      <path
        fill="currentColor"
        d="M1.3 12.4c.9-.4 1.7 0 2.4.7 2.2 2 5.1 3 8.3 3s6.1-1 8.3-3c.7-.7 1.5-1.1 2.4-.7-.4 2.3-1.8 4.3-4.1 5.4-1.9.9-4.1 1.4-6.6 1.4s-4.7-.5-6.6-1.4c-2.3-1.1-3.7-3.1-4.1-5.4Z"
      />
    </svg>
  ),
  mask: (className) => <VenetianMask className={className} aria-hidden="true" />,
};

/** The theme's icon (themeLooks in trip.ts), sized by the caller. */
export function ThemeIcon({ theme, className }: { theme: string; className: string }) {
  return <>{icons[themeLook(theme).icon](className)}</>;
}

// A day's dress-up theme as a pill in the theme's colour, matching the band on
// theme days in The week.
export function ThemeTag({ theme }: { theme: string }) {
  const look = themeLook(theme);
  return (
    <p
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-bold ${look.text === "light" ? "text-white" : "text-ink"}`}
      style={{ background: look.band }}
    >
      <ThemeIcon theme={theme} className="size-5 shrink-0" />
      {theme} theme
    </p>
  );
}
