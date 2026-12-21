export type Point = [number, number];
export type LineId = "books" | "work" | "health" | "podcast";
type Side = "above" | "below" | "right" | "upperLeft" | "upperRight" | "lowerLeft" | "lowerRight";

export type Station = { x: number; y: number; name: string; side: Side; note: string };

export const stations = {
  standup: { x: 70, y: 130, name: "Monday standup", side: "above", note: "Nobody finished what they started on Friday. Everyone got pinged instead." },
  onboarding: { x: 230, y: 130, name: "Onboarding doc", side: "above", note: "New people need one quiet week before they join any channels." },
  residue: { x: 420, y: 250, name: "Attention residue", side: "lowerLeft", note: "After you switch tasks, part of you stays behind on the last one. Look up Sophie Leroy’s 2009 study." },
  tuesdays: { x: 600, y: 250, name: "No-meeting Tuesdays", side: "above", note: "Try it for six weeks. Count what ships, not how people feel on day one." },
  walking: { x: 820, y: 250, name: "Walking meetings", side: "upperLeft", note: "Move one-to-ones to the river path. Harder to check your phone there." },
  q3: { x: 1040, y: 170, name: "Q3 planning", side: "above", note: "Three bets, not nine. Keep the mornings clear." },
  hiring: { x: 1140, y: 170, name: "Hiring plan", side: "above", note: "One designer in autumn, if the second bet holds." },
  shallows: { x: 420, y: 50, name: "The Shallows", side: "right", note: "Nicholas Carr’s worry: the more we skim, the better we get at skimming." },
  deepwork: { x: 420, y: 140, name: "Deep Work, ch. 2", side: "right", note: "A quick check costs more than the minute it takes. Underlined twice." },
  slipbox: { x: 420, y: 350, name: "Slip-box method", side: "right", note: "Niklas Luhmann kept about 90,000 index cards and linked them by number." },
  commonplace: { x: 580, y: 450, name: "Commonplace books", side: "lowerRight", note: "Readers copied passages into one book and indexed it by theme. Possible episode?" },
  marginalia: { x: 720, y: 450, name: "Marginalia", side: "above", note: "Write in the margin as if arguing with the author." },
  episodes: { x: 70, y: 520, name: "Episode ideas", side: "above", note: "Why do we forget names first?" },
  guests: { x: 250, y: 520, name: "Guest list", side: "above", note: "Amara (sleep researcher), Theo (the librarian), Mum." },
  naps: { x: 920, y: 370, name: "Naps and memory", side: "upperRight", note: "A short sleep after learning seems to help it stick. Ask Amara about this on the show." },
  ep12: { x: 1040, y: 370, name: "Episode 12", side: "below", note: "Open with the walk, then the nap study, then listener mail." },
  shownotes: { x: 1140, y: 370, name: "Show notes", side: "above", note: "Link the Leroy paper and both books." },
  steps: { x: 820, y: 60, name: "Step count", side: "right", note: "Averaging 6,200. Tuesdays are the worst." },
  longwalks: { x: 820, y: 150, name: "Long walks", side: "right", note: "The fix for the intro came halfway round the reservoir." },
  sleeplog: { x: 920, y: 450, name: "Sleep log, March", side: "right", note: "Slept badly after every late screen night. No surprise." },
  caffeine: { x: 920, y: 530, name: "Caffeine cutoff", side: "right", note: "Nothing after 1pm. Day nine and still grumpy." },
} satisfies Record<string, Station>;

export type StationId = keyof typeof stations;

export const lines: { id: LineId; name: string; color: string; path: (StationId | Point)[] }[] = [
  {
    id: "books",
    name: "Books",
    color: "#dc241f",
    path: ["shallows", "deepwork", "residue", "slipbox", [420, 390], [480, 450], "commonplace", "marginalia"],
  },
  {
    id: "work",
    name: "Work",
    color: "#0062c4",
    path: ["standup", "onboarding", [300, 130], "residue", "tuesdays", "walking", [900, 250], [980, 170], "q3", "hiring"],
  },
  {
    id: "health",
    name: "Health",
    color: "#008a45",
    path: ["steps", "longwalks", "walking", [820, 270], "naps", "sleeplog", "caffeine"],
  },
  {
    id: "podcast",
    name: "Podcast",
    color: "#f2a900",
    path: ["episodes", "guests", [510, 520], "commonplace", [660, 370], "naps", "ep12", "shownotes"],
  },
];

export type Edge = { a: StationId; b: StationId; line: LineId; points: Point[] };

export const edges: Edge[] = lines.flatMap((line) => {
  const out: Edge[] = [];
  let from: StationId | null = null;
  let points: Point[] = [];
  for (const item of line.path) {
    if (typeof item !== "string") {
      points.push(item);
      continue;
    }
    const here: Point = [stations[item].x, stations[item].y];
    if (from) out.push({ a: from, b: item, line: line.id, points: [...points, here] });
    from = item;
    points = [here];
  }
  return out;
});

export function linesAt(id: StationId) {
  return lines.filter((line) => line.path.includes(id));
}

export type Leg = Edge & { from: StationId; to: StationId };

/** Fewest stops, breaking ties toward fewer line changes. */
export function findRoute(start: StationId, end: StationId): Leg[] {
  type State = { at: StationId; line: LineId | null; cost: number; legs: Leg[] };
  const queue: State[] = [{ at: start, line: null, cost: 0, legs: [] }];
  const seen = new Set<string>();
  while (queue.length) {
    queue.sort((x, y) => x.cost - y.cost);
    const state = queue.shift()!;
    if (state.at === end) return state.legs;
    const key = `${state.at}:${state.line}`;
    if (seen.has(key)) continue;
    seen.add(key);
    for (const edge of edges) {
      if (edge.a !== state.at && edge.b !== state.at) continue;
      const forward = edge.a === state.at;
      const next = forward ? edge.b : edge.a;
      const change = state.line && state.line !== edge.line ? 0.5 : 0;
      queue.push({
        at: next,
        line: edge.line,
        cost: state.cost + 1 + change,
        legs: [
          ...state.legs,
          { ...edge, points: forward ? edge.points : [...edge.points].reverse(), from: state.at, to: next },
        ],
      });
    }
  }
  return [];
}
