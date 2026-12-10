// Time zone helpers that work for any IANA time zone, using only Intl.

const partsFormatters = new Map<string, Intl.DateTimeFormat>();

function partsFormatter(tz: string) {
  let f = partsFormatters.get(tz);
  if (!f) {
    f = new Intl.DateTimeFormat("en-US", {
      timeZone: tz,
      hourCycle: "h23",
      year: "numeric",
      month: "numeric",
      day: "numeric",
      hour: "numeric",
      minute: "numeric",
      second: "numeric",
    });
    partsFormatters.set(tz, f);
  }
  return f;
}

/** UTC offset of `tz` at instant `t`, in minutes east of UTC. */
export function offsetAt(t: number, tz: string): number {
  const p: Record<string, number> = {};
  for (const { type, value } of partsFormatter(tz).formatToParts(t)) p[type] = Number(value);
  const wallAsUtc = Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second);
  return Math.round((wallAsUtc - Math.floor(t / 1000) * 1000) / 60_000);
}

/** e.g. 330 -> "UTC+5:30", -300 -> "UTC−5", 0 -> "UTC+0" */
export function formatOffset(mins: number) {
  const sign = mins >= 0 ? "+" : "−";
  const abs = Math.abs(mins);
  const h = Math.floor(abs / 60);
  const m = abs % 60;
  return `UTC${sign}${h}${m ? `:${String(m).padStart(2, "0")}` : ""}`;
}

/** "America/Argentina/Buenos_Aires" -> "Buenos Aires" */
export function zoneCity(tz: string) {
  return tz.split("/").pop()!.replaceAll("_", " ");
}

/** "America/New_York" -> "America / New York" */
export function zoneLabel(tz: string) {
  return tz.replaceAll("_", " ").replaceAll("/", " / ");
}

/** Localized long name, e.g. "Eastern Standard Time". */
export function zoneLongName(tz: string, t: number) {
  return new Intl.DateTimeFormat(undefined, { timeZone: tz, timeZoneName: "long" })
    .formatToParts(t)
    .find((p) => p.type === "timeZoneName")?.value;
}

export function deviceTimeZone() {
  return Intl.DateTimeFormat().resolvedOptions().timeZone;
}

export type ZoneOption = {
  tz: string;
  offset: number;
  longName: string;
  /** Lowercased text used for searching. */
  search: string;
};

/** Every time zone the browser knows about, sorted by current UTC offset. */
export function listZones(t: number): ZoneOption[] {
  let zones: string[];
  try {
    zones = Intl.supportedValuesOf("timeZone");
  } catch {
    zones = [deviceTimeZone()];
  }
  if (!zones.includes("UTC")) zones = [...zones, "UTC"];

  return zones
    .map((tz) => {
      const offset = offsetAt(t, tz);
      const longName = zoneLongName(tz, t) ?? "";
      return {
        tz,
        offset,
        longName,
        search: `${tz.replaceAll("_", " ")} ${longName} ${formatOffset(offset)}`.toLowerCase(),
      };
    })
    .sort((a, b) => a.offset - b.offset || a.tz.localeCompare(b.tz));
}
