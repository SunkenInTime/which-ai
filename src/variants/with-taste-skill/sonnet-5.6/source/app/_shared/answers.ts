/**
 * Scripted answers for the demo. Only whole sample questions get an answer;
 * anything else is offered the closest note and told it is not an answer.
 */
import { related } from "./notes";

export type Answer = {
  question: string;
  /** Sentences, each with the note it came from. */
  parts: { text: string; source: string }[];
};

export const ANSWERS: Answer[] = [
  {
    question: "Why does my bread come out flat?",
    parts: [
      { text: "The starter was past its peak.", source: "bread" },
      { text: "Your fix was to feed it at 8 pm and bake in the morning.", source: "bread" },
      { text: "You also noted that a cold kitchen slows it by hours.", source: "kitchen" },
    ],
  },
  {
    question: "How should my talk open?",
    parts: [
      { text: "With the kettle story, then the walk.", source: "talk" },
      { text: "That walk is the one where you solved an opening away from your desk.", source: "walking" },
    ],
  },
  {
    question: "What did I decide about pricing?",
    parts: [
      { text: "Two plans confused everyone.", source: "pricing" },
      { text: "You meant to try one plan that can be explained in a sentence.", source: "pricing" },
    ],
  },
  {
    question: "What should I do before bed?",
    parts: [
      { text: "Write down the question, not the answer.", source: "sleep" },
      { text: "Your reason was that memories are replayed during sleep.", source: "sleep" },
    ],
  },
];

/** Extra questions that only the "Ask" design lists. */
const MORE: Answer[] = [
  {
    question: "Where do I solve problems?",
    parts: [
      { text: "Away from the desk.", source: "walking" },
      { text: "You solved an opening on the walk to the station, for the second time that month.", source: "walking" },
    ],
  },
  {
    question: "What did we say about decisions?",
    parts: [
      { text: "That the team writes what changed and never why.", source: "onboarding" },
      { text: "You started a log with one note per decision: what, why and who.", source: "decision" },
    ],
  },
  {
    question: "What did Luhmann do with his cards?",
    parts: [
      { text: "He kept about 90,000 of them, each pointing to others.", source: "slipbox" },
      { text: "Your note says the pointing was the work.", source: "slipbox" },
    ],
  },
];

const norm = (s: string) =>
  s.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();

export type Reply =
  | { kind: "answer"; answer: Answer }
  | { kind: "related"; ids: string[] }
  | { kind: "nothing" };

export function reply(question: string): Reply {
  const hit = [...ANSWERS, ...MORE].find((a) => norm(a.question) === norm(question));
  if (hit) return { kind: "answer", answer: hit };
  const ids = related(question).map((r) => r.note.id);
  return ids.length ? { kind: "related", ids } : { kind: "nothing" };
}

export const sourcesOf = (answer: Answer) => [
  ...new Set(answer.parts.map((p) => p.source)),
];
