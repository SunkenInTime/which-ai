"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import Marked from "@/variants/with-taste-skill/opus-5.6/source/components/Marked";
import { ANSWERS, SHARED, ask, linksOf, notesWith, related } from "@/variants/with-taste-skill/opus-5.6/source/lib/engine";
import { downloadMarkdown, useDraft } from "@/variants/with-taste-skill/opus-5.6/source/lib/draft";
import { FIRST_THOUGHT, NOTES, byId, day, month, shortDay } from "@/variants/with-taste-skill/opus-5.6/source/lib/notes";
import s from "./page.module.css";

const SECTIONS = [
  ["top", "What Mull is"],
  ["capture", "Getting a thought in"],
  ["links", "How notes link"],
  ["ask", "Asking a question"],
  ["week", "Notes that come back"],
  ["all", "Every sample note"],
  ["files", "Where notes are kept"],
  ["questions", "Questions"],
  ["start", "Your first note"],
] as const;

export default function App() {
  const [active, setActive] = useState<string>("top");
  const menu = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-35% 0px -60% 0px" },
    );
    SECTIONS.forEach(([id]) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  const links = SECTIONS.map(([id, name]) => (
    <a key={id} href={`#${id}`} aria-current={active === id ? "true" : undefined} onClick={() => { if (menu.current) menu.current.open = false; }}>
      {name}
    </a>
  ));

  return (
    <div className={s.app}>
      <header className={s.side}>
        <a href="#top" className={s.name}>Mull</a>
        <nav className={s.list} aria-label="On this page">{links}</nav>
        <details className={s.menu} ref={menu}>
          <summary>Contents</summary>
          <nav aria-label="Contents">{links}</nav>
        </details>
        <a href="#start" className={s.button}>Start writing</a>
      </header>
      <main className={s.main}>
        <Opening />
        <Capture />
        <Walk />
        <Ask />
        <Week />
        <All />
        <Files />
        <Questions />
        <Start />
      </main>
    </div>
  );
}

/** A textarea whose known words are highlighted as you type. */
function Editor({ value, onChange, label, placeholder, className = "", id }: {
  value: string; onChange: (v: string) => void; label: string; placeholder?: string; className?: string; id?: string;
}) {
  return (
    <div className={`${s.editor} ${className}`}>
      <div aria-hidden="true" className={s.ghost}><Marked text={value} />{"\u200b"}</div>
      <textarea id={id} aria-label={label} placeholder={placeholder} value={value} onChange={(e) => onChange(e.target.value)} spellCheck={false} maxLength={280} />
    </div>
  );
}

function Opening() {
  const [text, setText] = useState(FIRST_THOUGHT);
  const hits = useMemo(() => related(text).slice(0, 4), [text]);
  return (
    <section id="top" className={s.opening}>
      <h1>A second brain for everything you write down</h1>
      <div className={s.sheet}>
        <div className={s.write}>
          <Editor value={text} onChange={setText} label="Write a thought" placeholder="Write a thought. Try “ferry” or “Mum”." />
          <div className={s.writeFoot}>
            <span>Edit this thought and watch the links change.</span>
            <button type="button" onClick={() => setText(text === FIRST_THOUGHT ? "" : FIRST_THOUGHT)}>
              {text === FIRST_THOUGHT ? "Clear the text" : "Bring back the example"}
            </button>
          </div>
        </div>
        <div className={s.linked}>
          <h2>{hits.length ? "Linked for you" : "No links yet"}</h2>
          {hits.length ? (
            <ul>
              {hits.map((h) => (
                <li key={h.note.id}>
                  <time dateTime={h.note.date}>{shortDay(h.note.date)}</time>
                  <p><Marked text={h.note.text} only={h.keys} /></p>
                </li>
              ))}
            </ul>
          ) : (
            <p className={s.empty}>Nothing here matches the sample notes. Mention a person, a place or a thing, like Ines, Lisbon or the boiler.</p>
          )}
        </div>
      </div>
      <p className={s.fine}>A live demo with {NOTES.length} sample notes. What you type stays in this browser.</p>
    </section>
  );
}

