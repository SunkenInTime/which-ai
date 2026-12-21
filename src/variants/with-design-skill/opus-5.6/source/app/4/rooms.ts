export type RoomId =
  | "hall"
  | "kitchen"
  | "study"
  | "attic"
  | "cellar"
  | "bedroom";

export type Rect = { x: number; y: number; w: number; h: number };

/** What the camera frames for each stop, in the drawing's own units. */
export const wholeHouse: Rect = { x: 0, y: 0, w: 1000, h: 1040 };

export const frames: Record<RoomId, Rect> = {
  hall: { x: 500, y: 556, w: 376, h: 246 },
  kitchen: { x: 124, y: 556, w: 376, h: 246 },
  study: { x: 124, y: 310, w: 376, h: 246 },
  attic: { x: 270, y: 74, w: 460, h: 246 },
  cellar: { x: 262, y: 806, w: 476, h: 184 },
  bedroom: { x: 500, y: 310, w: 376, h: 246 },
};

export const tour: { id: RoomId; name: string; title: string; text: string }[] =
  [
    {
      id: "hall",
      name: "Front hall",
      title: "Leave it at the door.",
      text: "Come in with your hands full. Type it, say it, photograph it or forward it, then get on with your day. Nothing will ask you where it’s supposed to go.",
    },
    {
      id: "kitchen",
      name: "Kitchen",
      title: "Things find their place.",
      text: "Mull reads each note and sets it down beside its relatives. Gran’s soup ends up next to dinner for twelve, and you never had to make a folder called Food.",
    },
    {
      id: "study",
      name: "Study",
      title: "Ask from the doorway.",
      text: "Put the question in your own words. You get an answer made only from your notes, along with the notes themselves, open at the right page.",
    },
    {
      id: "attic",
      name: "Attic",
      title: "Old things come back down.",
      text: "Start writing about something and Mull brings you what you once thought about it, even if that was nine years and three phones ago.",
    },
    {
      id: "cellar",
      name: "Cellar",
      title: "The cellar stays locked.",
      text: "Your notes live on your own device first, so the house stands up without a signal. They’re never sold or used for training, and you can carry the lot out as plain text files.",
    },
  ];
