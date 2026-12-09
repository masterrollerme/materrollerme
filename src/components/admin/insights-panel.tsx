"use client";

import { useId, useState, type PointerEvent } from "react";

type Series = { label: string; color: string; values: number[] };

const WIDTH = 720;
const HEIGHT = 248;
const PAD = { top: 18, right: 16, bottom: 28, left: 44 };

function compact(value: number) {
  return new Intl.NumberFormat("en-GB", { notation: "compact", maximumFractionDigits: 1 }).format(value);
}

function niceMax(value: number) {
  if (value <= 0) return 1;
  const power = 10 ** Math.floor(Math.log10(value));
  const step = value / power;
  const nice = step <= 1 ? 1 : step <= 2 ? 2 : step <= 5 ? 5 : 10;
  return nice * power;
}

function pointX(index: number, count: number) {
  const inner = WIDTH - PAD.left - PAD.right;
  if (count <= 1) return PAD.left + inner / 2;
  return PAD.left + (index / (count - 1)) * inner;
}

function pointY(value: number, max: number) {
  const inner = HEIGHT - PAD.top - PAD.bottom;
  return PAD.top + inner - (value / max) * inner;
}

function linePath(values: number[], max: number) {
  return values
    .map((value, index) => `${index === 0 ? "M" : "L"} ${pointX(index, values.length).toFixed(1)} ${pointY(value, max).toFixed(1)}`)
    .join(" ");
}

function areaPath(values: number[], max: number) {
  const baseline = pointY(0, max).toFixed(1);
  const lastX = pointX(values.length - 1, values.length).toFixed(1);
  const firstX = pointX(0, values.length).toFixed(1);
  return `${linePath(values, max)} L ${lastX} ${baseline} L ${firstX} ${baseline} Z`;
}

