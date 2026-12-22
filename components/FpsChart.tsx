export interface FpsChartData {
  caption: string;
  unit: string;
  offLabel: string;
  onLabel: string;
  rows: Array<{ label: string; off: number; on: number }>;
  source?: { label: string; href: string };
  /** Also show the extra milliseconds each frame takes, derived from the two FPS values. */
  showFrameTime?: boolean;
}

/** Milliseconds added per frame when the frame rate falls from `off` to `on`. */
export function addedFrameTime(off: number, on: number): string {
  return (1000 / on - 1000 / off).toFixed(1);
}

export default function FpsChart({ chart }: { chart: FpsChartData }) {
  const max = Math.max(...chart.rows.map((row) => Math.max(row.off, row.on)));
  return (
    <figure className="rounded-lg border border-border p-4 sm:p-5">
      <figcaption className="mb-4 text-sm font-semibold text-foreground">{chart.caption}</figcaption>
      <div className="mb-4 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground" aria-hidden="true">
        <span className="inline-flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-sm bg-muted-foreground/50" />{chart.offLabel}</span>
        <span className="inline-flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-sm bg-blue-400" />{chart.onLabel}</span>
      </div>
      <dl className="space-y-4">
        {chart.rows.map((row) => {
          const drop = Math.round((1 - row.on / row.off) * 100);
          return (
            <div key={row.label}>
              <dt className="mb-1.5 flex flex-wrap items-baseline justify-between gap-x-2 text-sm">
                <span className="font-medium text-foreground">{row.label}</span>
                <span className="text-muted-foreground">
                  −{drop}%{chart.showFrameTime ? ` · +${addedFrameTime(row.off, row.on)} ms per frame` : ""}
                </span>
              </dt>
              <dd className="space-y-1">
                <span className="sr-only">{chart.offLabel}: {row.off} {chart.unit}. {chart.onLabel}: {row.on} {chart.unit}.</span>
                <span aria-hidden="true" className="flex items-center gap-2">
                  <span className="h-3 rounded-sm bg-muted-foreground/50" style={{ width: `${(row.off / max) * 80}%` }} />
                  <span className="text-xs tabular-nums text-muted-foreground">{row.off}</span>
                </span>
                <span aria-hidden="true" className="flex items-center gap-2">
                  <span className="h-3 rounded-sm bg-blue-400" style={{ width: `${(row.on / max) * 80}%` }} />
                  <span className="text-xs tabular-nums text-foreground">{row.on}</span>
                </span>
              </dd>
            </div>
          );
        })}
      </dl>
      {chart.source ? (
        <p className="mt-4 text-xs text-muted-foreground">
          Source: <a href={chart.source.href} className="text-blue-400 hover:underline">{chart.source.label}</a>. Published third-party test, not our own measurement.
        </p>
      ) : null}
    </figure>
  );
}
