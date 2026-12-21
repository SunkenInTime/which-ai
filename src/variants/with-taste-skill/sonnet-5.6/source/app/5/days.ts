/** One note, followed through a week. */
export type Day = {
  id: string;
  short: string;
  name: string;
  time: string;
  /** What this day adds to the note. */
  adds: string;
};

export const DAYS: Day[] = [
  {
    id: "monday",
    short: "Mon",
    name: "Monday",
    time: "08:12",
    adds: "kettle story for the talk?",
  },
  {
    id: "tuesday",
    short: "Tue",
    name: "Tuesday",
    time: "13:05",
    adds: "A good tool waits. See [[Calm technology]].",
  },
  {
    id: "wednesday",
    short: "Wed",
    name: "Wednesday",
    time: "10:40",
    adds: "Ana: ask the plain question first. What should a tool wait for?",
  },
  {
    id: "thursday",
    short: "Thu",
    name: "Thursday",
    time: "18:20",
    adds: "Attention. Stay at the edge of it until needed.",
  },
  {
    id: "friday",
    short: "Fri",
    name: "Friday",
    time: "22:40",
    adds: "Sleep on it: when is waiting better than reminding?",
  },
  {
    id: "sunday",
    short: "Sun",
    name: "Sunday",
    time: "09:30",
    adds: "Kettle, then the walk, then the argument. Written.",
  },
  {
    id: "later",
    short: "Later",
    name: "Three weeks later",
    time: "15:15",
    adds: "Found again while writing the onboarding guide.",
  },
];
