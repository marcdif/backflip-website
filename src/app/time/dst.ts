// Daylight Saving Time helpers for any IANA time zone.

import { offsetAt } from "./zones";

const MINUTE = 60_000;
const DAY = 24 * 60 * MINUTE;
/** How far ahead to look for transitions. */
const SEARCH_DAYS = 2 * 366;

export type DstTransition = {
  /** The instant the clocks change. */
  at: number;
  /** UTC offsets in minutes east of UTC, before and after the change. */
  fromOffset: number;
  toOffset: number;
  /** true if this transition starts DST (clocks move forward). */
  starts: boolean;
};

export type DstInfo = {
  /** false if no transitions were found in the search window. */
  observesDst: boolean;
  /** Whether the zone is currently on daylight time. */
  inDst: boolean;
  transitions: DstTransition[];
};

/** Binary-search the exact minute the offset changes between lo and hi. */
function findChange(lo: number, hi: number, tz: string): number {
  const before = offsetAt(lo, tz);
  while (hi - lo > MINUTE) {
    const mid = lo + Math.floor((hi - lo) / 2);
    if (offsetAt(mid, tz) === before) lo = mid;
    else hi = mid;
  }
  // Transitions happen on minute boundaries: the change is at the first
  // boundary after lo (the last instant known to have the old offset).
  return Math.floor(lo / MINUTE) * MINUTE + MINUTE;
}

export function getDstInfo(now: number, tz: string, count = 2): DstInfo {
  const transitions: DstTransition[] = [];
  let t = now;
  let offset = offsetAt(t, tz);
  for (let day = 0; day < SEARCH_DAYS && transitions.length < count; day++) {
    const next = t + DAY;
    const nextOffset = offsetAt(next, tz);
    if (nextOffset !== offset) {
      const at = findChange(t, next, tz);
      transitions.push({ at, fromOffset: offset, toOffset: nextOffset, starts: nextOffset > offset });
    }
    t = next;
    offset = nextOffset;
  }

  // Standard time is the smaller of the offsets seen across the year.
  const year = new Date(now).getUTCFullYear();
  const standard = Math.min(offsetAt(Date.UTC(year, 0, 1), tz), offsetAt(Date.UTC(year, 6, 1), tz));

  return {
    observesDst: transitions.length > 0,
    inDst: offsetAt(now, tz) > standard,
    transitions,
  };
}
