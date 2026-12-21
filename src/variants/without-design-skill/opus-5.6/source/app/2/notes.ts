export const STAGE_EVENT = "mull:stage";
export type StageProgress = { progress: number; arriving: number };

type Point = readonly [x: number, y: number];

/**
 * Where a note sits, as a percentage of the stage: scattered at lights-out,
 * settled by morning. The m- pairs are for narrow screens.
 */
export type StarNote = {
  text: string;
  group: number;
  from: Point;
  to: Point;
  mFrom: Point;
  mTo: Point;
};

export const GROUPS = [
  { name: "Dinner on Friday", at: [39, 9], mAt: [6, 36] },
  { name: "The lighthouse story", at: [70, 15], mAt: [53, 36] },
  { name: "The front room", at: [39, 53], mAt: [6, 65] },
  { name: "The knee", at: [71, 58], mAt: [53, 65] },
] as const;

const raw: [text: string, group: number, from: Point, to: Point][] = [
  ["Priya, no walnuts", 0, [78, 20], [39.5, 17]],
  ["olive oil cake, ten minutes less", 0, [36, 64], [46, 25]],
  ["the white was an Encruzado", 0, [66, 75], [41, 34]],
  ["borrow Tom’s big tin", 0, [40, 12], [51, 41]],

  ["keeper afraid of the dark", 1, [56, 53], [70.5, 23]],
  ["Grandad’s radio shifts", 1, [38, 84], [78, 31]],
  ["foghorn, two notes", 1, [82, 63], [72, 40]],
  ["what do they eat in winter?", 1, [60, 9], [80, 47]],

  ["chair is 74 cm wide", 2, [82, 42], [39.5, 61]],
  ["gap by the window, 80", 2, [35, 31], [48, 69]],
  ["Thursday’s grey", 2, [60, 86], [42, 78]],
  ["lamp from Dad’s", 2, [58, 31], [51, 85]],

  ["sore again after the ridge", 3, [60, 65], [71.5, 66]],
  ["new shoes, 2 March", 3, [83, 85], [79, 73]],
  ["fine on the flat", 3, [84, 9], [73, 81]],
  ["physio says stairs, slowly", 3, [38, 45], [80, 88]],
];

/** Which row of the narrow-screen scatter each note starts in. */
const shuffle = [9, 4, 14, 1, 6, 12, 3, 11, 0, 7, 13, 10, 5, 2, 15, 8];

export const NOTES: StarNote[] = raw.map(([text, group, from, to], i) => {
  const slot = shuffle[i];
  const row = i % 4;
  return {
    text,
    group,
    from,
    to,
    mFrom: [(slot % 2 ? 52 : 6) + ((slot * 5) % 7), 36 + Math.floor(slot / 2) * 6.6],
    mTo: [(group % 2 ? 53 : 6) + [0, 4, 1, 5][row], (group < 2 ? 42 : 71) + row * 5.2],
  };
});

/** Pairs of note indexes joined by a line. `bright` is the one you wake up to. */
export const LINKS: { a: number; b: number; bright?: boolean }[] = [
  { a: 0, b: 1 },
  { a: 1, b: 2 },
  { a: 2, b: 3 },
  { a: 4, b: 5 },
  { a: 5, b: 6 },
  { a: 6, b: 7 },
  { a: 8, b: 9, bright: true },
  { a: 9, b: 10 },
  { a: 10, b: 11 },
  { a: 12, b: 13 },
  { a: 13, b: 14 },
  { a: 14, b: 15 },
];
