import { appendFile, mkdir, readFile, stat, writeFile } from "fs/promises";
import path from "path";

export type EventKind = "page" | "click" | "impression";

export type AnalyticsEvent = {
  kind: EventKind;
  path: string;
  label: string;
  href: string;
  device?: string;
  at: string;
};

const file = path.join(process.cwd(), "content", "analytics.jsonl");

function valid(value: unknown): value is AnalyticsEvent {
  if (!value || typeof value !== "object") return false;
  const event = value as AnalyticsEvent;
  return (
    (event.kind === "page" || event.kind === "click" || event.kind === "impression") &&
    typeof event.path === "string" &&
    event.path.startsWith("/")
  );
}

export async function recordEvent(event: Omit<AnalyticsEvent, "at">) {
  try {
    await mkdir(path.dirname(file), { recursive: true });
    await appendFile(file, `${JSON.stringify({ ...event, at: new Date().toISOString() })}\n`, "utf8");
    const info = await stat(file);
    if (info.size < 4_000_000) return true;
    const raw = await readFile(file, "utf8");
    const lines = raw.trim().split("\n").slice(-20000);
    await writeFile(file, `${lines.join("\n")}\n`);
    return true;
  } catch {
    // Production hosts keep the app directory read-only. A missed local log must not fail the request.
    return false;
  }
}

export async function readEvents() {
  try {
    const raw = await readFile(file, "utf8");
    return raw
      .split("\n")
      .filter(Boolean)
      .map((line) => {
        try {
          return JSON.parse(line) as unknown;
        } catch {
          return null;
        }
      })
      .filter(valid);
  } catch {
    return [];
  }
}

const DAY = 24 * 60 * 60 * 1000;
const WINDOW = 28;

function dayKey(date: Date) {
  return date.toISOString().slice(0, 10);
}

function dayLabel(key: string) {
  const [year, month, day] = key.split("-").map(Number);
  return new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short" }).format(new Date(Date.UTC(year, month - 1, day)));
}

type Totals = { views: number; impressions: number; clicks: number };

function emptyTotals(): Totals {
  return { views: 0, impressions: 0, clicks: 0 };
}

export async function analyticsReport() {
  const events = await readEvents();
  const end = new Date();
  end.setUTCHours(0, 0, 0, 0);
  const start = new Date(end.getTime() - (WINDOW - 1) * DAY);
  const previousStart = new Date(start.getTime() - WINDOW * DAY);

  const series = Array.from({ length: WINDOW }, (_, index) => {
    const date = dayKey(new Date(start.getTime() + index * DAY));
    return { date, label: dayLabel(date), views: 0, impressions: 0, clicks: 0 };
  });
  const byDate = new Map(series.map((point) => [point.date, point]));
  const pages = new Map<string, { path: string; views: number; impressions: number; clicks: number }>();
  const clicks = new Map<string, { label: string; href: string; path: string; count: number }>();
  const devices = new Map<string, number>();
  const totals = emptyTotals();
  const previous = emptyTotals();

  for (const event of events) {
    const when = new Date(event.at);
    if (Number.isNaN(when.getTime()) || when < previousStart) continue;
    const bucket = when < start ? previous : totals;
    if (event.kind === "page") bucket.views += 1;
    else if (event.kind === "impression") bucket.impressions += 1;
    else bucket.clicks += 1;
    if (when < start) continue;

    const point = byDate.get(dayKey(when));
    if (point) {
      if (event.kind === "page") point.views += 1;
      else if (event.kind === "impression") point.impressions += 1;
      else point.clicks += 1;
    }

    const row = pages.get(event.path) ?? { path: event.path, views: 0, impressions: 0, clicks: 0 };
    if (event.kind === "page") row.views += 1;
    else if (event.kind === "impression") row.impressions += 1;
    else {
      row.clicks += 1;
      const key = `${event.path}|${event.label}|${event.href}`;
      const click = clicks.get(key) ?? { label: event.label || "Click", href: event.href, path: event.path, count: 0 };
      click.count += 1;
      clicks.set(key, click);
    }
    pages.set(event.path, row);
    if (event.kind === "page" && event.device) devices.set(event.device, (devices.get(event.device) ?? 0) + 1);
  }

  return {
    start: dayLabel(dayKey(start)),
    end: dayLabel(dayKey(end)),
    totals,
    previous,
    series,
    pages: [...pages.values()].sort((a, b) => b.views - a.views || b.clicks - a.clicks).slice(0, 12),
    clicks: [...clicks.values()].sort((a, b) => b.count - a.count).slice(0, 12),
    devices: [...devices.entries()]
      .map(([label, value]) => ({ label, value }))
      .sort((a, b) => b.value - a.value),
  };
}
