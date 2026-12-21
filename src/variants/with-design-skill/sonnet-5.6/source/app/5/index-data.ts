export type Note = { text: string; date: string; fresh?: boolean };
export type Entry = { term: string; notes: Note[]; see: string[] };

const n = (text: string, date: string): Note => ({ text, date });

export const START: Entry[] = [
  { term: "allotment", see: ["weather"], notes: [n("Sow the beans after the 10th", "2 Mar"), n("Netting for the cabbages", "19 Apr"), n("Slugs had the first lettuce", "6 May")] },
  { term: "attention", see: ["phones", "walking"], notes: [n("After you switch tasks, part of you stays behind", "11 Feb"), n("No phone before the kettle boils", "3 Jan")] },
  { term: "bread", see: ["Sunday"], notes: [n("Feed the starter on Tuesdays", "7 Jan"), n("Less water in winter", "14 Dec")] },
  { term: "cake", see: ["Dad"], notes: [n("Order two days ahead", "28 May")] },
  { term: "Dad", see: ["cake", "walking"], notes: [n("Boiler man is Pat Nolan", "9 Nov"), n("Party at the Harbour Room", "20 May")] },
  { term: "forgetting", see: ["sleep"], notes: [n("Names go first. Why?", "2 Feb"), n("Write it down before the kettle boils", "3 Jan")] },
  { term: "gifts", see: ["Dad"], notes: [n("Anouk: the blue notebook", "30 Oct"), n("Coast path guidebook for Dad", "12 Apr")] },
  { term: "letters", see: [], notes: [n("Write back to Anouk", "4 Jun"), n("Find Gran’s box of airmail", "22 Aug")] },
  { term: "maps", see: ["walking"], notes: [n("“The map is not the territory.”", "9 Jan"), n("Draw the old street from memory", "16 Jul")] },
  { term: "meetings", see: ["attention", "walking"], notes: [n("No meetings on Tuesdays, six-week trial", "8 Mar"), n("One-to-ones on the river path", "12 Mar")] },
  { term: "phones", see: ["sleep"], notes: [n("Charge it in the hall", "21 Jan"), n("Try grey screen for a week", "5 Feb")] },
  { term: "rain", see: ["weather"], notes: [n("Gutter over the back door is blocked", "2 Oct")] },
  { term: "sleep", see: ["forgetting", "phones"], notes: [n("Nothing caffeinated after 1pm", "18 Mar"), n("The nap study. Ask Amara.", "25 Mar")] },
  { term: "Sunday", see: ["allotment", "bread"], notes: [n("Bread first, then the allotment", "9 Jun")] },
  { term: "walking", see: ["attention", "Dad"], notes: [n("Fixed the intro halfway round the reservoir", "14 Mar"), n("Coast path with Dad in May?", "1 Apr")] },
  { term: "weather", see: ["allotment"], notes: [n("Frost forecast for the 3rd", "31 Mar")] },
];

// Words that file a note under an existing entry.
const TRIGGERS: Record<string, string[]> = {
  allotment: ["allotment", "garden", "beans", "tomatoes", "seeds", "lettuce", "planted", "slugs"],
  attention: ["attention", "focus", "distracted", "concentrate"],
  bread: ["bread", "sourdough", "starter", "flour", "loaf"],
  cake: ["cake", "lemon", "candles"],
  Dad: ["dad", "dad's", "father"],
  forgetting: ["forget", "forgot", "forgetting", "memory", "remember"],
  gifts: ["gift", "gifts", "present", "birthday"],
  letters: ["letter", "letters", "anouk", "postcard"],
  maps: ["map", "maps"],
  meetings: ["meeting", "meetings", "standup"],
  phones: ["phone", "phones", "screen"],
  rain: ["rain", "rained", "gutter"],
  sleep: ["sleep", "slept", "nap", "tired", "dreamt"],
  Sunday: ["sunday"],
  walking: ["walk", "walked", "walking", "hike"],
  weather: ["weather", "frost", "forecast", "snow"],
};

const SKIP = new Set(
  "about after again also always because been before being could does doing from have just like make more much need needs never next only really remember should some something than that their them then there these they thing things think this today tomorrow tonight very want wants was were what when where which while will with would your yesterday".split(" "),
);

/** Which entries a new note belongs under. Invents one if nothing matches. */
export function fileUnder(text: string, existing: Entry[]) {
  const words: string[] = text.toLowerCase().replace(/’/g, "'").match(/[\p{L}']+/gu) ?? [];
  const found = existing
    .filter((e) => (TRIGGERS[e.term] ?? [e.term]).some((t) => words.includes(t)))
    .map((e) => e.term);
  if (found.length) return found.slice(0, 4);
  const fresh = words.filter((w) => w.length > 2 && !SKIP.has(w)).sort((a, b) => b.length - a.length)[0];
  return fresh ? [fresh] : [];
}
