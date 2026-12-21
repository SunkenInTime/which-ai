"use client";
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import Marked from "@/variants/with-taste-skill/opus-5.6/source/components/Marked";
import { ANSWERS, SHARED, ask, notesWith, related } from "@/variants/with-taste-skill/opus-5.6/source/lib/engine";
import { downloadMarkdown, useDraft } from "@/variants/with-taste-skill/opus-5.6/source/lib/draft";
import { FIRST_THOUGHT, NOTES, byId, day, shortDay } from "@/variants/with-taste-skill/opus-5.6/source/lib/notes";
import s from "./page.module.css";

/** Text that opens in place. `more` is what a phrase adds when you open it. */
type Fold = { id: string; t: string; from?: string; more: Text };
type Text = (string | Fold)[];

const foldsIn = (text: Text): Fold[] => text.flatMap((x) => (typeof x === "string" ? [] : [x, ...foldsIn(x.more)]));
const read = (text: Text, open: Set<string>): string =>
  text.map((x) => (typeof x === "string" ? x : x.t + (open.has(x.id) ? read(x.more, open) : ""))).join("");

function useFolds(text: Text, start: string[] = []) {
  const [open, setOpen] = useState(() => new Set(start));
  const all = useMemo(() => foldsIn(text), [text]);
  const toggle = (id: string) =>
    setOpen((was) => {
      const now = new Set(was);
      if (now.has(id)) {
        now.delete(id);
        foldsIn(all.find((f) => f.id === id)!.more).forEach((f) => now.delete(f.id));
      } else now.add(id);
      return now;
    });
  return { open, setOpen, toggle, all };
}

/** A real button cannot wrap across lines like the words around it, so this is an inline one. */
function Phrase({ open, onPress, children }: { open: boolean; onPress: () => void; children: string }) {
  return (
    <span role="button" tabIndex={0} className={s.fold} aria-expanded={open} onClick={onPress}
      onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onPress(); } }}>
      {children}
    </span>
  );
}

function Folding({ text, open, toggle }: { text: Text; open: Set<string>; toggle: (id: string) => void }) {
  return text.map((x, i) =>
    typeof x === "string" ? x : (
      <span key={i}>
        <Phrase open={open.has(x.id)} onPress={() => toggle(x.id)}>{x.t}</Phrase>
        {open.has(x.id) && (
          <span className={s.more}>
            <Folding text={x.more} open={open} toggle={toggle} />
            {x.from && <sup className={s.from}>{shortDay(byId(x.from).date)}</sup>}
          </span>
        )}
      </span>
    ),
  );
}

const OFFER: Text = [
  " It keeps ",
  { id: "keep", t: "what you write", more: [", like a name, a plan or the size of a bike tyre"] },
  ", links ",
  { id: "link", t: "what belongs together", more: [", like Ines’s birthday and the old maps she loves,"] },
  " and finds ",
  { id: "find", t: "what you forgot", more: [", even if all you remember is “something about a boat”"] },
  ".",
];

const STORY: Text = [
  "Room 2 needed ",
  { id: "object", from: "exhibit", t: "an object", more: [" that people would remember and ", { id: "touch", from: "touch", t: "could touch", more: [", because what sits behind glass is soon forgotten"] }] },
  ". The answer was ",
  {
    id: "garage", from: "bell", t: "in the garage", more: [": Dad’s ", {
      id: "bell", t: "old ferry bell", more: [", brass, heavier than it looks, from ", {
        id: "boat", from: "ines-ferry", t: "the boat", more: [" that Ines’s whole town set its ", {
          id: "clocks", from: "timetable", t: "clocks by", more: [": six crossings a day, the first at 6:40 and the last at 21:15"],
        }],
      }],
    }],
  },
  ".",
];

const TERMS: Text = [
  "You don’t need ",
  { id: "folders", t: "folders", more: [", because the links come from the words you use, though you can still make one"] },
  ". Your notes are ",
  { id: "files", t: "plain files", more: [", Markdown text that opens in any editor, with or without Mull"] },
  ". You can ",
  { id: "bring", t: "bring your old notes", more: [" by dropping in a folder of text files"] },
  " and ",
  { id: "leave", t: "leave when you like", more: [", taking every note and every link with you"] },
  ". What you type on this page ",
  { id: "here", t: "stays here", more: [", in your own browser, because the demo has no server behind it"] },
  ".",
];

