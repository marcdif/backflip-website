"use client";

import { useId, useMemo, useState } from "react";
import { formatOffset, listZones, zoneLabel } from "./zones";

type Props = {
  /** The device's own time zone. */
  deviceTz: string;
  /** The zone currently shown on the clock. */
  selectedTz: string;
  /** null resets to the device's time zone. */
  onChange: (tz: string | null) => void;
};

export default function TimeZonePicker({ deviceTz, selectedTz, onChange }: Props) {
  const [query, setQuery] = useState("");
  const searchId = useId();
  // Build the list once; offsets in the labels are as of when the page loaded.
  const [zones] = useState(() => listZones(Date.now()));

  const matches = useMemo(() => {
    const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
    if (terms.length === 0) return zones;
    return zones.filter((z) => terms.every((t) => z.search.includes(t)));
  }, [zones, query]);

  const usingDevice = selectedTz === deviceTz;

  return (
    <section className="panel flex flex-col p-6">
      <div className="flex items-start justify-between gap-3">
        <h2 className="text-xs font-semibold tracking-[0.2em] text-teal-300/80 uppercase">Choose time zone</h2>
        {!usingDevice && (
          <button
            type="button"
            onClick={() => {
              onChange(null);
              setQuery("");
            }}
            className="text-xs font-semibold text-sky-300 underline decoration-sky-300/40 underline-offset-4 hover:text-sky-200"
          >
            Use my time zone
          </button>
        )}
      </div>

      <label htmlFor={searchId} className="sr-only">
        Search time zones
      </label>
      <input
        id={searchId}
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search by city, region, or offset…"
        autoComplete="off"
        className="mt-3 w-full rounded-lg border border-teal-400/25 bg-slate-950/50 px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:border-teal-300/60 focus:outline-none"
      />

      <ul aria-label="Time zones" className="mt-3 max-h-48 flex-1 space-y-0.5 overflow-y-auto pr-1">
        {matches.length === 0 && <li className="px-3 py-2 text-sm text-slate-400">No matching time zones.</li>}
        {matches.map((z) => {
          const selected = z.tz === selectedTz;
          return (
            <li key={z.tz}>
              <button
                type="button"
                onClick={() => onChange(z.tz === deviceTz ? null : z.tz)}
                aria-pressed={selected}
                title={z.longName}
                className={`flex w-full items-center justify-between gap-3 rounded-md px-3 py-1.5 text-left text-sm transition ${
                  selected ? "bg-teal-400/15 text-white" : "text-body hover:bg-teal-400/5 hover:text-teal-100"
                }`}
              >
                <span className="truncate">
                  {zoneLabel(z.tz)}
                  {z.tz === deviceTz && <span className="ml-2 text-xs text-teal-300">(yours)</span>}
                </span>
                <span className="shrink-0 font-mono text-xs text-slate-400 tabular-nums">{formatOffset(z.offset)}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