function TrendChart({ dates, series }: { dates: string[]; series: Series[] }) {
  const gradientId = useId().replace(/:/g, "");
  const [hover, setHover] = useState<number | null>(null);
  const count = dates.length;
  const max = niceMax(Math.max(...series.flatMap((item) => item.values), 0));
  const ticks = [max, max / 2, 0];
  const labelEvery = Math.max(1, Math.ceil(count / 6));

  function move(event: PointerEvent<SVGSVGElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const left = (PAD.left / WIDTH) * rect.width;
    const right = rect.width - (PAD.right / WIDTH) * rect.width;
    const ratio = (x - left) / Math.max(right - left, 1);
    const index = Math.round(ratio * (count - 1));
    setHover(Math.min(count - 1, Math.max(0, index)));
  }

  const hoverX = hover === null ? 0 : (pointX(hover, count) / WIDTH) * 100;

  return (
    <div className="relative">
      <svg
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        className="h-56 w-full touch-none sm:h-64"
        role="img"
        aria-label={series.map((item) => item.label).join(", ")}
        onPointerMove={move}
        onPointerLeave={() => setHover(null)}
      >
        <defs>
          {series.map((item, index) => (
            <linearGradient key={item.label} id={`${gradientId}-${index}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={item.color} stopOpacity={index === 0 ? 0.28 : 0.12} />
              <stop offset="100%" stopColor={item.color} stopOpacity="0" />
            </linearGradient>
          ))}
        </defs>
        {ticks.map((tick) => {
          const y = pointY(tick, max);
          return (
            <g key={tick}>
              <line x1={PAD.left} x2={WIDTH - PAD.right} y1={y} y2={y} stroke="#e2dbd0" />
              <text x={PAD.left - 8} y={y + 4} textAnchor="end" fill="#6b6259" fontSize="11">
                {compact(tick)}
              </text>
            </g>
          );
        })}
        {dates.map((date, index) =>
          index % labelEvery === 0 || index === count - 1 ? (
            <text key={`${date}-${index}`} x={pointX(index, count)} y={HEIGHT - 8} textAnchor="middle" fill="#6b6259" fontSize="11">
              {date}
            </text>
          ) : null,
        )}
        {series.map((item, index) => (
          <path key={`${item.label}-area`} d={areaPath(item.values, max)} fill={`url(#${gradientId}-${index})`} />
        ))}
        {series.map((item) => (
          <path key={`${item.label}-line`} d={linePath(item.values, max)} fill="none" stroke={item.color} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
        ))}
        {hover !== null && (
          <g>
            <line x1={pointX(hover, count)} x2={pointX(hover, count)} y1={PAD.top} y2={HEIGHT - PAD.bottom} stroke="#cfc6bb" strokeDasharray="3 3" />
            {series.map((item) => (
              <circle key={item.label} cx={pointX(hover, count)} cy={pointY(item.values[hover] ?? 0, max)} r="4" fill="#fff" stroke={item.color} strokeWidth="2" />
            ))}
          </g>
        )}
      </svg>
      {hover !== null && (
        <div
          className="pointer-events-none absolute top-2 z-10 min-w-36 -translate-x-1/2 rounded-lg border border-line bg-white px-3 py-2 shadow-lg"
          style={{ left: `${Math.min(88, Math.max(12, hoverX))}%` }}
        >
          <p className="text-xs font-medium text-ink">{dates[hover]}</p>
          <ul className="mt-1 space-y-1">
            {series.map((item) => (
              <li key={item.label} className="flex items-center justify-between gap-4 text-xs text-muted">
                <span className="inline-flex items-center gap-1.5">
                  <i className="h-2 w-2 rounded-full" style={{ backgroundColor: item.color }} />
                  {item.label}
                </span>
                <span className="font-medium text-ink">{compact(item.values[hover] ?? 0)}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

function RankBars({ rows, color }: { rows: { label: string; value: number; detail?: string }[]; color: string }) {
  const max = Math.max(...rows.map((row) => row.value), 1);
  if (rows.length === 0) return <p className="py-8 text-center text-sm text-muted">Nothing to chart for this period.</p>;
  const count = new Intl.NumberFormat("en-GB");
  return (
    <ol className="space-y-4">
      {rows.map((row, index) => (
        <li key={`${index}-${row.label}`}>
          <div className="mb-1.5 flex items-baseline justify-between gap-3">
            <p className="flex min-w-0 items-baseline gap-2">
              <span className="w-4 shrink-0 text-xs font-semibold text-muted">{index + 1}</span>
              <span className="truncate text-sm font-medium">{row.label}</span>
            </p>
            <p className="shrink-0 text-sm">
              <span className="font-semibold">{count.format(row.value)}</span>
              {row.detail ? <span className="ms-2 text-xs text-muted">{row.detail}</span> : null}
            </p>
          </div>
          <div className="ms-6 h-2 overflow-hidden rounded-full bg-field">
            <div className="h-full rounded-full" style={{ width: `${Math.max(4, (row.value / max) * 100)}%`, backgroundColor: color }} />
          </div>
        </li>
      ))}
    </ol>
  );
}

function ShareBar({ rows }: { rows: { label: string; value: number }[] }) {
  const total = rows.reduce((sum, row) => sum + row.value, 0);
  const colors = ["#2e2925", "#8c7356", "#bfa88d"];
  if (total <= 0) return <p className="py-8 text-center text-sm text-muted">Nothing to chart for this period.</p>;
  const count = new Intl.NumberFormat("en-GB");
  return (
    <div>
      <div className="flex h-3 overflow-hidden rounded-full bg-field">
        {rows.map((row, index) => (
          <div key={row.label} title={`${row.label}: ${count.format(row.value)}`} style={{ width: `${(row.value / total) * 100}%`, backgroundColor: colors[index % colors.length] }} />
        ))}
      </div>
      <ul className="mt-4 space-y-2">
        {rows.map((row, index) => (
          <li key={row.label} className="flex items-center justify-between gap-3 text-sm">
            <span className="inline-flex min-w-0 items-center gap-2">
              <i className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ backgroundColor: colors[index % colors.length] }} />
              <span className="truncate">{row.label}</span>
            </span>
            <span className="shrink-0 text-muted">
              {count.format(row.value)}
              <span className="ms-2">{Math.round((row.value / total) * 100)}%</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export type InsightsData = {
  start: string;
  end: string;
  totals: { views: number; impressions: number; clicks: number };
  previous: { views: number; impressions: number; clicks: number };
  series: { label: string; views: number; impressions: number; clicks: number }[];
  pages: { path: string; views: number; impressions: number; clicks: number }[];
  clicks: { label: string; href: string; path: string; count: number }[];
  devices: { label: string; value: number }[];
};

function change(current: number, earlier: number) {
  if (earlier === 0 && current === 0) return { text: "No visits in either period", tone: "" };
  if (earlier === 0) return { text: "New in the last 28 days", tone: "insight-up" };
  const percent = Math.round(((current - earlier) / earlier) * 100);
  if (percent === 0) return { text: "Same as the previous 28 days", tone: "" };
  return { text: `${percent > 0 ? "+" : ""}${percent}% vs the previous 28 days`, tone: percent > 0 ? "insight-up" : "insight-down" };
}

const number = new Intl.NumberFormat("en-GB");

export function InsightsPanel({ report }: { report: InsightsData }) {
  const hasTraffic = report.series.some((point) => point.views + point.impressions + point.clicks > 0);
  const series = [
    { label: "Views", color: "#2e2925", values: report.series.map((point) => point.views) },
    { label: "Impressions", color: "#8c7356", values: report.series.map((point) => point.impressions) },
    { label: "Clicks", color: "#bfa88d", values: report.series.map((point) => point.clicks) },
  ];
  const cards = [
    { label: "Page views", value: report.totals.views, hint: "Times a page was opened", earlier: report.previous.views },
    { label: "Impressions", value: report.totals.impressions, hint: "Times a page or section was shown", earlier: report.previous.impressions },
    { label: "Clicks", value: report.totals.clicks, hint: "Links and buttons pressed", earlier: report.previous.clicks },
    { label: "Pages", value: report.pages.length, hint: "Pages with a visit in this period", earlier: 0 },
  ];

  return (
    <div className="grid gap-8">
      <section>
        <div className="insight-head">
          <h2>Traffic</h2>
          <span className="insight-badge">
            <i />
            Recording
          </span>
          <span className="insight-note">
            {report.start} – {report.end}, compared with the 28 days before
          </span>
        </div>
        <div className="insight-metrics">
          {cards.map((card) => {
            const delta = card.label === "Pages" ? { text: card.hint, tone: "" } : change(card.value, card.earlier);
            return (
              <article key={card.label} className="insight-metric">
                <p>{card.label}</p>
                <strong>{number.format(card.value)}</strong>
                <small className={delta.tone}>{delta.text}</small>
              </article>
            );
          })}
        </div>
      </section>

      <section className="insight-card">
        <header>
          <div>
            <h3>Daily traffic</h3>
            <p>Page views, impressions, and clicks each day</p>
          </div>
          <ul className="insight-legend">
            {series.map((item) => (
              <li key={item.label}>
                <span>
                  <i style={{ background: item.color }} />
                  {item.label}
                </span>
              </li>
            ))}
          </ul>
        </header>
        {hasTraffic ? <TrendChart dates={report.series.map((point) => point.label)} series={series} /> : <div className="insight-empty">The chart fills in as people open the public site.</div>}
      </section>

      <section className="insight-grid">
        <article className="insight-card">
          <header>
            <div>
              <h3>Top pages</h3>
              <p>Pages with the most views</p>
            </div>
          </header>
          <RankBars
            color="#8c7356"
            rows={report.pages.map((page) => ({
              label: page.path,
              value: page.views,
              detail: `${number.format(page.impressions)} impressions`,
            }))}
          />
        </article>
        <article className="insight-card">
          <header>
            <div>
              <h3>Clicks</h3>
              <p>What visitors pressed</p>
            </div>
          </header>
          <RankBars
            color="#2e2925"
            rows={report.clicks.map((click) => ({
              label: click.label,
              value: click.count,
              detail: click.path,
            }))}
          />
        </article>
        <article className="insight-card">
          <header>
            <div>
              <h3>Devices</h3>
              <p>Share of page views</p>
            </div>
          </header>
          <ShareBar rows={report.devices} />
        </article>
      </section>
    </div>
  );
}