const WAYS = [
  { id: "type", name: "Type it", from: "Typed on a phone in a bike shop", note: byId("tyre") },
  { id: "say", name: "Say it", from: "Said out loud in the kitchen", note: byId("noise") },
  { id: "snap", name: "Photograph it", from: "A photo of an old timetable", note: byId("timetable") },
  { id: "clip", name: "Save it from the web", from: "A line picked from an article", note: byId("pascal") },
] as const;
const WAVE = [3, 5, 9, 16, 24, 31, 22, 12, 7, 4, 6, 14, 27, 38, 44, 33, 21, 13, 8, 5, 3, 4, 10, 19, 29, 36, 26, 17, 24, 34, 41, 30, 18, 9, 5, 3, 7, 15, 25, 20, 11, 6, 4, 3];

function Capture() {
  const [way, setWay] = useState<(typeof WAYS)[number]["id"]>("snap");
  const now = WAYS.find((w) => w.id === way)!;
  return (
    <section id="capture" className={s.capture}>
      <h2>Get it in before it’s gone</h2>
      <p className={s.lead}>A thought can arrive as a sentence, a sound or a scrap of paper. They all end up as the same thing: a note you can read.</p>
      <div className={s.ways} role="group" aria-label="Ways to add a note">
        {WAYS.map((w) => (
          <button key={w.id} type="button" aria-pressed={w.id === way} onClick={() => setWay(w.id)}>{w.name}</button>
        ))}
      </div>
      <div className={s.turn} aria-live="polite">
        <figure key={way} className={s.raw}>
          <div className={s.rawBox}>
            {way === "type" && <div className={s.phone}><p>rear bike tyre is 32 mm not 35<i /></p><div className={s.keys} aria-hidden="true">{["qwertyuiop", "asdfghjkl", "zxcvbnm"].map((r) => <span key={r}>{[...r].map((k) => <b key={k}>{k}</b>)}</span>)}</div></div>}
            {way === "say" && (
              <div className={s.voice}>
                <svg viewBox="0 0 440 100" role="img" aria-label="Voice recording, six seconds">{WAVE.map((h, i) => <rect key={i} x={i * 10} y={50 - h} width="6" height={h * 2} rx="3" />)}</svg>
                <p>“the boiler is making that noise again”</p>
              </div>
            )}
            {way === "snap" && (
              <div className={s.photo}>
                <div className={s.table}>
                  <strong>FERRY</strong><em>Summer 1911. Weekdays.</em>
                  <table><thead><tr><th>Leaves town</th><th>Leaves far side</th></tr></thead><tbody>
                    {[["6:40", "7:15"], ["8:30", "9:05"], ["11:00", "11:35"], ["14:20", "14:55"], ["17:45", "18:20"], ["20:40", "21:15"]].map((r) => <tr key={r[0]}><td>{r[0]}</td><td>{r[1]}</td></tr>)}
                  </tbody></table>
                </div>
              </div>
            )}
            {way === "clip" && <blockquote className={s.clip}>…as <mark>Pascal</mark> put it, <mark>rivers are roads that move</mark>, and carry us where we want to go. The towns along them learned to…</blockquote>}
          </div>
          <figcaption>{now.from}</figcaption>
        </figure>
        <div className={s.became}>
          <h3>Becomes this note</h3>
          <p>{now.note.text}</p>
          <span>{day(now.note.date)}. {linksOf(now.note).length ? `Linked to ${linksOf(now.note).length} other ${linksOf(now.note).length === 1 ? "note" : "notes"}.` : "No links needed."}</span>
        </div>
      </div>
    </section>
  );
}

