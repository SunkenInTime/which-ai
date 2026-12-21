/**
 * The map. Lines are topics, stations are notes, and a note that belongs to
 * two topics is an interchange. Coordinates are in the SVG's own units and
 * every segment runs at a multiple of 45 degrees.
 */
export type Point = readonly [x: number, y: number];

export type LineId = "kitchen" | "work" | "reading" | "home" | "travel";

export const lines: Record<
  LineId,
  { name: string; color: string; path: Point[] }
> = {
  kitchen: {
    name: "Kitchen",
    color: "#ffb600",
    path: [
      [40, 230],
      [330, 230],
      [430, 330],
      [830, 330],
      [930, 230],
      [2200, 230],
    ],
  },
  work: {
    name: "Work",
    color: "#dc2430",
    path: [
      [430, -600],
      [430, 580],
      [530, 680],
      [2200, 680],
    ],
  },
  reading: {
    name: "Reading",
    color: "#0072ce",
    path: [
      [60, 610],
      [210, 610],
      [310, 510],
      [690, 510],
      [800, 400],
      [800, -600],
    ],
  },
  home: {
    name: "Home",
    color: "#00955e",
    path: [
      [210, 850],
      [210, 400],
      [150, 340],
      [150, -600],
    ],
  },
  travel: {
    name: "Travel",
    color: "#f07fae",
    path: [
      [700, -600],
      [700, 60],
      [620, 140],
      [620, 760],
      [700, 840],
      [2200, 840],
    ],
  },
};

type LabelSide = "right" | "left" | "above" | "below";

export type Station = {
  id: string;
  title: string[];
  at: Point;
  on: LineId[];
  label: LabelSide;
  nudge?: Point;
  /** Interchanges only: why this note sits on both lines. */
  why?: string;
};

export const stations: Station[] = [
  { id: "soup", title: ["Gran’s barley", "soup"], at: [40, 230], on: ["kitchen"], label: "above" },
  { id: "herbs", title: ["Herbs on the", "windowsill"], at: [150, 230], on: ["home", "kitchen"], label: "right", nudge: [0, 34], why: "It’s about the house, and it’s about dinner." },
  { id: "sourdough", title: ["Sourdough,", "attempt four"], at: [290, 230], on: ["kitchen"], label: "above" },
  { id: "offsite", title: ["Offsite dinner", "for twelve"], at: [430, 330], on: ["kitchen", "work"], label: "left", nudge: [0, 22], why: "You planned it at work and tested it at home." },
  { id: "taipei", title: ["Night market,", "Taipei"], at: [620, 330], on: ["kitchen", "travel"], label: "left", nudge: [0, -34], why: "You went for the trip and came back with recipes." },
  { id: "salt", title: ["That book", "about salt"], at: [800, 330], on: ["kitchen", "reading"], label: "right", nudge: [4, 24], why: "You read it in bed, then cooked from it on Sunday." },
  { id: "jars", title: ["Things in", "jars"], at: [980, 230], on: ["kitchen"], label: "below" },
  { id: "standup", title: ["Monday", "stand-up"], at: [430, 90], on: ["work"], label: "right" },
  { id: "hiring", title: ["What to ask", "candidates"], at: [430, 210], on: ["work"], label: "right" },
  { id: "questions", title: ["Asking better", "questions"], at: [430, 510], on: ["work", "reading"], label: "right", nudge: [0, 36], why: "A chapter you underlined, then used in an interview." },
  { id: "lisbon", title: ["Client visit,", "Lisbon"], at: [620, 680], on: ["work", "travel"], label: "right", nudge: [0, 34], why: "A work trip with one free afternoon." },
  { id: "pitch", title: ["Pitch for", "Thursday"], at: [820, 680], on: ["work"], label: "above" },
  { id: "retro", title: ["Too many", "tabs open"], at: [960, 680], on: ["work"], label: "above" },
  { id: "margins", title: ["Notes in the", "margins"], at: [60, 610], on: ["reading"], label: "above" },
  { id: "moss", title: ["A field guide", "to moss"], at: [210, 610], on: ["reading", "home"], label: "right", nudge: [0, 34], why: "Borrowed from the library, for the wall by the shed." },
  { id: "trains", title: ["In praise of", "slow trains"], at: [620, 510], on: ["reading", "travel"], label: "right", nudge: [0, 34], why: "An essay you saved, then booked a ticket because of." },
  { id: "library", title: ["Library holds"], at: [800, 170], on: ["reading"], label: "right" },
  { id: "paint", title: ["Paint for the", "front door"], at: [210, 740], on: ["home"], label: "left" },
  { id: "stopcock", title: ["Where the", "stopcock is"], at: [210, 850], on: ["home"], label: "left" },
  { id: "boiler", title: ["When the", "boiler man came"], at: [210, 430], on: ["home"], label: "left" },
  { id: "shed", title: ["The shed,", "someday"], at: [150, 90], on: ["home"], label: "right" },
  { id: "packing", title: ["What to pack", "next time"], at: [620, 200], on: ["travel"], label: "right" },
  { id: "porto", title: ["Night bus", "to Porto"], at: [860, 840], on: ["travel"], label: "above" },
];

