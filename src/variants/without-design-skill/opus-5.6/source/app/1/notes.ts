/** The sample notebook the hero editor searches. */
export type Note = { id: string; match: RegExp; text: string; date: string };

export const NOTES: Note[] = [
  {
    id: "friday",
    match: /\bfridays?\b/i,
    text: "Tom has the car till eight on Friday.",
    date: "Tuesday",
  },
  {
    id: "priya",
    match: /\bpriya\b/i,
    text: "Priya can't have walnuts. Pecans are fine.",
    date: "14 March",
  },
  {
    id: "cake",
    match: /\b(cakes?|bak(?:e|ing)|pudding|dessert)\b/i,
    text: "Olive oil cake: ten minutes less than it says.",
    date: "6 May",
  },
  {
    id: "wine",
    match: /\b(wines?|harbour)\b/i,
    text: "The good white was an Encruzado.",
    date: "2 August",
  },
  {
    id: "lisbon",
    match: /\b(lisbon|portugal|holiday|trip)\b/i,
    text: "Stay up the hill next time. The 28 tram wakes the whole street.",
    date: "4 August",
  },
  {
    id: "tram",
    match: /\b(pack(?:ing)?|suitcase|flights?|airport)\b/i,
    text: "Took three jumpers. Wore none.",
    date: "9 August",
  },
  {
    id: "chair",
    match: /\b(chairs?|armchair|sofa|market)\b/i,
    text: "Market chair is 74 cm wide.",
    date: "Sunday",
  },
  {
    id: "window",
    match: /\b(window|front room|living room)\b/i,
    text: "Gap by the front window: 80 cm.",
    date: "30 November",
  },
  {
    id: "paint",
    match: /\b(paint(?:ing)?|grey|gray|walls?)\b/i,
    text: "Thursday's grey. Monday's goes green at night.",
    date: "11 December",
  },
  {
    id: "mum",
    match: /\b(mum|mom|mother)(?:'s|’s)?\b/i,
    text: "Mum stopped at the blue enamel pot. Twice.",
    date: "9 January",
  },
  {
    id: "boiler",
    match: /\b(boiler|plumber|leak(?:s|ing)?|tap|sink|heating)\b/i,
    text: "Marek fixed the boiler. Ring before nine.",
    date: "17 October",
  },
  {
    id: "story",
    match: /\b(lighthouse|story|novel|chapter|writing)\b/i,
    text: "A keeper who's afraid of the dark. Start there.",
    date: "3 February",
  },
  {
    id: "books",
    match: /\b(books?|reading|read)\b/i,
    text: "Tom still has The Dispossessed.",
    date: "a year ago",
  },
  {
    id: "knee",
    match: /\b(knee|run(?:s|ning)?|hills?)\b/i,
    text: "Knee sore again. Ridge route again.",
    date: "28 November",
  },
  {
    id: "sleep",
    match: /\b(sleep|slept|tired|coffee)\b/i,
    text: "Coffee at four, awake at two. Third time.",
    date: "19 November",
  },
  {
    id: "work",
    match: /\b(work|meeting|boss|budget|project)\b/i,
    text: "Ask for the numbers before the meeting, not in it.",
    date: "7 September",
  },
];

export const STARTERS = [
  {
    label: "Dinner on Friday",
    text: "Dinner here on Friday. Priya’s coming, so I want to make a proper cake. And find that wine from the summer, if I can remember what it was.",
  },
  {
    label: "The front room",
    text: "Front room this weekend. Need to pick the grey, then see if that chair from the market will go by the window.",
  },
  {
    label: "Going back to Lisbon",
    text: "Lisbon again in June? Book flights early this time. Something to read on the way, and see if the knee is up to all those hills.",
  },
];

export type Piece = { text: string; note?: Note };

/** Splits text into plain runs and the first mention of each matching note. */
export function annotate(text: string): Piece[] {
  const hits = NOTES.flatMap((note) => {
    const m = note.match.exec(text);
    return m ? [{ note, start: m.index, end: m.index + m[0].length }] : [];
  }).sort((a, b) => a.start - b.start);

  const pieces: Piece[] = [];
  let at = 0;
  for (const hit of hits) {
    if (hit.start < at) continue;
    if (hit.start > at) pieces.push({ text: text.slice(at, hit.start) });
    pieces.push({ text: text.slice(hit.start, hit.end), note: hit.note });
    at = hit.end;
  }
  if (at < text.length) pieces.push({ text: text.slice(at) });
  return pieces;
}