function Walk() {
  const [trail, setTrail] = useState<string[]>(["timetable"]);
  const middle = useRef<HTMLHeadingElement>(null);
  const note = byId(trail[trail.length - 1]);
  const hits = linksOf(note);
  const shared = [...new Set(hits.flatMap((h) => h.keys))];
  const before = hits.filter((h) => h.note.date < note.date).slice(0, 3);
  const after = hits.filter((h) => h.note.date > note.date).slice(0, 3);
  const go = (next: string[]) => {
    setTrail(next);
    requestAnimationFrame(() => middle.current?.focus({ preventScroll: true }));
  };
  const column = (list: typeof hits, empty: string) =>
    list.length ? (
      <ul>
        {list.map((h) => (
          <li key={h.note.id}>
            <button type="button" onClick={() => go([...trail, h.note.id])}>
              <time dateTime={h.note.date}>{shortDay(h.note.date)}</time>
              <span><Marked text={h.note.text} only={h.keys} /></span>
            </button>
          </li>
        ))}
      </ul>
    ) : <p className={s.none}>{empty}</p>;
  return (
    <section id="links" className={s.walk}>
      <h2>Follow one note to the next</h2>
      <p className={s.lead}>Two notes that mention the same person, place or thing are linked both ways. Pick one to step into it.</p>
      <div className={s.steps}>
        <div className={s.before}><h3>Written before</h3>{column(before, "Nothing earlier shares a word with this note.")}</div>
        <div className={s.current}>
          <h3 ref={middle} tabIndex={-1} key={note.id}><Marked text={note.text} only={shared} /></h3>
          <p>{day(note.date)}</p>
          <button type="button" className={s.back} disabled={trail.length < 2} onClick={() => go(trail.slice(0, -1))}>
            {trail.length < 2 ? "You start here" : "Go back a note"}
          </button>
        </div>
        <div className={s.after}><h3>Written after</h3>{column(after, "Nothing later shares a word with this note.")}</div>
      </div>
    </section>
  );
}

function Ask() {
  const [draft, setDraft] = useState(ANSWERS[0].question);
  const [asked, setAsked] = useState(ANSWERS[0].question);
  const { answer, hits } = ask(asked);
  const shown = answer ? answer.sources.map((id) => ({ note: byId(id), keys: undefined })) : hits.slice(0, 3);
  return (
    <section id="ask" className={s.ask}>
      <h2>Ask the way you’d ask a friend</h2>
      <form onSubmit={(e) => { e.preventDefault(); if (draft.trim()) setAsked(draft); }}>
        <label htmlFor="q1">Your question</label>
        <input id="q1" value={draft} onChange={(e) => setDraft(e.target.value)} autoComplete="off" maxLength={120} />
        <button type="submit" className={s.button}>Ask Mull</button>
      </form>
      <div className={s.try} role="group" aria-label="Example questions">
        {ANSWERS.map((a) => (
          <button key={a.question} type="button" aria-pressed={asked === a.question} onClick={() => { setDraft(a.question); setAsked(a.question); }}>{a.question}</button>
        ))}
      </div>
      <div className={s.reply} aria-live="polite">
        <p className={s.answer}>
          {answer ? answer.answer : hits.length ? "No written answer in this demo, but these notes come close." : "Nothing in the sample notes matches. Try asking about the ferry, the boiler or Ines."}
        </p>
        {shown.length > 0 && (
          <div className={s.sources}>
            <h3>{answer ? "From your notes" : "Closest notes"}</h3>
            <ul>{shown.map(({ note, keys }) => (
              <li key={note.id}><time dateTime={note.date}>{day(note.date)}</time><p>{keys ? <Marked text={note.text} only={keys} /> : note.text}</p></li>
            ))}</ul>
          </div>
        )}
      </div>
    </section>
  );
}

const WEEK = [
  { d: "Mon 9", what: "Room 2 with Tomasz", at: "10:00", note: "bell" },
  { d: "Tue 10", what: "", at: "", note: "" },
  { d: "Wed 11", what: "Boiler engineer", at: "8:30", note: "valve" },
  { d: "Thu 12", what: "Lunch with Lena", at: "13:00", note: "lena" },
  { d: "Fri 13", what: "Room 2 object due", at: "17:00", note: "touch" },
  { d: "Sat 14", what: "Ines’s birthday", at: "19:30", note: "ines-maps" },
];

function Week() {
  return (
    <section id="week" className={s.week}>
      <h2>The right note on the right day</h2>
      <p className={s.lead}>Mull reads your calendar next to your notes. Before you meet Ines, you see the one about the maps.</p>
      <ol>
        {WEEK.map((w) => (
          <li key={w.d} data-free={w.what ? undefined : ""}>
            <h3>{w.d}</h3>
            {w.what ? (
              <>
                <p className={s.event}><strong>{w.what}</strong><span>{w.at}</span></p>
                <p className={s.returned}>{byId(w.note).text}<time dateTime={byId(w.note).date}>From {day(byId(w.note).date)}</time></p>
              </>
            ) : <p className={s.free}>Nothing planned, so nothing comes up.</p>}
          </li>
        ))}
      </ol>
    </section>
  );
}

