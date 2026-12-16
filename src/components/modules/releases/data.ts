/**
 * One demo story for the Releases page, the same night as the homepage: northwind/shop's
 * checkout-api ships v2.41.1 at 03:02, checkout starts failing, apiLens opens an incident at
 * 03:12, and the suspect is #412 "Check stock before paying" by dana (inventory/reserve.py).
 * Numbers hang together: checkout is about 30% of the traffic, so 14.1% failing there is the
 * 4.2% server error rate of the whole release.
 */

export type Health = "healthy" | "watch" | "faulty";
export type Stage = "adopted" | "replaced" | "low_adoption";

export type Release = {
  version: string;
  sha: string;
  stage: Stage;
  health: Health;
  /** Share of the app's requests now, 0..100. */
  adoption: number;
  errorFree: string;
  p95: string;
  newIssues: number;
  firstSeen: string;
  deploys: number;
};

/** The list (apps/ui releases-list.tsx), newest first. */
export const RELEASES: Release[] = [
  { version: "v2.41.1", sha: "a41c9e2", stage: "adopted", health: "faulty", adoption: 96, errorFree: "95.8%", p95: "168 ms", newIssues: 2, firstSeen: "Dec 14, 03:02", deploys: 1 },
  { version: "v2.41.0", sha: "7be20f1", stage: "replaced", health: "healthy", adoption: 4, errorFree: "99.9%", p95: "142 ms", newIssues: 0, firstSeen: "Dec 12, 16:40", deploys: 1 },
  { version: "v2.40.2", sha: "3c81d07", stage: "replaced", health: "healthy", adoption: 0, errorFree: "99.9%", p95: "139 ms", newIssues: 0, firstSeen: "Dec 10, 11:05", deploys: 1 },
  { version: "v2.40.1", sha: "e19a4b2", stage: "replaced", health: "healthy", adoption: 0, errorFree: "99.8%", p95: "145 ms", newIssues: 1, firstSeen: "Dec 8, 15:22", deploys: 2 },
  { version: "v2.40.0", sha: "9f02c6e", stage: "replaced", health: "watch", adoption: 0, errorFree: "99.9%", p95: "231 ms", newIssues: 0, firstSeen: "Dec 5, 10:48", deploys: 1 },
  { version: "v2.39.4", sha: "c27d5a8", stage: "replaced", health: "healthy", adoption: 0, errorFree: "99.9%", p95: "140 ms", newIssues: 0, firstSeen: "Dec 3, 09:14", deploys: 1 },
];

export const STAGE: Record<Stage, string> = { adopted: "Adopted", replaced: "Replaced", low_adoption: "Low adoption" };
export const HEALTH: Record<Health, string> = { healthy: "Healthy", watch: "Watch", faulty: "Faulty" };

/** The five tiles of v2.41.1 against v2.41.0 (releaseTiles in apps/ui lib/releases.ts). */
export const TILES: { label: string; value: string; sub: string; focus?: boolean }[] = [
  { label: "Error-free requests", value: "95.8%", sub: "was 99.9% in v2.41.0" },
  { label: "5xx rate", value: "4.2%", sub: "was 0.1%", focus: true },
  { label: "p95", value: "168 ms", sub: "was 142 ms" },
  { label: "Requests", value: "18.4k", sub: "17.9k in v2.41.0, same length" },
  { label: "New issues", value: "2", sub: "none in v2.41.0" },
];

/** 5xx rate per minute, 02:40 to 03:25; v2.41.1 reaches production at minute 22 (03:02). */
export const RELEASE_AT = 22;
export const SERVER_RATE = Array.from({ length: 45 }, (_, i) => {
  const n = Math.abs(Math.sin(i * 1.7)) * 0.08 + Math.abs(Math.sin(i * 0.9)) * 0.05;
  if (i < RELEASE_AT) return 0.06 + n;
  const ramp = Math.min(1, (i - RELEASE_AT + 1) / 5);
  return 0.1 + ramp * (3.9 + Math.sin(i * 1.3) * 0.35);
});

/** The Endpoints tab: before (v2.41.0) and after (v2.41.1), worst first. */
export const ENDPOINTS: { method: string; path: string; requests: string; err: [string, string]; errChange: string; p95: [string, string]; p95Change: string; worse?: boolean }[] = [
  { method: "POST", path: "/api/checkout", requests: "5,480", err: ["0.2%", "14.1%"], errChange: "+13.9 pts", p95: ["142 ms", "211 ms"], p95Change: "+69 ms", worse: true },
  { method: "POST", path: "/api/cart/items", requests: "3,912", err: ["0.1%", "0.3%"], errChange: "+0.2 pts", p95: ["88 ms", "91 ms"], p95Change: "+3 ms" },
  { method: "GET", path: "/api/products", requests: "6,104", err: ["<0.1%", "<0.1%"], errChange: "0.0 pts", p95: ["64 ms", "62 ms"], p95Change: "−2 ms" },
  { method: "GET", path: "/api/orders/{id}", requests: "1,877", err: ["0.1%", "0.1%"], errChange: "0.0 pts", p95: ["120 ms", "118 ms"], p95Change: "−2 ms" },
  { method: "POST", path: "/api/login", requests: "1,033", err: ["0.4%", "0.4%"], errChange: "0.0 pts", p95: ["97 ms", "99 ms"], p95Change: "+2 ms" },
];

/** The Commits tab of v2.41.1, newest first (commit-list.tsx). */
export const COMMITS: { sha: string; msg: string; author: string; files: number; when: string; suspect?: string; changed?: [string, string][] }[] = [
  {
    sha: "a41c9e2",
    msg: "Check stock before paying (#412)",
    author: "dana",
    files: 2,
    when: "Dec 14, 02:40",
    suspect: "Suspect for 2 issues",
    changed: [
      ["M", "inventory/reserve.py"],
      ["M", "inventory/tests/test_reserve.py"],
    ],
  },
  { sha: "5e0c4a7", msg: "Cache product images for a day (#411)", author: "lee", files: 3, when: "Dec 13, 18:22" },
  { sha: "b92e61d", msg: "Fix a typo in the receipt email (#410)", author: "maya", files: 1, when: "Dec 13, 14:05" },
  { sha: "0c7a3f9", msg: "Bump stripe to 9.2.0 (#409)", author: "sam", files: 2, when: "Dec 13, 11:47" },
  { sha: "71d4e08", msg: "Add order export to the admin (#408)", author: "lee", files: 5, when: "Dec 12, 17:30" },
];
