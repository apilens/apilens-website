"use client";

import { ReactLenis } from "lenis/react";
import { type ReactNode, useSyncExternalStore } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void) {
  const q = window.matchMedia(QUERY);
  q.addEventListener("change", onChange);
  return () => q.removeEventListener("change", onChange);
}

/**
 * Inertial page scrolling (Lenis). Off for people who ask the OS for reduced
 * motion, and on the server: they get the browser's own scrolling.
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  const reduced = useSyncExternalStore(
    subscribe,
    () => window.matchMedia(QUERY).matches,
    () => true,
  );

  if (reduced) return <>{children}</>;
  return (
    <ReactLenis root options={{ lerp: 0.085, wheelMultiplier: 0.95, smoothWheel: true }}>
      {children}
    </ReactLenis>
  );
}