export default function Open() {
  return (
    <div className={s.page}>
      <header className={s.top}>
        <a href="#top" className={s.name}>Mull</a>
        <nav aria-label="On this page"><a href="#links">Links</a><a href="#ask">Questions</a><a href="#index">Index</a></nav>
      </header>
      <main id="top">
        <Offer />
        <Story />
        <Write />
        <Pen />
        <Ask />
        <Return />
        <Index />
        <Terms />
        <Start />
      </main>
    </div>
  );
}

function Offer() {
  const { open, toggle } = useFolds(OFFER);
  return (
    <section className={s.offer}>
      <div className={s.huge} data-open={open.size}>
        <h1>Mull is a second brain.</h1>
        <p><Folding text={OFFER} open={open} toggle={toggle} /></p>
      </div>
      <div className={s.hint}>
        <a href="#start" className={s.solid}>Start writing</a>
        <p>Or press an underlined phrase to open it.</p>
      </div>
    </section>
  );
}

function Story() {
  const { open, setOpen, toggle, all } = useFolds(STORY, ["garage", "bell"]);
  const words = read(STORY, open).trim().split(/\s+/).length;
  const sources = new Set(all.filter((f) => open.has(f.id)).flatMap((f) => f.from ?? []));
  const full = open.size === all.length;
  return (
    <section className={s.story}>
      <h2>Start with one line. Open it until you remember.</h2>
      <div className={s.bar}>
        <p aria-live="polite">{words} words, from {sources.size} {sources.size === 1 ? "note" : "notes"}</p>
        <button type="button" onClick={() => setOpen(full ? new Set() : new Set(all.map((f) => f.id)))}>{full ? "Fold it all up" : "Open everything"}</button>
      </div>
      <p className={s.big}><Folding text={STORY} open={open} toggle={toggle} /></p>
    </section>
  );
}

function Write() {
  const [text, setText] = useState(FIRST_THOUGHT);
  const hits = related(text).slice(0, 5);
  return (
    <section className={s.write}>
      <h2>Keep writing. Mull underlines what you’ve said before.</h2>
      <div className={s.field}>
        <div aria-hidden="true"><Marked text={text} />{"\u200b"}</div>
        <textarea aria-label="Write a thought" value={text} onChange={(e) => setText(e.target.value)} placeholder="Write a thought. Mention Lisbon, Mum or the boiler." spellCheck={false} maxLength={240} />
      </div>
      <div className={s.said} aria-live="polite">
        {hits.length ? (
          <p>{hits.map((h) => <span key={h.note.id}><Marked text={h.note.text} only={h.keys} /><sup className={s.from}>{shortDay(h.note.date)}</sup>{" "}</span>)}</p>
        ) : <p>{text.trim() ? "You haven’t written about this yet. It is a new thread." : "The page is empty."}</p>}
      </div>
      {text !== FIRST_THOUGHT && <button type="button" className={s.reset} onClick={() => setText(FIRST_THOUGHT)}>Bring back the example</button>}
    </section>
  );
}

/* Words circled in pen, and the line that joins them. */
const PENNED = [
  { id: "bell", words: { ferryA: "ferry" } },
  { id: "ines-ferry", words: { inesA: "Ines", ferryB: "ferry", clock: "clocks" } },
  { id: "ines-maps", words: { inesB: "Ines’s" } },
  { id: "timetable", words: { fleaA: "Flea market", table: "timetable" } },
  { id: "lisbon", words: { fleaB: "flea market" } },
] as const;
const JOINS = [["ferryA", "ferryB"], ["inesA", "inesB"], ["clock", "table"], ["fleaA", "fleaB"]] as const;

function splitWords(text: string, words: Record<string, string>) {
  let rest: (string | { id: string; w: string })[] = [text];
  for (const [id, w] of Object.entries(words))
    rest = rest.flatMap((part) => {
      if (typeof part !== "string" || !part.includes(w)) return [part];
      const at = part.indexOf(w);
      return [part.slice(0, at), { id, w }, part.slice(at + w.length)];
    });
  return rest;
}

