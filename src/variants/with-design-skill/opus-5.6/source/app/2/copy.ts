/**
 * The whole site is this one passage. A string is plain text; a phrase is a
 * button that unfolds `more` directly after itself, so every combination of
 * open and closed phrases has to read as proper sentences.
 */
export type Phrase = { id: string; label: string; more: Part[] };
export type Part = string | Phrase;

export const passage: Part[] = [
  "Mull is ",
  {
    id: "brain",
    label: "a second brain",
    more: [
      ", which is to say a notebook that reads what you put in it, ",
      {
        id: "together",
        label: "sees what belongs together",
        more: [
          " (so Tuesday’s idea about the garden finds the photo from last May and the book you half read in 2022)",
        ],
      },
      ", and never once asks you to make a folder",
    ],
  },
  ". You ",
  {
    id: "write",
    label: "write things down",
    more: [
      " however they come, typed or photographed or ",
      {
        id: "mumble",
        label: "mumbled on a walk",
        more: [
          ", in which case it writes them out for you, minus the traffic and the ums",
        ],
      },
      ", without deciding where any of it goes",
    ],
  },
  ", and it ",
  {
    id: "back",
    label: "brings them back",
    more: [
      " as a plain answer, with the original notes beside it, to a question put ",
      {
        id: "friend",
        label: "the way you’d ask a friend",
        more: [
          " (“What was that restaurant Priya liked?” “Sabor, by the station. You noted it in March, with two exclamation marks.”)",
        ],
      },
    ],
  },
  " ",
  {
    id: "need",
    label: "when you need them",
    more: [
      ", which is often before you’ve thought to ask: start writing about Lisbon and your last trip to Lisbon turns up in the margin",
    ],
  },
  ". Your notes ",
  {
    id: "yours",
    label: "stay yours",
    more: [
      ", which means they’re never used to train anything, they open without a connection, and they’ll leave with you as plain text files the day you ask",
    ],
  },
  ". It’s ",
  {
    id: "free",
    label: "free to begin",
    more: [
      " and stays free until your 501st note, after which it’s $6 a month",
    ],
  },
  ". ",
];

export function phraseIds(parts: Part[]): string[] {
  return parts.flatMap((part) =>
    typeof part === "object"
      ? [part.id, ...phraseIds(part.more)]
      : [],
  );
}
