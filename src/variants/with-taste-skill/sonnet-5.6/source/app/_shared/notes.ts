/**
 * Sample notes used by all five designs, so they can be compared like for like.
 * Everything here is made-up demo content for a made-up product.
 */

export type Topic = "Writing" | "Memory" | "Work" | "Home";

export type Note = {
  id: string;
  title: string;
  body: string;
  topic: Topic;
  /** yyyy-mm-dd */
  date: string;
};

export const NOTES: Note[] = [
  {
    id: "walking",
    title: "Walking helps me think",
    topic: "Writing",
    date: "2026-11-17",
    body: "Solved the opening on the walk to the station, not at the desk. Second time this month. For [[Talk: tools that wait]].",
  },
  {
    id: "talk",
    title: "Talk: tools that wait",
    topic: "Writing",
    date: "2026-12-02",
    body: "Open with the kettle story, then the walk: [[Walking helps me think]]. The argument: a good tool holds the thought until you ask for it. See [[Calm technology]], then the [[Memex]] slide.",
  },
  {
    id: "calm",
    title: "Calm technology",
    topic: "Writing",
    date: "2026-04-08",
    body: "Weiser and Brown: a tool should sit at the edge of attention and come forward only when needed.",
  },
  {
    id: "keepopen",
    title: "Keep the question open",
    topic: "Writing",
    date: "2026-07-19",
    body: "Don't file a note too early. Let it sit with the others until something points to it, like in a slip box. [[Commonplace books]]",
  },
  {
    id: "sleep",
    title: "Sleep and memory",
    topic: "Memory",
    date: "2026-09-14",
    body: "Memories are replayed during sleep. Before bed, write down the question, not the answer. Walks do something similar: [[Walking helps me think]]. So does dough: [[Sunday bread]].",
  },
  {
    id: "commonplace",
    title: "Commonplace books",
    topic: "Memory",
    date: "2026-03-21",
    body: "Locke indexed his by first letter and vowel. I would rather index by what links to what. See [[Slip box]].",
  },
  {
    id: "slipbox",
    title: "Slip box",
    topic: "Memory",
    date: "2026-03-23",
    body: "Luhmann kept about 90,000 cards. Each one pointed to other cards. The pointing was the work.",
  },
  {
    id: "memex",
    title: "Memex",
    topic: "Memory",
    date: "2026-05-02",
    body: "Vannevar Bush, 1945: a desk that stores your reading and follows trails between pages. The [[Slip box]] was already doing it with paper.",
  },
  {
    id: "onboarding",
    title: "New people can't find decisions",
    topic: "Work",
    date: "2026-10-06",
    body: "From the team call. We write what changed and never why. Start a [[Decision log]].",
  },
  {
    id: "decision",
    title: "Decision log",
    topic: "Work",
    date: "2026-10-07",
    body: "One note per decision: what, why, who. If the why is hard to write, see [[Ask the plain question first]].",
  },
  {
    id: "ask",
    title: "Ask the plain question first",
    topic: "Work",
    date: "2026-06-11",
    body: "Advice from Ana. If I can't ask it simply, I don't understand it yet. The other half of [[Keep the question open]].",
  },
  {
    id: "pricing",
    title: "Pricing, second pass",
    topic: "Work",
    date: "2026-03-12",
    body: "Two plans confused everyone. Try one plan and explain it in a sentence. Ask the plain question first: what are people paying for?",
  },
  {
    id: "bread",
    title: "Sunday bread",
    topic: "Home",
    date: "2026-11-29",
    body: "Flat loaf again. The starter was past its peak. Feed it at 8 pm, bake in the morning. Log it in [[Kitchen log]].",
  },
  {
    id: "kitchen",
    title: "Kitchen log",
    topic: "Home",
    date: "2026-11-30",
    body: "Rye 20%, water 75%. A cold kitchen slows everything by hours.",
  },
  {
    id: "lisbon",
    title: "Lisbon in spring",
    topic: "Home",
    date: "2026-02-15",
    body: "Walk from Graça down to the river in the morning. No phone: shoes are a calm technology. [[Walking helps me think]]",
  },
  {
    id: "garden",
    title: "North bed",
    topic: "Home",
    date: "2026-04-18",
    body: "Ferns and hostas. Nothing that needs sun.",
  },
];

export const byId = (id: string, notes: Note[] = NOTES) =>
  notes.find((n) => n.id === id);

export type Segment = { link: boolean; text: string };

/** Split a body into plain text and [[linked titles]]. */
export function segments(body: string): Segment[] {
  return body
    .split(/(\[\[[^\]\n]+\]\])/g)
    .filter(Boolean)
    .map((part) =>
      part.startsWith("[[") && part.endsWith("]]")
        ? { link: true, text: part.slice(2, -2) }
        : { link: false, text: part },
    );
}

export const plain = (body: string) => body.replace(/\[\[|\]\]/g, "");

export const findByTitle = (title: string, notes: Note[] = NOTES) =>
  notes.find((n) => n.title.toLowerCase() === title.trim().toLowerCase());

/** Ids of the notes this note links to. */
export function linksOf(note: Note, notes: Note[] = NOTES): string[] {
  const ids = segments(note.body)
    .filter((s) => s.link)
    .map((s) => findByTitle(s.text, notes)?.id)
    .filter((id): id is string => Boolean(id) && id !== note.id);
  return [...new Set(ids)];
}

/** Notes that link to this one. */
export const backlinksOf = (id: string, notes: Note[] = NOTES) =>
  notes.filter((n) => linksOf(n, notes).includes(id));

const MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

/** "17 Nov". Written by hand so server and browser always agree. */
export function shortDate(date: string) {
  const [, m, d] = date.split("-").map(Number);
  return `${d} ${MONTHS[m - 1]}`;
}

export const monthOf = (date: string) => Number(date.split("-")[1]);

export const fileName = (title: string) =>
  `${title.replace(/[\\/:*?"<>|]/g, "").trim() || "Untitled"}.md`;

export const toMarkdown = (note: Note) =>
  `# ${note.title}\n\n${note.body}\n`;

const STOP = new Set(
  "a about after again all also an and any are as at be been before but by can did do does for from get go had has have how i if in into is it its just like may maybe me more my no not now of on one or our out so some than that the their them then there these they thing think this time to too up us was we what when where which who why will with would write wrote writing you your".split(" "),
);

export function words(text: string): string[] {
  return (text.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? [])
    .filter((w) => w.length > 2 && !STOP.has(w))
    // A rough stem, so "solve" meets "solved" and "note" meets "notes".
    .map((w) => (w.length > 3 ? w.replace(/(ing|ed|s)$/, "").replace(/e$/, "") : w));
}

/** Plain keyword overlap: enough to show "related notes" in a demo. */
export function related(text: string, notes: Note[] = NOTES, limit = 3) {
  const wanted = new Set(words(text));
  if (!wanted.size) return [];
  return notes
    .map((note) => {
      const title = new Set(words(note.title));
      const body = new Set(words(plain(note.body)));
      const shared = [...wanted].filter((w) => title.has(w) || body.has(w));
      const score = shared.reduce((sum, w) => sum + (title.has(w) ? 2 : 1), 0);
      return { note, score, shared };
    })
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score || b.note.date.localeCompare(a.note.date))
    .slice(0, limit);
}
