"use client";

import { useId, useState } from "react";

type Unit = { id: string; label: string; name: string; bytes: number };
type UnitGroup = { label: string; units: Unit[] };

const K = 1000;
const Ki = 1024;

/** Data sizes, in bytes. */
const SIZE_GROUPS: UnitGroup[] = [
  {
    label: "Decimal (SI)",
    units: [
      { id: "B", label: "B", name: "bytes", bytes: 1 },
      { id: "KB", label: "KB", name: "kilobytes", bytes: K },
      { id: "MB", label: "MB", name: "megabytes", bytes: K ** 2 },
      { id: "GB", label: "GB", name: "gigabytes", bytes: K ** 3 },
      { id: "TB", label: "TB", name: "terabytes", bytes: K ** 4 },
      { id: "PB", label: "PB", name: "petabytes", bytes: K ** 5 },
    ],
  },
  {
    label: "Binary (IEC)",
    units: [
      { id: "KiB", label: "KiB", name: "kibibytes", bytes: Ki },
      { id: "MiB", label: "MiB", name: "mebibytes", bytes: Ki ** 2 },
      { id: "GiB", label: "GiB", name: "gibibytes", bytes: Ki ** 3 },
      { id: "TiB", label: "TiB", name: "tebibytes", bytes: Ki ** 4 },
      { id: "PiB", label: "PiB", name: "pebibytes", bytes: Ki ** 5 },
    ],
  },
];

/** Transfer speeds, in bytes per second. */
const SPEED_GROUPS: UnitGroup[] = [
  {
    label: "Bytes per second",
    units: [
      { id: "B/s", label: "B/s", name: "bytes per second", bytes: 1 },
      { id: "KB/s", label: "KB/s", name: "kilobytes per second", bytes: K },
      { id: "MB/s", label: "MB/s", name: "megabytes per second", bytes: K ** 2 },
      { id: "GB/s", label: "GB/s", name: "gigabytes per second", bytes: K ** 3 },
      { id: "KiB/s", label: "KiB/s", name: "kibibytes per second", bytes: Ki },
      { id: "MiB/s", label: "MiB/s", name: "mebibytes per second", bytes: Ki ** 2 },
      { id: "GiB/s", label: "GiB/s", name: "gibibytes per second", bytes: Ki ** 3 },
    ],
  },
  {
    label: "Bits per second",
    units: [
      { id: "Kbps", label: "Kbps", name: "kilobits per second", bytes: K / 8 },
      { id: "Mbps", label: "Mbps", name: "megabits per second", bytes: K ** 2 / 8 },
      { id: "Gbps", label: "Gbps", name: "gigabits per second", bytes: K ** 3 / 8 },
      { id: "Kibps", label: "Kibps", name: "kibibits per second", bytes: Ki / 8 },
      { id: "Mibps", label: "Mibps", name: "mebibits per second", bytes: Ki ** 2 / 8 },
      { id: "Gibps", label: "Gibps", name: "gibibits per second", bytes: Ki ** 3 / 8 },
    ],
  },
];

const findUnit = (groups: UnitGroup[], id: string) =>
  groups.flatMap((g) => g.units).find((u) => u.id === id)!;

/** Parse a user-entered number; null if blank, invalid or negative. */
function parseAmount(text: string): number | null {
  const cleaned = text.replace(/[,\s_]/g, "");
  if (cleaned === "" || !/^\d*\.?\d*(e[+-]?\d+)?$/i.test(cleaned)) return null;
  const n = Number(cleaned);
  return Number.isFinite(n) && n >= 0 ? n : null;
}

const DURATION_PARTS: [string, number][] = [
  ["year", 365.25 * 86400],
  ["day", 86400],
  ["hour", 3600],
  ["minute", 60],
];

/** Break a duration into its largest parts, e.g. "2 days, 3 hours, 4 minutes". */
function describeDuration(seconds: number): string {
  if (seconds < 1) return `${formatNumber(seconds * 1000)} milliseconds`;
  const parts: string[] = [];
  let rest = seconds;
  for (const [name, size] of DURATION_PARTS) {
    const count = Math.floor(rest / size);
    if (count > 0 || parts.length > 0) {
      if (count > 0) parts.push(`${count.toLocaleString()} ${name}${count === 1 ? "" : "s"}`);
      rest -= count * size;
    }
    // Long durations only need the leading few parts to be useful.
    if (parts.length === 3) return parts.join(", ");
  }
  const secs = parts.length > 0 ? Math.round(rest) : Number(rest.toFixed(2));
  if (secs > 0 || parts.length === 0) parts.push(`${secs.toLocaleString()} second${secs === 1 ? "" : "s"}`);
  return parts.join(", ");
}

/** Clock-style duration, e.g. "1d 02:03:04". */
function clockDuration(seconds: number): string {
  if (seconds < 1) return `${formatNumber(seconds * 1000)} ms`;
  const total = Math.round(seconds);
  const days = Math.floor(total / 86400);
  const hms = [Math.floor((total % 86400) / 3600), Math.floor((total % 3600) / 60), total % 60]
    .map((n) => String(n).padStart(2, "0"))
    .join(":");
  return days > 0 ? `${days.toLocaleString()}d ${hms}` : hms;
}

/** Readable number: whole part kept, up to `fractionDigits` decimals; huge/tiny values in scientific notation. */
function formatNumber(n: number, fractionDigits = 3): string {
  if (n !== 0 && (Math.abs(n) >= 1e21 || Math.abs(n) < 1e-3)) return n.toExponential(3);
  return n.toLocaleString(undefined, { maximumFractionDigits: fractionDigits });
}