function All() {
  const [key, setKey] = useState<string>("timetable");
  const lit = new Set(notesWith(key).map((n) => n.id));
  const months = [...new Set(NOTES.map((n) => month(n.date)))];
  const topic = SHARED.find((t) => t.key === key)!;
  return (
    <section id="all" className={s.all}>
      <h2>No folders. Pick a word instead.</h2>
      <div className={s.topics} role="group" aria-label="Highlight notes about">
        {SHARED.filter((t) => !["market", "remember", "town", "walk", "river"].includes(t.key)).map((t) => (
          <button key={t.key} type="button" aria-pressed={t.key === key} onClick={() => setKey(t.key)}>{t.label}</button>
        ))}
      </div>
      <p className={s.count} aria-live="polite">{lit.size} of {NOTES.length} sample notes mention <strong>{topic.label}</strong>, in these words or close ones.</p>
      <div className={s.months}>
        {months.map((m) => (
          <div key={m}>
            <h3>{m}</h3>
            {NOTES.filter((n) => month(n.date) === m).map((n) => (
              <p key={n.id} data-lit={lit.has(n.id) ? "" : undefined}><Marked text={n.text} only={lit.has(n.id) ? [key] : []} /></p>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

const FILES = ["bell", "ines-maps", "timetable", "valve"] as const;
const fileOf = (id: string) => {
  const n = byId(id);
  const links = linksOf(n).map((h) => `- [[${h.note.date}-${h.note.id}]]`);
  return `---\ndate: ${n.date}\n---\n\n${n.text}\n${links.length ? `\nLinks\n${links.join("\n")}\n` : ""}`;
};

function Files() {
  const [open, setOpen] = useState<string>("bell");
  const n = byId(open);
  return (
    <section id="files" className={s.files}>
      <div className={s.filesText}>
        <h2>Plain files you can open without us</h2>
        <p className={s.lead}>Each note is a Markdown file. Copy the folder, back it up, or read it in any text editor.</p>
        <button type="button" className={s.button} onClick={() => downloadMarkdown(fileOf(open), `${n.date}-${n.id}`)}>Download this note</button>
      </div>
      <div className={s.folder}>
        <div role="group" aria-label="Sample files">
          {FILES.map((id) => <button key={id} type="button" aria-pressed={id === open} onClick={() => setOpen(id)}>{byId(id).date}-{id}.md</button>)}
        </div>
        <pre tabIndex={0} aria-label="File contents">{fileOf(open)}</pre>
      </div>
    </section>
  );
}

const FAQ = [
  ["Do I need folders or tags?", "No. Write the note and leave it. Links come from the words you used, and you can still make a folder if you like them."],
  ["What if a link is wrong?", "Remove it with one click. Mull will not suggest that pair again."],
  ["Can I bring my old notes?", "Yes, if they are text or Markdown files. Drop the folder in and the links appear."],
  ["Does this page send my words anywhere?", "No. The demos run in your browser, and your first note is saved only on this device."],
];

function Questions() {
  return (
    <section id="questions" className={s.questions}>
      <h2>Questions</h2>
      <div>
        {FAQ.map(([q, a], i) => (
          <details key={q} name="faq1" open={i === 0}><summary>{q}</summary><p>{a}</p></details>
        ))}
      </div>
    </section>
  );
}

function Start() {
  const [draft, setDraft] = useDraft();
  const hits = related(draft).length;
  return (
    <section id="start" className={s.start}>
      <h2>What’s on your mind right now?</h2>
      <div className={s.first}>
        <Editor id="first1" value={draft} onChange={setDraft} label="Your first note" placeholder="Write your first note here." />
      </div>
      <div className={s.startFoot}>
        <button type="button" className={s.button} disabled={!draft.trim()} onClick={() => downloadMarkdown(draft)}>Keep this note</button>
        <p aria-live="polite">{draft.trim() ? `Saved in this browser. The button downloads it as Markdown.${hits ? ` It shares a word with ${hits} sample ${hits === 1 ? "note" : "notes"}.` : ""}` : "It saves in this browser as you type."}</p>
      </div>
      <footer className={s.foot}><span>Mull</span><a href="#top">Back to the top</a></footer>
    </section>
  );
}
