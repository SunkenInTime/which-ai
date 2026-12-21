import { NOTES, type Note } from "./notes";

/** Different words for the same thing, so "boat" finds "ferry". */
const SAME: Record<string, string> = {
  boat: "ferry", boats: "ferry", ferries: "ferry", crossing: "ferry", crossings: "ferry", landing: "ferry",
  room: "room2", exhibit: "room2", exhibition: "room2", museum: "room2",
  clock: "timetable", clocks: "timetable", timetables: "timetable", schedule: "timetable",
  bells: "bell", maps: "map", rivers: "river", water: "river",
  walking: "walk", walked: "walk", remembered: "remember", touched: "touch",
  hear: "sound", quiet: "sound", records: "sound", loud: "sound", sounds: "sound", listen: "sound",
  mom: "mum", mother: "mum", father: "dad",
  heating: "boiler", tiles: "tile", objects: "object",
  gift: "birthday", present: "birthday", bicycle: "bike",
  tyres: "tyre", tire: "tyre", harbour: "harbour", harbours: "harbour", harbor: "harbour", towns: "town", cakes: "cake", recipe: "cake",
};
const LABEL: Record<string, string> = {
  room2: "Room 2", ines: "Ines", tomasz: "Tomasz", lena: "Lena", lisbon: "Lisbon", mum: "Mum", dad: "Dad", pascal: "Pascal",
  timetable: "timetables", river: "rivers", map: "maps", walk: "walking", flea: "flea market",
};
const STOP = new Set(
  ("a an and are about above again ask at away be been before behind but by can could called come day did do does each find finish first fixed floor for from get go had has have " +
    "he her him his how i if in into is it its just last less look looks made make making maybe me met minutes more my need new no not of off old on one or our out over " +
    "part people replace says second seconds see set she should shows six small so some someone something start starts still straight tell than that the their them then there these they thing things this " +
    "through to today told too turned up us use very was we were what when where which who whole why will with worth would write wrote you your say said know much many really want wants " +
    "grew heavier helps move roads sitting only need needs like likes thought thoughts idea ideas 40th november friday 13th 14 40 32 35 50 mm heard long time take took keep keeps").split(" "),
);

/** Turns a word into the idea it stands for, or null if it carries none. */
const keyOf = (word: string): string | null => {
  const w = word.toLowerCase().replace(/[’']s$/, "").replace(/[’']/g, "");
  if (/^room\s*2$/.test(w)) return "room2";
  if (STOP.has(w)) return null;
  if (SAME[w]) return SAME[w];
  if (w.length < 3 && !/\d/.test(w)) return null;
  if (/^\d$/.test(w)) return null;
  return w;
};

const WORD = /room\s*2|\d+:\d+|[\p{L}\d]+(?:[’'][\p{L}]+)?/giu;

export type Span = { start: number; end: number; key: string };
const allSpans = (text: string): Span[] =>
  [...text.matchAll(WORD)].flatMap((m) => {
    const key = keyOf(m[0]);
    return key ? [{ start: m.index, end: m.index + m[0].length, key }] : [];
  });

const KEYS = new Map(NOTES.map((n) => [n.id, new Set(allSpans(n.text).map((s) => s.key))]));
const COUNT = new Map<string, number>();
for (const keys of KEYS.values()) for (const k of keys) COUNT.set(k, (COUNT.get(k) ?? 0) + 1);

export const label = (key: string) => LABEL[key] ?? key;
export const notesWith = (key: string) => NOTES.filter((n) => KEYS.get(n.id)!.has(key));

/** Words in a text that also appear, in some form, in the sample notes. */
export const knownSpans = (text: string) => allSpans(text).filter((s) => COUNT.has(s.key));

export type Hit = { note: Note; keys: string[]; score: number };

/** Notes that share an idea with this text. Rare ideas count for more. */
export function related(text: string, exclude?: string): Hit[] {
  const keys = new Set(knownSpans(text).map((s) => s.key));
  return NOTES.filter((n) => n.id !== exclude && n.text !== text)
    .map((note) => {
      const shared = [...keys].filter((k) => KEYS.get(note.id)!.has(k));
      return { note, keys: shared, score: shared.reduce((t, k) => t + 1 / COUNT.get(k)!, 0) };
    })
    .filter((h) => h.score > 0)
    .sort((a, b) => b.score - a.score || b.note.date.localeCompare(a.note.date));
}

export const linksOf = (note: Note) => related(note.text, note.id);

/** Ideas that tie at least two notes together, most shared first. */
export const SHARED = [...COUNT.entries()]
  .filter(([, n]) => n > 1)
  .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
  .map(([key, count]) => ({ key, count, label: label(key) }));

export type Answer = { question: string; answer: string; sources: string[] };
export const ANSWERS: Answer[] = [
  { question: "What does Ines like?", answer: "Old maps. She turns 40 on 14 November.", sources: ["ines-maps"] },
  { question: "What could go in Room 2?", answer: "The brass ferry bell in your dad’s garage. Ines told you the whole town set its clocks by that ferry.", sources: ["bell", "ines-ferry"] },
  { question: "Which boiler part do I need?", answer: "The valve, part 22418. You heard the noise again on 21 October.", sources: ["valve", "noise"] },
  { question: "Where was that shop in Lisbon?", answer: "Behind the flea market. Ask for the blue seconds.", sources: ["lisbon"] },
];

const plain = (s: string) => s.toLowerCase().replace(/[^\p{L}\d ]/gu, "").replace(/\s+/g, " ").trim();

/** A prepared answer for the exact question, otherwise the closest notes. */
export function ask(question: string): { answer: Answer | null; hits: Hit[] } {
  const answer = ANSWERS.find((a) => plain(a.question) === plain(question)) ?? null;
  return { answer, hits: related(question) };
}

/** Splits a text into plain and known pieces, ready to render. */
export function pieces(text: string, only?: Set<string> | string[]): { text: string; key: string | null }[] {
  const allow = only ? new Set(only) : null;
  const out: { text: string; key: string | null }[] = [];
  let at = 0;
  for (const s of knownSpans(text)) {
    if (allow && !allow.has(s.key)) continue;
    if (s.start > at) out.push({ text: text.slice(at, s.start), key: null });
    out.push({ text: text.slice(s.start, s.end), key: s.key });
    at = s.end;
  }
  if (at < text.length) out.push({ text: text.slice(at), key: null });
  return out;
}
