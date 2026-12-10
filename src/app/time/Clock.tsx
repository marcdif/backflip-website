"use client";

import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { getDstInfo, type DstTransition } from "./dst";
import TimeZonePicker from "./TimeZonePicker";
import { deviceTimeZone, formatOffset, offsetAt, zoneCity, zoneLongName } from "./zones";

/** Number of round trips per sync; the fastest one is used. */
const SAMPLES = 5;
/** Re-sync periodically in case the device clock drifts or gets adjusted. */
const RESYNC_MS = 5 * 60 * 1000;
/** Offsets smaller than this (or the measurement accuracy) count as "exact". */
const EXACT_THRESHOLD_MS = 100;

/* ---------- 12/24-hour preference, saved in localStorage for repeat visits ---------- */

const FORMAT_KEY = "time-format";
const formatListeners = new Set<() => void>();

function subscribeFormat(listener: () => void) {
  formatListeners.add(listener);
  // Keep other open tabs in sync when the preference changes there.
  const onStorage = (e: StorageEvent) => e.key === FORMAT_KEY && listener();
  window.addEventListener("storage", onStorage);
  return () => {
    formatListeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function readHour12() {
  try {
    return localStorage.getItem(FORMAT_KEY) !== "24";
  } catch {
    return true; // storage unavailable (e.g. blocked): use the default
  }
}
// Default to 12-hour; the server always renders the default.
const getHour12Server = () => true;

function setHour12(hour12: boolean) {
  try {
    localStorage.setItem(FORMAT_KEY, hour12 ? "12" : "24");
  } catch {
    // storage unavailable: the choice still applies, it just won't be remembered
    memoryHour12 = hour12;
  }
  formatListeners.forEach((l) => l());
}
let memoryHour12: boolean | null = null;
const getHour12 = () => memoryHour12 ?? readHour12();

function timeOptions(hour12: boolean): Intl.DateTimeFormatOptions {
  return {
    hour: hour12 ? "numeric" : "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: hour12 ? "h12" : "h23",
  };
}

type Sync =
  | { status: "syncing" }
  | { status: "error" }
  | { status: "synced"; offset: number; accuracy: number };

/**
 * Measure how far the device clock is from the server clock, NTP-style:
 * the server's timestamp is assumed to be taken halfway through the round trip.
 * offset > 0 means the device clock is behind.
 */
async function measureOffset(): Promise<{ offset: number; accuracy: number }> {
  let best: { offset: number; rtt: number } | null = null;
  for (let i = 0; i < SAMPLES; i++) {
    const deviceStart = Date.now();
    const perfStart = performance.now();
    const res = await fetch("/api/time", { cache: "no-store" });
    const { now: serverNow } = (await res.json()) as { now: number };
    const rtt = performance.now() - perfStart;
    const offset = serverNow - (deviceStart + rtt / 2);
    if (!best || rtt < best.rtt) best = { offset, rtt };
  }
  return { offset: best!.offset, accuracy: best!.rtt / 2 };
}

export default function Clock() {
  const [sync, setSync] = useState<Sync>({ status: "syncing" });
  // null until mounted, so the server-rendered HTML never shows a stale time.
  const [deviceNow, setDeviceNow] = useState<number | null>(null);
  const hour12 = useSyncExternalStore(subscribeFormat, getHour12, getHour12Server);
  // null = follow the device's time zone.
  const [chosenTz, setChosenTz] = useState<string | null>(null);

  const offset = sync.status === "synced" ? sync.offset : 0;

  // Tick exactly on each second boundary of the corrected time.
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      const now = Date.now();
      setDeviceNow(now);
      const ms = (now + offset) % 1000;
      timer = setTimeout(tick, 1000 - ms + 5);
    };
    timer = setTimeout(tick, 0);
    return () => clearTimeout(timer);
  }, [offset]);

  // Sync with the server on load and every few minutes after.
  useEffect(() => {
    let cancelled = false;
    const run = async () => {
      try {
        const result = await measureOffset();
        if (!cancelled) setSync({ status: "synced", ...result });
      } catch {
        if (!cancelled) setSync((s) => (s.status === "synced" ? s : { status: "error" }));
      }
    };
    run();
    const interval = setInterval(run, RESYNC_MS);
    return () => {
      cancelled = true;
      clearInterval(interval);
    };
  }, []);

  const now = deviceNow === null ? null : new Date(deviceNow + offset);
  // Only known once running in the browser.
  const deviceTz = now ? deviceTimeZone() : null;
  const tz = chosenTz ?? deviceTz;

  return (
    <div className="space-y-6">
      <section className="panel px-6 py-12 text-center sm:py-16" aria-label="Current time">
        <p className="font-mono text-6xl font-bold tracking-tight text-white tabular-nums sm:text-8xl lg:text-9xl" aria-live="off">
          {now && tz ? <TimeDisplay date={now} hour12={hour12} tz={tz} /> : <span className="text-slate-600">--:--:--</span>}
        </p>
        <p className="mt-5 text-lg text-body sm:text-2xl">
          {now && tz ? formatDate(now, tz) : "\u00a0"}
        </p>
        <p className="mt-2 text-sm text-slate-400">
          {now && tz ? (
            <>
              {chosenTz ? "Time in " : ""}
              <span className="text-teal-200">{zoneCity(tz)}</span> · {formatOffset(offsetAt(now.getTime(), tz))}
              {chosenTz && (
                <>
                  {" · "}
                  <button
                    type="button"
                    onClick={() => setChosenTz(null)}
                    className="text-sky-300 underline decoration-sky-300/40 underline-offset-4 hover:text-sky-200"
                  >
                    show my time
                  </button>
                </>
              )}
            </>
          ) : (
            "\u00a0"
          )}
        </p>
        <FormatToggle hour12={hour12} />
      </section>

      <SyncPanel sync={sync} deviceNow={deviceNow} hour12={hour12} />

      <div className="grid gap-6 md:grid-cols-2">
        <TimeZonePanel now={now} hour12={hour12} />
        {deviceTz && tz ? (
          <TimeZonePicker deviceTz={deviceTz} selectedTz={tz} onChange={setChosenTz} />
        ) : (
          <section className="panel p-6">
            <h2 className="text-xs font-semibold tracking-[0.2em] text-teal-300/80 uppercase">Choose time zone</h2>
          </section>
        )}
      </div>

      <DstPanel now={now} hour12={hour12} tz={tz} />
    </div>
  );
}

