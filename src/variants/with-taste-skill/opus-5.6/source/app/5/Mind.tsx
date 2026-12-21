"use client";
import { useCallback, useRef, useState } from "react";
import Marked from "@/variants/with-taste-skill/opus-5.6/source/components/Marked";
import { ANSWERS, SHARED, linksOf, notesWith, related } from "@/variants/with-taste-skill/opus-5.6/source/lib/engine";
import { downloadMarkdown, useDraft } from "@/variants/with-taste-skill/opus-5.6/source/lib/draft";
import { clamp, ease, mix } from "@/variants/with-taste-skill/opus-5.6/source/lib/motion";
import { NOTES, byId, day } from "@/variants/with-taste-skill/opus-5.6/source/lib/notes";
import Brain, { type Pose } from "./Brain";
import s from "./page.module.css";

export default function Mind() {
  return (
    <div className={s.page}>
      <header className={s.top}>
        <a href="#top" className={s.name}>Mull</a>
        <nav aria-label="On this page"><a href="#both">Ask it</a><a href="#inside">Look inside</a><a href="#start">Start writing</a></nav>
      </header>
      <main id="top">
        <Head />
        <Both />
        <Bell />
        <Busy />
        <Inside />
        <Questions />
        <Start />
      </main>
    </div>
  );
}

const between = (a: Pose, b: Pose, t: number): Pose => ({
  x: mix(a.x, b.x, t), y: mix(a.y, b.y, t), size: mix(a.size, b.size, t), yaw: mix(a.yaw, b.yaw, t), zoom: mix(a.zoom, b.zoom, t),
});

/** One brain, three sections: see it whole, add to it, then read it up close. */
function Head() {
  const area = useRef<HTMLDivElement>(null);
  const [thought, setThought] = useState("");
  const [key, setKey] = useState("ferry");
  const [close, setClose] = useState(false);
  const zone = useRef(false);

  const pose = useCallback((): Pose => {
    const el = area.current;
    const W = innerWidth, H = innerHeight, wide = W > 860;
    const at = el ? clamp(-el.getBoundingClientRect().top / Math.max(1, H), 0, 2) : 0;
    if (at > 1.45 !== zone.current) {
      zone.current = at > 1.45;
      setClose(zone.current);
    }
    const whole: Pose = wide ? { x: 0.755, y: 0.52, size: Math.min(H * 0.9, W * 0.5), yaw: 1.08, zoom: 1 } : { x: 0.52, y: 0.275, size: Math.min(W * 0.9, H * 0.37), yaw: 1.08, zoom: 1 };
    const fed: Pose = wide ? { x: 0.255, y: 0.5, size: Math.min(H * 0.84, W * 0.45), yaw: 2.12, zoom: 1 } : { x: 0.5, y: 0.235, size: Math.min(W * 0.78, H * 0.36), yaw: 2.12, zoom: 1 };
    const near: Pose = wide ? { x: 0.5, y: 0.46, size: Math.min(H, W * 0.6), yaw: 1.5, zoom: 2.9 } : { x: 0.5, y: 0.32, size: W * 1.1, yaw: 1.5, zoom: 2.3 };
    return at < 1 ? between(whole, fed, ease(clamp((at - 0.12) / 0.76))) : between(fed, near, ease(clamp((at - 1.12) / 0.76)));
  }, []);

  const found = notesWith(key);
  const like = related(thought).slice(0, 1)[0];
  return (
    <div className={s.head} ref={area}>
      <div className={s.behind}><div className={s.hold}><Brain pose={pose} extra={close ? "" : thought} lit={close ? key : null} /></div></div>
      <section className={s.opening}>
        <h1>Your second brain is made of what you write</h1>
        <a href="#start" className={s.button}>Start writing</a>
      </section>
      <section className={s.feed}>
        <div>
          <h2>Add a thought and it joins the rest</h2>
          <label htmlFor="t5">A new thought</label>
          <input id="t5" value={thought} onChange={(e) => setThought(e.target.value)} placeholder="Type here" autoComplete="off" maxLength={80} />
          <div className={s.row} role="group" aria-label="Example thoughts">
            {["Find a map for Ines", "Ring the bell in Room 2"].map((t) => <button key={t} type="button" aria-pressed={thought === t} onClick={() => setThought(t)}>{t}</button>)}
          </div>
          <p aria-live="polite">{!thought.trim() ? "Your words will run through the folds in white." : like ? <>It settles next to a note from {day(like.note.date)}: “{like.note.text}”</> : "Nothing like it yet, so it starts a new fold."}</p>
        </div>
      </section>
      <section className={s.closer}>
        <div>
          <h2>Look closer. They’re your own words.</h2>
          <div className={s.row} role="group" aria-label="Light up a word">
            {SHARED.slice(0, 6).map((t) => <button key={t.key} type="button" aria-pressed={key === t.key} onClick={() => setKey(t.key)}>{t.label}</button>)}
          </div>
          <p aria-live="polite">Lit up from {found.length} notes, written between {day(found[0].date)} and {day(found[found.length - 1].date)}.</p>
        </div>
      </section>
    </div>
  );
}