type Box = { x: number; y: number; w: number; h: number };
const loop = ({ x, y, w, h }: Box) => {
  const cx = x + w / 2, cy = y + h / 2, rx = w / 2 + 11, ry = h / 2 + 3;
  return `M${cx - rx * 0.5} ${cy - ry * 0.95}C${cx + rx * 0.75} ${cy - ry * 1.35} ${cx + rx * 1.3} ${cy + ry * 0.25} ${cx + rx * 0.55} ${cy + ry * 0.9}C${cx - rx * 0.15} ${cy + ry * 1.4} ${cx - rx * 1.25} ${cy + ry * 0.85} ${cx - rx * 1.02} ${cy - ry * 0.1}C${cx - rx * 0.85} ${cy - ry * 0.95} ${cx - rx * 0.1} ${cy - ry * 1.25} ${cx + rx * 0.42} ${cy - ry * 0.98}`;
};
const join = (a: Box, b: Box) => {
  const [p, q] = a.y <= b.y ? [a, b] : [b, a];
  const x1 = p.x + p.w / 2, y1 = p.y + p.h + 5, x2 = q.x + q.w / 2, y2 = q.y - 5;
  const bend = Math.max(36, (y2 - y1) * 0.5);
  return `M${x1} ${y1}C${x1 - 6} ${y1 + bend} ${x2 + 10} ${y2 - bend} ${x2} ${y2}`;
};

function Pen() {
  const area = useRef<HTMLDivElement>(null);
  const [lines, setLines] = useState<string[]>([]);
  const [size, setSize] = useState({ w: 1, h: 1 });
  const [seen, setSeen] = useState(false);
  useLayoutEffect(() => {
    const el = area.current!;
    const measure = () => {
      const base = el.getBoundingClientRect();
      const box = (id: string): Box => {
        const r = el.querySelector(`[data-w="${id}"]`)!.getBoundingClientRect();
        return { x: r.left - base.left, y: r.top - base.top, w: r.width, h: r.height };
      };
      setSize({ w: base.width, h: base.height });
      setLines(JOINS.flatMap(([a, b]) => [loop(box(a)), join(box(a), box(b)), loop(box(b))]));
    };
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    document.fonts.ready.then(measure);
    return () => ro.disconnect();
  }, []);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setSeen(true), { rootMargin: "0px 0px -35% 0px" });
    io.observe(area.current!);
    return () => io.disconnect();
  }, []);
  return (
    <section id="links" className={s.penned}>
      <h2>Same word, same line of thought</h2>
      <p className={s.lead}>Mull circles the people, places and things that turn up twice, then joins them. You never draw a line yourself.</p>
      <div className={s.notes} ref={area}>
        <svg width={size.w} height={size.h} viewBox={`0 0 ${size.w} ${size.h}`} aria-hidden="true" data-seen={seen ? "" : undefined}>
          {lines.map((d, i) => <path key={i} d={d} pathLength={1} style={{ transitionDelay: `${i * 170}ms` }} />)}
        </svg>
        {PENNED.map((p) => (
          <p key={p.id} data-note={p.id}>
            {splitWords(byId(p.id).text, p.words).map((x, i) => typeof x === "string" ? x : <span key={i} data-w={x.id}>{x.w}</span>)}
            <time dateTime={byId(p.id).date}>{day(byId(p.id).date)}</time>
          </p>
        ))}
      </div>
    </section>
  );
}

function Ask() {
  const [open, setOpen] = useState<string | null>(ANSWERS[1].question);
  const [draft, setDraft] = useState("");
  const [own, setOwn] = useState("");
  const result = own ? ask(own) : null;
  return (
    <section id="ask" className={s.ask}>
      <h2>Ask, and the answer opens in place</h2>
      <ul>
        {ANSWERS.map((a) => (
          <li key={a.question}>
            <Phrase open={open === a.question} onPress={() => setOpen(open === a.question ? null : a.question)}>{a.question}</Phrase>
            {open === a.question && <span className={s.more}> {a.answer}{a.sources.map((id) => <sup key={id} className={s.from}>{shortDay(byId(id).date)}</sup>)}</span>}
          </li>
        ))}
        <li>
          <form onSubmit={(e) => { e.preventDefault(); setOwn(draft.trim()); }}>
            <input aria-label="Your own question" placeholder="Or ask your own" value={draft} onChange={(e) => setDraft(e.target.value)} maxLength={100} autoComplete="off" />
            <button type="submit" className={s.solid}>Ask Mull</button>
          </form>
          <div aria-live="polite">
            {result && (
              <span className={s.more}>
                {result.answer ? result.answer.answer : result.hits.length ? (
                  <>The closest note says: {result.hits[0].note.text}<sup className={s.from}>{shortDay(result.hits[0].note.date)}</sup></>
                ) : "None of the sample notes mention that. Try the ferry, the cake or Lena."}
              </span>
            )}
          </div>
        </li>
      </ul>
    </section>
  );
}