export default function Calculator() {
  const [sizeText, setSizeText] = useState("1");
  const [sizeUnit, setSizeUnit] = useState("GB");
  const [speedText, setSpeedText] = useState("100");
  const [speedUnit, setSpeedUnit] = useState("Mbps");

  const size = parseAmount(sizeText);
  const speed = parseAmount(speedText);
  const sizeU = findUnit(SIZE_GROUPS, sizeUnit);
  const speedU = findUnit(SPEED_GROUPS, speedUnit);

  const bytes = size === null ? null : size * sizeU.bytes;
  const bytesPerSec = speed === null ? null : speed * speedU.bytes;
  const seconds = bytes !== null && bytesPerSec ? bytes / bytesPerSec : null;

  let error: string | null = null;
  if (size === null) error = "Enter a valid data size.";
  else if (speed === null) error = "Enter a valid transfer speed.";
  else if (speed === 0) error = "The transfer speed must be greater than zero.";

  return (
    <div className="space-y-6">
      <div className="grid gap-6 md:grid-cols-2">
        <AmountInput
          title="Data size"
          value={sizeText}
          onValueChange={setSizeText}
          unit={sizeUnit}
          onUnitChange={setSizeUnit}
          groups={SIZE_GROUPS}
          invalid={size === null}
          hint={bytes !== null ? `${formatNumber(bytes, 0)} bytes` : null}
        />
        <AmountInput
          title="Transfer speed"
          value={speedText}
          onValueChange={setSpeedText}
          unit={speedUnit}
          onUnitChange={setSpeedUnit}
          groups={SPEED_GROUPS}
          invalid={speed === null}
          hint={bytesPerSec !== null ? `${formatNumber(bytesPerSec)} bytes per second` : null}
        />
      </div>

      <section className="panel px-6 py-12 text-center sm:py-16" aria-label="Transfer time" aria-live="polite">
        <h2 className="text-xs font-semibold tracking-[0.2em] text-teal-300/80 uppercase">Transfer time</h2>
        {seconds !== null && !error ? (
          <>
            <p className="mt-4 font-mono text-5xl font-bold tracking-tight break-words text-white tabular-nums sm:text-7xl">
              {clockDuration(seconds)}
            </p>
            <p className="mt-5 text-lg text-body sm:text-2xl">{describeDuration(seconds)}</p>
            <p className="mt-2 text-sm text-slate-400">
              {formatNumber(size!)} <span className="text-teal-200">{sizeU.label}</span> at {formatNumber(speed!)}{" "}
              <span className="text-teal-200">{speedU.label}</span> · {formatNumber(seconds)} seconds total
            </p>
          </>
        ) : (
          <>
            <p className="mt-4 font-mono text-5xl font-bold tracking-tight text-slate-600 tabular-nums sm:text-7xl">--:--:--</p>
            <p className="mt-5 text-sm text-slate-400">{error}</p>
          </>
        )}
      </section>

      <section className="panel p-6 text-sm text-body">
        <h2 className="text-xs font-semibold tracking-[0.2em] text-teal-300/80 uppercase">About the units</h2>
        <ul className="mt-4 space-y-2">
          <li>
            <span className="text-teal-200">Decimal units</span> (KB, MB, GB…) go up by 1,000, while{" "}
            <span className="text-teal-200">binary units</span> (KiB, MiB, GiB…) go up by 1,024. A 1 TB drive holds
            about 0.91 TiB.
          </li>
          <li>
            Network speeds are usually quoted in <span className="text-teal-200">bits</span> per second (Mbps), and
            there are 8 bits in a byte, so 100 Mbps moves 12.5 MB each second.
          </li>
          <li>Real transfers are often a little slower than this because of protocol overhead and other traffic.</li>
        </ul>
      </section>
    </div>
  );
}

function AmountInput({
  title,
  value,
  onValueChange,
  unit,
  onUnitChange,
  groups,
  invalid,
  hint,
}: {
  title: string;
  value: string;
  onValueChange: (v: string) => void;
  unit: string;
  onUnitChange: (u: string) => void;
  groups: UnitGroup[];
  invalid: boolean;
  hint: string | null;
}) {
  const inputId = useId();
  const unitId = useId();
  return (
    <section className="panel p-6">
      <h2 className="text-xs font-semibold tracking-[0.2em] text-teal-300/80 uppercase">
        <label htmlFor={inputId}>{title}</label>
      </h2>
      <div className="mt-3 flex gap-3">
        <input
          id={inputId}
          type="text"
          inputMode="decimal"
          value={value}
          onChange={(e) => onValueChange(e.target.value)}
          aria-invalid={invalid}
          autoComplete="off"
          className={`min-w-0 flex-1 rounded-lg border bg-slate-950/50 px-3 py-2 font-mono text-lg text-white tabular-nums placeholder:text-slate-500 focus:outline-none ${
            invalid ? "border-rose-400/50 focus:border-rose-300/70" : "border-teal-400/25 focus:border-teal-300/60"
          }`}
        />
        <label htmlFor={unitId} className="sr-only">
          {title} unit
        </label>
        <select
          id={unitId}
          value={unit}
          onChange={(e) => onUnitChange(e.target.value)}
          className="rounded-lg border border-teal-400/25 bg-slate-950/50 px-3 py-2 text-white focus:border-teal-300/60 focus:outline-none"
        >
          {groups.map((g) => (
            <optgroup key={g.label} label={g.label}>
              {g.units.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.label} ({u.name})
                </option>
              ))}
            </optgroup>
          ))}
        </select>
      </div>
      <p className="mt-2 text-xs text-slate-400 tabular-nums">{hint ?? " "}</p>
    </section>
  );
}