const FIRST: Record<string, string> = {
  "What does Ines like?": "Boats? No, wait. Something flat.",
  "What could go in Room 2?": "A big screen, probably.",
  "Which boiler part do I need?": "The round one.",
  "Where was that shop in Lisbon?": "Up a hill.",
};

function Both() {
  const [q, setQ] = useState(ANSWERS[0].question);
  const a = ANSWERS.find((x) => x.question === q)!;
  return (
    <section id="both" className={s.both}>
      <div className={s.questionsBar}>
        <h2>Ask both of your brains</h2>
        <div className={s.row} role="group" aria-label="Questions">
          {ANSWERS.map((x) => <button key={x.question} type="button" aria-pressed={x.question === q} onClick={() => setQ(x.question)}>{x.question}</button>)}
        </div>
      </div>
      <div className={s.halves} aria-live="polite">
        <div className={s.firstBrain}><h3>Your first brain</h3><p key={q}>{FIRST[q]}</p></div>
        <div className={s.secondBrain}>
          <h3>Your second brain</h3><p key={q}>{a.answer}</p>
          <ul>{a.sources.map((id) => <li key={id}>{day(byId(id).date)}: {byId(id).text}</li>)}</ul>
        </div>
      </div>
    </section>
  );
}

const PATH = [
  { id: "exhibit", head: "You wrote down a problem" },
  { id: "bell", head: "Then something Dad mentioned" },
  { id: "budget", head: "Then a rule" },
  { id: "touch", head: "Then a small thing you noticed" },
];

function Bell() {
  const strip = useRef<HTMLOListElement>(null);
  const move = (by: number) => strip.current?.scrollBy({ left: by * strip.current.clientWidth * 0.6, behavior: "smooth" });
  return (
    <section className={s.bell}>
      <div className={s.bellHead}>
        <h2>How a bell got into Room 2</h2>
        <div className={s.row}><button type="button" onClick={() => move(-1)}>Earlier</button><button type="button" onClick={() => move(1)}>Later</button></div>
      </div>
      <ol ref={strip} tabIndex={0} aria-label="A story from the sample notes, in order">
        {PATH.map((p) => (
          <li key={p.id}>
            <time dateTime={byId(p.id).date}>{day(byId(p.id).date)}</time>
            <h3>{p.head}</h3>
            <p>{byId(p.id).text}</p>
          </li>
        ))}
        <li className={s.end}>
          <time dateTime="2026-11-09">9 November</time>
          <h3>Then you asked one question, and all four came back together</h3>
          <p>The brass ferry bell. No screen, no glass, and anyone can ring it.</p>
        </li>
      </ol>
    </section>
  );
}

