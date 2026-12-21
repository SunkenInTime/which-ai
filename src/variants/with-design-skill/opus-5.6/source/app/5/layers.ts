/**
 * Colours are the ones geologists use for these periods on the International
 * Chronostratigraphic Chart, in their real order from the surface down.
 */
export type Find = {
  id: string;
  object: "key" | "goggles" | "teaspoon" | "umbrella" | "shell" | "cup";
  note: string;
  when: string;
  /** Another find that Mull has connected this one to. */
  link?: { to: string; label: string };
};

export type Layer = {
  id: string;
  depth: string;
  color: string;
  ink: string;
  pattern: "gravel" | "sand" | "shale" | "brick" | "wave" | "salt" | "granite";
  /** One entry per line, so the type can be set to an exact measure. */
  title: [string, string];
  /** Width of the longer line in ems, at this layer's font-stretch. */
  ems: number;
  text: string;
  find?: Find;
};

export const layers: Layer[] = [
  {
    id: "today",
    depth: "Today",
    color: "#f9f97f",
    ink: "#000",
    pattern: "gravel",
    title: ["Put it down", "while it’s loose."],
    ems: 5.069,
    text: "Type it, say it, photograph it, forward it. Mull takes a note in whatever state it arrives and never asks where it goes.",
    find: {
      id: "key",
      object: "key",
      note: "Spare key is with Marta at number 9. Not number 7!",
      when: "This morning",
    },
  },
  {
    id: "month",
    depth: "Last month",
    color: "#ffe619",
    ink: "#000",
    pattern: "sand",
    title: ["It settles down", "by itself."],
    ems: 6.308,
    text: "There are no folders to choose and no tags to keep up. Mull reads each note as it lands and works out what it belongs beside, however far down that is.",
    find: {
      id: "goggles",
      object: "goggles",
      note: "Swam a whole length without stopping. Goggles helped.",
      when: "Last month",
      link: { to: "umbrella", label: "Connected to a note three years down" },
    },
  },
  {
    id: "year",
    depth: "A year down",
    color: "#fd9a52",
    ink: "#000",
    pattern: "shale",
    title: ["Old notes", "push back up."],
    ems: 6.752,
    text: "Write about something and what you thought of it before comes to the surface, whether that was last spring or a decade ago.",
    find: {
      id: "teaspoon",
      object: "teaspoon",
      note: "Dad’s dal: “a teaspoon” means the small dented one, not a real teaspoon.",
      when: "A year ago",
    },
  },
  {
    id: "three",
    depth: "Three years down",
    color: "#7fc64e",
    ink: "#000",
    pattern: "brick",
    title: ["Ask, and up", "it comes."],
    ems: 6.661,
    text: "You get an answer in a sentence, along with the whole note it came from, the day you wrote it, and whatever was lying next to it.",
    find: {
      id: "umbrella",
      object: "umbrella",
      note: "Still scared of the deep end. Try lessons when it stops raining?",
      when: "Three years ago",
      link: { to: "goggles", label: "Connected to a note from last month" },
    },
  },
  {
    id: "six",
    depth: "Six years down",
    color: "#34b2c9",
    ink: "#000",
    pattern: "wave",
    title: ["Nobody else", "digs here."],
    ems: 8.238,
    text: "Notes live on your own device first and open without a signal. They’re never sold or used for training, and you can take them all with you as plain text files.",
    find: {
      id: "shell",
      object: "shell",
      note: "Beach with the good clams: Amoreira. Go at low tide, bring cash.",
      when: "Six years ago",
    },
  },
  {
    id: "ten",
    depth: "Ten years down",
    color: "#812b92",
    ink: "#fff",
    pattern: "salt",
    title: ["It’s free until", "it gets deep."],
    ems: 9.917,
    text: "Your first 500 notes cost nothing. After that it’s $6 a month, on iPhone, Android, Mac, Windows and the web.",
    find: {
      id: "cup",
      object: "cup",
      note: "Café that only does breakfast, but all day. Call it “Morning”.",
      when: "Ten years ago",
    },
  },
  {
    id: "start",
    depth: "Bedrock",
    color: "#f04028",
    ink: "#000",
    pattern: "granite",
    title: ["Lay down your", "first layer."],
    ems: 12.192,
    text: "Everything above here started as one line somebody nearly didn’t bother to write.",
  },
];

export const questions: { ask: string; find: string; answer: string; keys: RegExp }[] = [
  {
    ask: "Which beach had the good clams?",
    find: "shell",
    answer: "Amoreira. Go at low tide, and take cash.",
    keys: /beach|clam|sea|amoreira|tide|shell/i,
  },
  {
    ask: "Which teaspoon does Dad mean?",
    find: "teaspoon",
    answer: "The small dented one. It isn’t a real teaspoon.",
    keys: /spoon|dad|dal|recipe/i,
  },
  {
    ask: "What was my café idea?",
    find: "cup",
    answer: "Breakfast only, but all day. You wanted to call it “Morning”.",
    keys: /caf|coffee|breakfast|idea|morning/i,
  },
  {
    ask: "Who has the spare key?",
    find: "key",
    answer: "Marta, at number 9. Not number 7.",
    keys: /key|marta|spare|lock/i,
  },
  {
    ask: "When did I learn to swim?",
    find: "goggles",
    answer: "Last month you swam a whole length. Three years ago you were scared of the deep end.",
    keys: /swim|swam|goggle|pool|length/i,
  },
  {
    ask: "What was I scared of?",
    find: "umbrella",
    answer: "The deep end. You planned lessons for when it stopped raining.",
    keys: /scare|afraid|deep|lesson|rain/i,
  },
];

/** Deterministic wobble for the seam at the top of a layer, in px. */
export function seam(index: number, points = 48): [number, number][] {
  const swell = 10 + index * 5;
  return Array.from({ length: points + 1 }, (_, i) => {
    const t = i / points;
    const y =
      Math.sin(t * Math.PI * (1.6 + index * 0.35) + index * 2.1) * swell +
      Math.sin(t * Math.PI * 7.3 + index * 4.7) * (3 + index) +
      Math.sin(t * Math.PI * 19 + index) * 1.6;
    // Rounded because Node and browsers disagree on the last digits of sin().
    return [Number((t * 100).toFixed(2)), Number(y.toFixed(1))];
  });
}

export const SEAM = 60;
