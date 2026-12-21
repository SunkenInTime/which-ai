/**
 * One fictional person's notes. Every demo on every page reads from this list,
 * and every link, count and answer is computed from it by `engine.ts`.
 */
export type Note = { id: string; date: string; text: string };

export const NOTES: Note[] = [
  { id: "ines-ferry", date: "2026-03-04", text: "Ines grew up by the ferry landing. The whole town set its clocks by the 6:40 boat." },
  { id: "pascal", date: "2026-03-12", text: "Pascal called rivers “roads that move”. Look up where he wrote it." },
  { id: "exhibit", date: "2026-03-20", text: "River exhibit starts today. Room 2 needs one object people remember." },
  { id: "valve", date: "2026-04-02", text: "Boiler: replace the valve before winter. The part is 22418." },
  { id: "bell", date: "2026-04-09", text: "Dad still has the old ferry bell in the garage. Brass, heavier than it looks." },
  { id: "hear", date: "2026-04-16", text: "What if visitors hear the room before they see it?" },
  { id: "cake", date: "2026-05-03", text: "Mum’s plum cake: less sugar, more salt, 50 minutes." },
  { id: "budget", date: "2026-05-11", text: "Tomasz says the budget for Room 2 is fixed. No screens." },
  { id: "lisbon", date: "2026-05-28", text: "Lisbon: the small tile shop behind the flea market. Ask for the blue seconds." },
  { id: "walking", date: "2026-06-06", text: "Sitting helps me start a thought. Walking helps me finish it." },
  { id: "ines-maps", date: "2026-06-19", text: "Ines’s 40th birthday is 14 November. She likes old maps." },
  { id: "timetable", date: "2026-07-01", text: "Flea market find: a 1911 ferry timetable. Six crossings a day, the last at 21:15." },
  { id: "waiting", date: "2026-07-14", text: "Old timetables are poems about waiting." },
  { id: "dentist", date: "2026-07-30", text: "The dentist is on the second floor, above the bakery." },
  { id: "lena", date: "2026-08-12", text: "Lena records harbours at night. Met her at Tomasz’s dinner." },
  { id: "tyre", date: "2026-08-25", text: "The rear bike tyre is 32 mm, not 35." },
  { id: "map", date: "2026-09-03", text: "A map shows what someone thought was worth drawing." },
  { id: "quiet", date: "2026-09-15", text: "Room 2 is too quiet. People walk straight through." },
  { id: "party", date: "2026-09-29", text: "Mum wants a small party. Lunch in the garden, no speeches." },
  { id: "book", date: "2026-10-08", text: "Book idea: a town told through its timetables." },
  { id: "noise", date: "2026-10-21", text: "The boiler is making that noise again." },
  { id: "touch", date: "2026-10-27", text: "I remember what I could touch, not what was behind glass." },
  { id: "friday", date: "2026-11-02", text: "Tomasz needs the Room 2 object by Friday 13th." },
];

/** The thought that opens every demo. It is written on the sample's "today". */
export const TODAY = "2026-11-09";
export const FIRST_THOUGHT = "Room 2 still needs an object. Maybe something from the old ferry?";

export const byId = (id: string): Note => {
  const note = NOTES.find((n) => n.id === id);
  if (!note) throw new Error(`Unknown sample note: ${id}`);
  return note;
};

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

/** "9 April". Written by hand so server and browser always agree. */
export const day = (iso: string) => {
  const [, m, d] = iso.split("-").map(Number);
  return `${d} ${MONTHS[m - 1]}`;
};
export const shortDay = (iso: string) => {
  const [, m, d] = iso.split("-").map(Number);
  return `${d} ${MONTHS[m - 1].slice(0, 3)}`;
};
export const month = (iso: string) => MONTHS[Number(iso.split("-")[1]) - 1];
export const weekday = (iso: string) => DAYS[new Date(`${iso}T12:00:00Z`).getUTCDay()];
export const daysBetween = (a: string, b: string) =>
  Math.round((Date.parse(`${b}T00:00:00Z`) - Date.parse(`${a}T00:00:00Z`)) / 86_400_000);