const DAYS = [
  { short: "Mon", d: "Monday", what: "you talk to Tomasz about Room 2", note: "bell" },
  { short: "Wed", d: "Wednesday", what: "the boiler engineer comes", note: "valve" },
  { short: "Thu", d: "Thursday", what: "you have lunch with Lena", note: "lena" },
  { short: "Sat", d: "Saturday", what: "Ines turns 40", note: "ines-maps" },
];

function Return() {
  const [at, setAt] = useState(3);
  const d = DAYS[at];
  return (
    <section className={s.back}>
      <h2>It speaks up when it matters</h2>
      <div className={s.days} role="group" aria-label="Pick a day">
        {DAYS.map((x, i) => <button key={x.d} type="button" aria-pressed={i === at} onClick={() => setAt(i)} aria-label={x.d}>{x.short}</button>)}
      </div>
      <div aria-live="polite" className={s.speak}>
        <p>On {d.d} {d.what}, so Mull brings back your note from {day(byId(d.note).date)}:</p>
        <blockquote key={d.note}>{byId(d.note).text}</blockquote>
      </div>
    </section>
  );
}

function Index() {
  const [pick, setPick] = useState({ id: "waiting", key: "timetable" });
  const entries = [...SHARED].filter((e) => !["market", "walk"].includes(e.key)).sort((a, b) => a.label.localeCompare(b.label));
  const note = byId(pick.id);
  return (
    <section id="index" className={s.index}>
      <div className={s.read}>
        <h2>An index that writes itself</h2>
        <div aria-live="polite">
          <p key={note.id}><Marked text={note.text} only={[pick.key]} /></p>
          <time dateTime={note.date}>{day(note.date)}</time>
        </div>
      </div>
      <dl>
        {entries.map((e) => (
          <div key={e.key}>
            <dt>{e.label}</dt>
            {notesWith(e.key).map((n) => (
              <dd key={n.id}>
                <button type="button" aria-pressed={pick.id === n.id && pick.key === e.key} aria-label={`${e.label}, ${day(n.date)}`} onClick={() => setPick({ id: n.id, key: e.key })}>{shortDay(n.date)}</button>
              </dd>
            ))}
          </div>
        ))}
      </dl>
    </section>
  );
}

function Terms() {
  const { open, toggle } = useFolds(TERMS, ["files"]);
  return (
    <section className={s.terms}>
      <h2>The small print, at a size you can read</h2>
      <p className={s.big}><Folding text={TERMS} open={open} toggle={toggle} /></p>
    </section>
  );
}

function Start() {
  const [draft, setDraft] = useDraft();
  const words = draft.trim() ? draft.trim().split(/\s+/).length : 0;
  return (
    <section id="start" className={`${s.write} ${s.start}`}>
      <h2>Your turn. One line is enough.</h2>
      <div className={s.field}>
        <div aria-hidden="true"><Marked text={draft} />{"\u200b"}</div>
        <textarea aria-label="Your first note" value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Today I" spellCheck={false} maxLength={240} />
      </div>
      <div className={s.keep}>
        <button type="button" className={s.solid} disabled={!words} onClick={() => downloadMarkdown(draft)}>Keep this note</button>
        <p aria-live="polite">{words ? `${words} ${words === 1 ? "word" : "words"}, saved in this browser. The button downloads them as a Markdown file.` : "It saves in this browser as you type."}</p>
      </div>
      <footer><span>Mull</span><span>{NOTES.length} sample notes, one fictional person.</span></footer>
    </section>
  );
}
