export type Note = {
  id: string;
  title: string;
  body: string;
  favorite?: boolean;
  links: string[];
};

export const samples: Note[] = [
  {
    id: "notice",
    title: "The art of noticing",
    favorite: true,
    body: "The more attention I pay to the little things, the more ideas seem to find me. Maybe creativity starts with looking a little longer.\n\nAn experiment for this week\n\nTake a different route home every day. Photograph one thing I would normally walk past. Write down what made me stop.\n\nOn Sunday, put the five photos side by side. Is there a thread between them?",
    links: ["walks", "reading", "travel", "studio"],
  },
  {
    id: "walks",
    title: "Morning walks",
    body: "What if I took one photograph on every walk? By the end of the year, I’d have an entire book about the little things I usually miss.\n\nMonday — a tiny fern growing out of the old station wall.\nTuesday — the blue of a house number, exactly the same as the front door across the street.",
    links: ["notice", "studio", "journal", "travel"],
  },
  {
    id: "travel",
    title: "Dolomites itinerary",
    body: "Start in Ortisei and give ourselves two full days in the valley.\n\nThings to bring\n• The little film camera and a spare roll\n• A pocket notebook\n• The old trail map from Dad\n\nLeave the last day open for a long walk somewhere we haven’t planned.",
    links: ["notice", "walks"],
  },
  {
    id: "reading",
    title: "Reading list",
    body: "A small stack of books on attention and creativity.\n\n• Ways of Seeing, John Berger\n• The Creative Act, Rick Rubin\n• A Field Guide to Getting Lost, Rebecca Solnit\n\nA question to come back to — what does each author notice first when they enter a room?",
    links: ["notice"],
  },
  {
    id: "studio",
    title: "Project ideas",
    favorite: true,
    body: "A small photo journal about the city before breakfast.\n\nTry pairing the photos with one sentence from my morning notes. Print a test copy on uncoated paper and see how the shadows look.\n\nNext steps\n• Choose five photos\n• Sketch the cover\n• Ask Mia about the letterpress studio",
    links: ["walks", "notice"],
  },
  {
    id: "journal",
    title: "Daily reflections",
    body: "The first warm morning in weeks. I left my phone at home and took the long way back from the bakery.\n\nI want to keep that little stretch of time for myself tomorrow, too.",
    links: ["walks"],
  },
];

export const questions = [
  [
    "What is a second brain?",
    "It’s a collection of notes you can think with. Write down a passing idea, link it to a project or a book, and come back to the whole thread when you need it.",
  ],
  [
    "Where are my notes stored?",
    "Ponder saves notes in this browser on this device. They stay here between visits, but clearing site data will remove them. Use the download button in any note to keep a text copy.",
  ],
  [
    "How do I connect two notes?",
    "Open a note and choose Link note. Select another note from the list. Each one will now show a shortcut back to the other.",
  ],
  [
    "Is Ponder free to use?",
    "Yes. You can write, link, search and download your notes for free, without creating an account.",
  ],
];