function FormatToggle({ hour12 }: { hour12: boolean }) {
  const option = (value: boolean, label: string) => (
    <button
      type="button"
      onClick={() => setHour12(value)}
      aria-pressed={hour12 === value}
      className={`rounded-lg px-3.5 py-1.5 text-sm font-semibold transition ${
        hour12 === value ? "bg-teal-400 text-slate-950" : "text-slate-300 hover:text-teal-100"
      }`}
    >
      {label}
    </button>
  );
  return (
    <div role="group" aria-label="Time format" className="mt-8 inline-flex gap-1 rounded-xl border border-teal-400/25 bg-slate-950/40 p-1">
      {option(true, "12-hour")}
      {option(false, "24-hour")}
    </div>
  );
}

function TimeDisplay({ date, hour12, tz }: { date: Date; hour12: boolean; tz: string }) {
  const parts = new Intl.DateTimeFormat(undefined, { ...timeOptions(hour12), timeZone: tz }).formatToParts(date);
  return (
    <>
      {parts.map((p, i) => {
        if (p.type === "second") return <span key={i} className="text-teal-300">{p.value}</span>;
        if (p.type === "dayPeriod") return <span key={i} className="ml-1 text-3xl text-slate-400 sm:text-5xl">{p.value}</span>;
        if (p.type === "literal" && p.value.trim() === "") return null;
        return <span key={i}>{p.value}</span>;
      })}
    </>
  );
}