const byId = new Map(stations.map((station) => [station.id, station]));

export function station(id: string) {
  return byId.get(id)!;
}

export function titleOf(id: string) {
  return station(id).title.join(" ");
}

/** Distance along a polyline to a point known to lie on it. */
function distanceAlong(path: Point[], [px, py]: Point) {
  let walked = 0;
  for (let i = 1; i < path.length; i++) {
    const [ax, ay] = path[i - 1];
    const [bx, by] = path[i];
    const length = Math.hypot(bx - ax, by - ay);
    const toPoint = Math.hypot(px - ax, py - ay);
    const fromPoint = Math.hypot(bx - px, by - py);
    if (Math.abs(toPoint + fromPoint - length) < 0.5) return walked + toPoint;
    walked += length;
  }
  throw new Error(`(${px}, ${py}) is not on the line`);
}

const order = Object.fromEntries(
  (Object.keys(lines) as LineId[]).map((id) => [
    id,
    stations
      .filter((s) => s.on.includes(id))
      .map((s) => ({ id: s.id, d: distanceAlong(lines[id].path, s.at) }))
      .sort((a, b) => a.d - b.d),
  ]),
) as Record<LineId, { id: string; d: number }[]>;

export type Leg = { line: LineId; stops: string[]; path: Point[] };

/** Fewest stops, with each change of line costing as much as two more. */
export function findRoute(from: string, to: string): Leg[] {
  if (from === to) return [];
  type Node = { at: string; line: LineId; cost: number; trail: [string, LineId][] };
  const queue: Node[] = station(from).on.map((line) => ({
    at: from,
    line,
    cost: 0,
    trail: [[from, line]],
  }));
  const settled = new Set<string>();
  while (queue.length) {
    queue.sort((a, b) => a.cost - b.cost);
    const node = queue.shift()!;
    const key = `${node.at}|${node.line}`;
    if (settled.has(key)) continue;
    settled.add(key);
    if (node.at === to) return toLegs(node.trail);
    for (const line of station(node.at).on) {
      const change = line === node.line ? 0 : 2;
      const stops = order[line];
      const i = stops.findIndex((stop) => stop.id === node.at);
      for (const next of [stops[i - 1], stops[i + 1]]) {
        if (!next) continue;
        queue.push({
          at: next.id,
          line,
          cost: node.cost + 1 + change,
          trail: [...node.trail, [next.id, line]],
        });
      }
    }
  }
  return [];
}

function toLegs(trail: [string, LineId][]): Leg[] {
  const legs: Leg[] = [];
  for (let i = 1; i < trail.length; i++) {
    const [id, line] = trail[i];
    const last = legs.at(-1);
    if (last?.line === line) last.stops.push(id);
    else legs.push({ line, stops: [trail[i - 1][0], id], path: [] });
  }
  for (const leg of legs) {
    leg.path = slice(leg.line, leg.stops[0], leg.stops.at(-1)!);
  }
  return legs;
}

/** The stretch of a line between two of its stations, bends included. */
function slice(line: LineId, from: string, to: string): Point[] {
  const { path } = lines[line];
  const start = distanceAlong(path, station(from).at);
  const end = distanceAlong(path, station(to).at);
  const [low, high] = start < end ? [start, end] : [end, start];
  const bends = path.slice(1, -1).filter((point) => {
    const d = distanceAlong(path, point);
    return d > low && d < high;
  });
  if (start > end) bends.reverse();
  return [station(from).at, ...bends, station(to).at];
}

/** SVG path data with the corners rounded off, as on any respectable map. */
export function roundedPath(points: Point[], radius = 34) {
  let d = `M${points[0][0]} ${points[0][1]}`;
  for (let i = 1; i < points.length - 1; i++) {
    const [px, py] = points[i - 1];
    const [x, y] = points[i];
    const [nx, ny] = points[i + 1];
    const before = Math.hypot(x - px, y - py);
    const after = Math.hypot(nx - x, ny - y);
    const r = Math.min(radius, before / 2, after / 2);
    const x1 = x + ((px - x) / before) * r;
    const y1 = y + ((py - y) / before) * r;
    const x2 = x + ((nx - x) / after) * r;
    const y2 = y + ((ny - y) / after) * r;
    d += ` L${x1.toFixed(1)} ${y1.toFixed(1)} Q${x} ${y} ${x2.toFixed(1)} ${y2.toFixed(1)}`;
  }
  const [ex, ey] = points.at(-1)!;
  return `${d} L${ex} ${ey}`;
}
