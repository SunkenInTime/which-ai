export type Entry = {
  id: string;
  /** The word it is filed under. */
  head: string;
  /** Sub-entries with their note numbers, as they'd be set in a book. */
  subs: string[];
  /** Entries it points to. Links are treated as running both ways. */
  see: string[];
  note: string;
  date: string;
  /** Set for entries about the app itself. */
  feature?: boolean;
};

const e = (
  id: string,
  head: string,
  subs: string[],
  see: string[],
  date: string,
  note: string,
  feature = false,
): Entry => ({ id, head, subs, see, date, note, feature });

export const ENTRIES: Entry[] = [
  e("allergies", "allergies", ["Priya’s, 14", "mine, to Gareth, 89"], ["walnuts"], "14 March", "Priya can’t have walnuts. Pecans are fine."),
  e("arguments", "arguments", ["I was right about, 2", "I was wrong about, 3–61"], [], "Various", "Mull keeps both kinds. It won’t tell anyone the ratio."),
  e("asking", "asking Mull", ["in your own words, 1", "answers to, with sources, 1"], ["mull"], "Note 1", "Ask the way you’d ask a friend who was there. It answers from your notes, and shows you which ones.", true),

  e("birthdays", "birthdays", ["forgotten, none since 2024", "Mum’s, 140"], ["pot"], "12 May", "Mum’s birthday. She says she doesn’t want anything. See enamel pot."),
  e("boiler", "boiler", ["noise it makes, 209", "man who fixed it, 210"], ["marek"], "17 October", "It goes tock, tock, then a sort of sigh. Did the same last winter."),
  e("books", "books", ["lent, 88", "returned, none"], ["tom"], "21 December", "Lent Tom The Dispossessed. He said a week."),
  e("brain", "brain", ["first, limits of, 1", "second, see Mull"], ["mull"], "Note 1", "The first one is for having ideas. It was never much good at keeping them.", true),

  e("cake", "cake, olive oil", ["ten minutes less, 131", "contains no nuts, 131"], ["dinner", "walnuts", "grandad"], "6 May", "Grandad’s recipe. Take it out ten minutes before it says."),
  e("capture", "capture", ["by typing, 1", "by talking, 1", "by photograph, 1", "by forwarded email, 1"], ["mull"], "Note 1", "However it arrives, it gets read, numbered and indexed. You don’t give it a title.", true),
  e("chair", "chair, from market", ["width of (74 cm), 230", "fits, 231"], ["window", "grey"], "Sunday", "Yellow, a bit scuffed, 74 cm across. They’re holding it till Saturday."),
  e("coffee", "coffee", ["after four o’clock, 97"], ["sleep"], "19 November", "Coffee at four, awake at two. Third time I’ve written this down."),

  e("dark", "dark, fear of", ["the keeper’s, 160", "my own, 161"], ["lighthouse"], "3 February", "A lighthouse keeper who’s afraid of the dark. Start there."),
  e("dinner", "dinner, Friday’s", ["who’s coming, 240", "what to cook, 244"], ["priya", "cake", "wine", "tom"], "This week", "Priya and Tom, seven o’clock. Cake for pudding. Find out what that wine was."),

  e("pot", "enamel pot, blue", ["Mum looks at, 139", "Mum looks at again, 139"], ["birthdays"], "9 January", "Mum stopped at the blue enamel pot. Twice."),

  e("files", "files", ["plain Markdown, 1", "yours, 1"], ["mull"], "Note 1", "Every note is a plain text file on your own device. Leave whenever you like and take the folder with you.", true),
  e("foghorn", "foghorn", ["Grandad on, 162", "two notes of, 163"], ["grandad", "lighthouse"], "2021", "“You don’t hear it after a week. You hear it when it stops.”"),
  e("folders", "folders", ["absence of, passim"], ["mull"], "Note 1", "There aren’t any. An entry can sit under as many words as it likes.", true),

  e("gareth", "Gareth", ["what he said in 2019, 89"], ["letting"], "Spring 2019", "This note has been let go."),
  e("grandad", "Grandad", ["night shifts of, 162", "cake tin of, 131"], ["radio"], "2021", "An hour of him talking, recorded in the kitchen. The kettle’s in it too."),
  e("grey", "grey", ["Monday’s, goes green at night, 232", "Thursday’s, 232"], ["window"], "11 December", "Thursday’s grey for the front room. Monday’s goes green when the lamp’s on."),

  e("hills", "hills", ["Lisbon’s, 118", "the ridge, 96"], ["knee", "lisbon"], "4 August", "Stay up the hill next time, so the last walk of the night is down."),

  e("ideas", "ideas", ["at 3 a.m., 97, 101, 160", "that survived breakfast, 160"], ["dark"], "3 February", "One in three. Better than expected."),

  e("keys", "keys, spare", ["behind the meter, 71"], [], "2 June", "Behind the meter. Tell nobody. Tell Priya."),
  e("knee", "knee, left", ["sore, 95, 96", "fine on the flat, 96"], ["hills", "shoes"], "28 November", "Sore again. Ridge route again."),

  e("letting", "letting go", ["of a note, 1", "of Gareth, 89"], ["mull"], "Note 1", "Tell Mull to let a note go and it stops bringing it up. Good for grudges.", true),
  e("lighthouse", "lighthouse story", ["begun, 160", "still going, 171"], ["grandad"], "Since February", "Eleven notes so far. The keeper still hasn’t got a name."),
  e("lisbon", "Lisbon", ["112–19", "tram that wakes the street, 118"], ["wine"], "August", "Eight notes, four photos and a tram ticket."),

  e("marek", "Marek", ["ring before nine, 210"], ["boiler"], "17 October", "Marek fixed the boiler. Ring before nine, he’s up ladders after that."),
  e("mull", "Mull", ["what it is, 1", "who it’s for, 1"], [], "Note 1", "A second brain. You put notes in, and it reads them, joins them up and finds them again.", true),

  e("names", "names, forgotten", ["Tom’s new partner (Ines), 243"], ["tom"], "Tuesday", "INES. One S. You’ve met her twice."),

  e("offline", "offline", ["works, 1"], ["files"], "Note 1", "On a train, in a cellar, up a lighthouse. Your notes are on your device, so nothing has to load.", true),

  e("priya", "Priya", ["14, 240–4"], ["allergies", "walnuts"], "This week", "“Seven is perfect. Can we do anything for pudding?”"),
  e("promises", "promises", ["kept, 6", "outstanding, 1"], ["tom"], "November", "Send Tom the cake recipe. Said I would. Haven’t."),

  e("radio", "radio station", ["night shifts at, 162"], ["lighthouse"], "2021", "Midnight to six, alone, listening to ships. That’s the story, isn’t it?"),

  e("shoes", "shoes, running", ["bought 2 March, 95"], [], "2 March", "New shoes. If the knee still hurts in a month it isn’t the shoes."),
  e("sleep", "sleep", ["lack of, 97"], ["ideas"], "19 November", "Awake from two till four. Had the lighthouse idea, so not a total loss."),

  e("tom", "Tom", ["has my book, 88", "has the car, 243"], [], "Tuesday", "Tom has the car till eight on Friday. He also still has the book."),

  e("walnuts", "walnuts", ["never, 14"], [], "14 March", "Not even in the salad."),
  e("window", "window, front", ["gap beside (80 cm), 229"], [], "30 November", "The gap by the front window is 80 cm. Measure before buying anything."),
  e("wine", "wine", ["the good white (Encruzado), 113"], [], "2 August", "The good white at the harbour was an Encruzado. Photo of the label."),
];

const byId = new Map(ENTRIES.map((entry) => [entry.id, entry]));

/** Every entry joined to this one, in either direction. */
export function related(id: string): string[] {
  const out = new Set(byId.get(id)?.see);
  for (const entry of ENTRIES) if (entry.see.includes(id)) out.add(entry.id);
  return ENTRIES.filter((entry) => out.has(entry.id)).map((entry) => entry.id);
}

export const find = (id: string) => byId.get(id);

/** "chair, from market" reads better as "chair" when something points to it. */
export const short = (entry: Entry) => entry.head.split(",")[0];