function SyncPanel({ sync, deviceNow, hour12 }: { sync: Sync; deviceNow: number | null; hour12: boolean }) {
  let headline: React.ReactNode;
  let detail: React.ReactNode = null;
  let tone = "text-slate-300";

  if (sync.status === "syncing") {
    headline = "Checking your clock…";
  } else if (sync.status === "error") {
    headline = "Couldn't reach the server";
    detail = "Showing your device's time, which may not be accurate.";
    tone = "text-amber-300";
  } else {
    const { offset, accuracy } = sync;
    const exact = Math.abs(offset) <= Math.max(EXACT_THRESHOLD_MS, accuracy);
    const secs = (Math.abs(offset) / 1000).toFixed(Math.abs(offset) < 10_000 ? 3 : 1);
    const pm = `±${(accuracy / 1000).toFixed(3)} s`;
    if (exact) {
      headline = "Your clock is exact!";
      tone = "text-emerald-300";
      detail = (
        <>
          Difference from the server: {offset >= 0 ? "+" : "−"}
          {secs} s ({pm}).
        </>
      );
    } else {
      // offset > 0: server is ahead of the device, so the device is behind.
      headline = `Your clock is ${secs} seconds ${offset > 0 ? "behind" : "ahead"}.`;
      tone = "text-amber-300";
      detail = <>The time shown above has been corrected. Measurement accuracy: {pm}.</>;
    }
  }

  return (
    <section className="panel flex flex-col gap-4 px-6 py-4 md:flex-row md:items-center md:justify-between" aria-live="polite">
      <div className="min-w-0">
        <h2 className="text-xs font-semibold tracking-[0.2em] text-teal-300/80 uppercase">Clock check</h2>
        <p className={`mt-1 font-display text-xl font-semibold ${tone}`}>{headline}</p>
        {detail && <p className="mt-0.5 text-sm text-body">{detail}</p>}
      </div>
      <dl className="grid shrink-0 grid-cols-2 gap-x-8 gap-y-0.5 border-t border-teal-400/10 pt-3 text-sm md:border-t-0 md:border-l md:pt-0 md:pl-6">
        <dt className="text-slate-400">Device time</dt>
        <dt className="text-slate-400">Server time</dt>
        <dd className="font-mono text-teal-100 tabular-nums">
          {deviceNow === null ? "—" : formatTimeMs(new Date(deviceNow), hour12)}
        </dd>
        <dd className="font-mono text-teal-100 tabular-nums">
          {deviceNow === null || sync.status !== "synced" ? "—" : formatTimeMs(new Date(deviceNow + sync.offset), hour12)}
        </dd>
      </dl>
    </section>
  );
}

function TimeZonePanel({ now, hour12 }: { now: Date | null; hour12: boolean }) {
  const tz = now ? deviceTimeZone() : null;
  const longName = now && tz ? zoneLongName(tz, now.getTime()) : null;

  return (
    <section className="panel p-6">
      <h2 className="text-xs font-semibold tracking-[0.2em] text-teal-300/80 uppercase">Your time zone</h2>
      <p className="mt-3 font-display text-2xl font-semibold text-white">{tz ? tz.replaceAll("_", " ") : " "}</p>
      {longName && <p className="mt-2 text-sm text-body">{longName}</p>}
      <dl className="mt-5 space-y-2 border-t border-teal-400/10 pt-4 text-sm">
        <Row label="UTC offset" value={now && tz ? formatOffset(offsetAt(now.getTime(), tz)) : "—"} />
        <Row
          label="UTC time"
          value={
            now
              ? new Intl.DateTimeFormat(undefined, { ...timeOptions(hour12), timeZone: "UTC" }).format(now)
              : "—"
          }
        />
      </dl>
    </section>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-4">
      <dt className="text-slate-400">{label}</dt>
      <dd className="font-mono text-teal-100 tabular-nums">{value}</dd>
    </div>
  );
}

