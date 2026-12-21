export type VaultNote = {
  slug: string;
  path: string;
  body: string;
};

export const NOTES: VaultNote[] = [
  {
    slug: "second-brain",
    path: "ideas/second-brain.md",
    body: `# Second brain
#meta #thinking

A second brain is not storage. It is a place where
old notes can interrupt new ones.

- write atomic notes, see [[spaced-repetition]]
- link first, file never
- review on sundays, see [[weekly-review]]`,
  },
  {
    slug: "spaced-repetition",
    path: "ideas/spaced-repetition.md",
    body: `# Spaced repetition
#memory #learning

Review just before you would forget. Every successful
recall earns a longer interval.

Pairs well with [[sleep-and-recall]].
Trying it on [[japanese]] and on [[onboarding]].`,
  },
  {
    slug: "sleep-and-recall",
    path: "ideas/sleep-and-recall.md",
    body: `# Sleep and recall
#memory #health

Study, sleep, then test. Cramming at 2am trades
tomorrow's memory for tonight's confidence.`,
  },
  {
    slug: "weekly-review",
    path: "meta/weekly-review.md",
    body: `# Weekly review
#meta

- [ ] empty the [[inbox]]
- [ ] link every orphan note
- [ ] pick one idea from [[second-brain]] to grow`,
  },
  {
    slug: "inbox",
    path: "meta/inbox.md",
    body: `# Inbox
#meta

- ask sam about the [[onboarding]] numbers
- oven runs hot, note it in [[sourdough]]
- that paper on attention -> [[attention]]`,
  },
  {
    slug: "onboarding",
    path: "work/onboarding.md",
    body: `# Onboarding redesign
#work #project

New hires lose most of week one. Bring the three things
that matter back in week three.

Method: [[spaced-repetition]]
Owner: [[sam]]`,
  },
  {
    slug: "sam",
    path: "people/sam.md",
    body: `# Sam
#people

Runs platform. Prefers a written doc over a meeting.
Currently pairing on [[onboarding]].`,
  },
  {
    slug: "attention",
    path: "writing/attention.md",
    body: `# Essay: attention
#writing #draft

Attention is a garden, not a spotlight. Whatever you
water grows, weeds included.

See also [[second-brain]].`,
  },
  {
    slug: "japanese",
    path: "learning/japanese.md",
    body: `# Japanese
#learning

20 cards a day. Grammar from reading, not from tables.
Useful for [[kyoto]].`,
  },
  {
    slug: "kyoto",
    path: "travel/kyoto.md",
    body: `# Kyoto
#travel

Book the moss garden ahead. Walk back along the river.
Practice [[japanese]] ordering at the counter.`,
  },
  {
    slug: "sourdough",
    path: "kitchen/sourdough.md",
    body: `# Sourdough
#kitchen

78% hydration. Cold proof overnight.
Stop opening the oven.`,
  },
  {
    slug: "today",
    path: "daily/2026-12-21.md",
    body: `# Monday, 21 December
#daily

- shipped the draft of [[attention]]
- slept badly, recall was worse: [[sleep-and-recall]]
- started the starter again: [[sourdough]]`,
  },
];
