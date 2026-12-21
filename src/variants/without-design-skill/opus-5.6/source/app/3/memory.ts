/**
 * Ebbinghaus's own fit to his 1885 forgetting data: b = 100k / ((log t)^c + k),
 * with t in minutes, k = 1.84 and c = 1.25. Returns the share kept, 0 to 1.
 */
export function kept(minutes: number) {
  if (minutes <= 1) return 1;
  return 1.84 / (Math.log10(minutes) ** 1.25 + 1.84);
}

const LONGEST = 31 * 24 * 60;
const OFFSET = 10;
const LOW = Math.log10(OFFSET);
const HIGH = Math.log10(LONGEST + OFFSET);

/** Time to position along the axis, 0 to 1, on a log scale that starts at zero. */
export const toAxis = (minutes: number) =>
  (Math.log10(minutes + OFFSET) - LOW) / (HIGH - LOW);

export const fromAxis = (u: number) => 10 ** (LOW + u * (HIGH - LOW)) - OFFSET;

export const TICKS = [
  { label: "Now", minutes: 0 },
  { label: "20 min", minutes: 20, minor: true },
  { label: "1 hour", minutes: 60 },
  { label: "9 hours", minutes: 540, minor: true },
  { label: "1 day", minutes: 1440 },
  { label: "2 days", minutes: 2880, minor: true },
  { label: "6 days", minutes: 8640, minor: true },
  { label: "31 days", minutes: LONGEST },
];

export function describe(minutes: number) {
  const plural = (n: number, unit: string) => `${n} ${unit}${n === 1 ? "" : "s"}`;
  if (minutes < 1) return "right now";
  if (minutes < 60) return `after ${plural(Math.round(minutes), "minute")}`;
  if (minutes < 60 * 23.5) return `after ${plural(Math.round(minutes / 60), "hour")}`;
  return `after ${plural(Math.round(minutes / 1440), "day")}`;
}

/** Axis inset on each side, as a share of the chart's width. */
export const INSET = 0.05;

/** Area under the curve in a 1000 by 1000 box. */
export const CURVE = (() => {
  const x = (u: number) => (INSET + u * (1 - 2 * INSET)) * 1000;
  const points: string[] = [];
  for (let i = 0; i <= 160; i++) {
    const u = i / 160;
    points.push(`${x(u).toFixed(1)} ${(1000 - kept(fromAxis(u)) * 1000).toFixed(1)}`);
  }
  const last = (1000 - kept(LONGEST) * 1000).toFixed(1);
  return `M0 1000V0L${points.join("L")}L1000 ${last}V1000Z`;
})();