function formatDate(date: Date, tz: string) {
  return new Intl.DateTimeFormat(undefined, {
    timeZone: tz,
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(date);
}

function formatTimeMs(date: Date, hour12: boolean) {
  return new Intl.DateTimeFormat(undefined, { ...timeOptions(hour12), fractionalSecondDigits: 1 }).format(date);
}

function DstPanel({ now, hour12, tz }: { now: Date | null; hour12: boolean; tz: string | null }) {
  // Recompute when the zone changes, otherwise at most once an hour.
  const hourBucket = now ? Math.floor(now.getTime() / 3_600_000) : null;
  const info = useMemo(
    () => (hourBucket === null || !tz ? null : getDstInfo(hourBucket * 3_600_000 + 1, tz)),
    [hourBucket, tz],
  );

  let status = "\u00a0";
  if (info) {
    if (!info.observesDst) status = "Not observed in this time zone";
    else status = info.inDst ? "Daylight saving time is in effect" : "Standard time is in effect";
  }

  return (
    <section className="panel p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="text-xs font-semibold tracking-[0.2em] text-teal-300/80 uppercase">Daylight saving time</h2>
        {tz && <span className="text-xs text-slate-400">{zoneCity(tz)}</span>}
      </div>
      <p className="mt-3 font-display text-2xl font-semibold text-white">{status}</p>
      {info && !info.observesDst && (
        <p className="mt-2 text-sm text-body">Clocks in this time zone don&apos;t change over the next two years.</p>
      )}
      {info && info.observesDst && now && (
        <ol className="mt-5 grid gap-4 sm:grid-cols-2">
          {info.transitions.map((tr) => (
            <TransitionCard key={tr.at} tr={tr} now={now.getTime()} hour12={hour12} />
          ))}
        </ol>
      )}
    </section>
  );
}

function TransitionCard({ tr, now, hour12 }: { tr: DstTransition; now: number; hour12: boolean }) {
  // Wall-clock readings just before and right after the change.
  const wall = (offset: number) => new Date(tr.at + offset * 60_000);
  const fmtTime = (d: Date) =>
    new Intl.DateTimeFormat(undefined, {
      hour: hour12 ? "numeric" : "2-digit",
      minute: "2-digit",
      hourCycle: hour12 ? "h12" : "h23",
      timeZone: "UTC",
    }).format(d);
  const date = new Intl.DateTimeFormat(undefined, {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(wall(tr.fromOffset));

  const shift = Math.abs(tr.toOffset - tr.fromOffset);
  const shiftText =
    shift % 60 === 0 ? `${shift / 60} hour${shift === 60 ? "" : "s"}` : `${shift} minutes`;
  const days = Math.round((tr.at - now) / 86_400_000);
  const relative = new Intl.RelativeTimeFormat(undefined, { numeric: "auto" }).format(days, "day");

  return (
    <li className="rounded-xl border border-teal-400/15 bg-slate-950/40 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className={`tag ${tr.starts ? "" : "border-sky-400/30 bg-sky-400/10 text-sky-200"}`}>
          {tr.starts ? "DST starts" : "DST ends"}
        </span>
        <span className="text-xs text-slate-400">{relative}</span>
      </div>
      <p className="mt-3 font-display text-lg font-semibold text-white">{date}</p>
      <p className="mt-1 text-sm text-body">
        Clocks {tr.starts ? "spring forward" : "fall back"} {shiftText}:{" "}
        <span className="font-mono tabular-nums text-teal-100">
          {fmtTime(wall(tr.fromOffset))} → {fmtTime(wall(tr.toOffset))}
        </span>
      </p>
      <p className="mt-1 text-xs text-slate-400">
        {formatOffset(tr.fromOffset)} → {formatOffset(tr.toOffset)}
      </p>
    </li>
  );
}