function Busy() {
  const topics = SHARED.filter((t) => !["market", "town", "remember", "walk"].includes(t.key)).slice(0, 9);
  const [at, setAt] = useState({ key: "room2", i: 0 });
  const note = notesWith(at.key)[at.i];
  return (
    <section className={s.busy}>
      <div>
        <h2>See what’s been on your mind</h2>
        <p>Each word below is one note. Press it to read that note.</p>
        <blockquote aria-live="polite" key={note.id}><Marked text={note.text} only={[at.key]} /><time dateTime={note.date}>{day(note.date)}</time></blockquote>
      </div>
      <ul>
        {topics.map((t) => (
          <li key={t.key}>
            {notesWith(t.key).map((n, i) => (
              <button key={n.id} type="button" aria-pressed={at.key === t.key && at.i === i} aria-label={`${t.label}, ${day(n.date)}`} onClick={() => setAt({ key: t.key, i })}>{t.label}</button>
            ))}
          </li>
        ))}
      </ul>
    </section>
  );
}

function Inside() {
  const bytes = (t: string) => new TextEncoder().encode(t).length;
  const total = NOTES.reduce((sum, n) => sum + bytes(n.text), 0);
  return (
    <section id="inside" className={s.inside}>
      <div>
        <h2>Open it up and there’s only text</h2>
        <p>No special format to get stuck in. The whole sample brain is {NOTES.length} Markdown files and {total.toLocaleString("en-US")} bytes of writing.</p>
        <button type="button" className={s.button} onClick={() => downloadMarkdown(NOTES.map((n) => `## ${n.date}\n\n${n.text}`).join("\n\n"), "sample-brain")}>Download the sample brain</button>
      </div>
      <table>
        <caption className="sr">Files in the sample brain</caption>
        <thead><tr><th scope="col">File</th><th scope="col">Links</th><th scope="col">Bytes</th></tr></thead>
        <tbody>{NOTES.map((n) => <tr key={n.id}><td>{n.date}-{n.id}.md</td><td>{linksOf(n).length}</td><td>{bytes(n.text)}</td></tr>)}</tbody>
      </table>
    </section>
  );
}

const FAQ = [
  ["Does it think for me?", "No. It remembers for you. Every answer points to a note you wrote, so you can check it."],
  ["What if I write nonsense?", "Go ahead. A note that links to nothing stays out of the way until something does."],
  ["Can I move my old notes in?", "Yes, if they are text or Markdown files. They join the same brain."],
  ["Where do my words go on this page?", "Nowhere. The brain is drawn in your browser, and your first note is saved on this device only."],
];

function Questions() {
  return (
    <section className={s.faq}>
      <h2>Questions your first brain may have</h2>
      <div>{FAQ.map(([q, a], i) => <details key={q} name="faq5" open={i === 0}><summary>{q}</summary><p>{a}</p></details>)}</div>
    </section>
  );
}

function Start() {
  const [draft, setDraft] = useDraft();
  const pose = useCallback((): Pose => {
    const W = innerWidth, H = innerHeight;
    return W > 860 ? { x: 0.785, y: 0.5, size: Math.min(H * 0.86, W * 0.45), yaw: 0.8, zoom: 1 } : { x: 0.5, y: 0.25, size: Math.min(W * 0.82, H * 0.4), yaw: 0.8, zoom: 1 };
  }, []);
  return (
    <section id="start" className={s.start}>
      <div className={s.startBrain}><Brain pose={pose} extra={draft} dark /></div>
      <div className={s.startText}>
        <h2>What will yours be made of?</h2>
        <textarea aria-label="Your first note" value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Write the first line" maxLength={160} rows={3} spellCheck={false} />
        <div>
          <button type="button" className={s.button} disabled={!draft.trim()} onClick={() => downloadMarkdown(draft)}>Keep this note</button>
          <p aria-live="polite">{draft.trim() ? "Saved in this browser. The button downloads it as Markdown." : "It saves in this browser as you type."}</p>
        </div>
        <footer><span>Mull</span><a href="#top">Back to the top</a></footer>
      </div>
    </section>
  );
}
