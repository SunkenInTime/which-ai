"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import Marked from "@/variants/with-taste-skill/opus-5.6/source/components/Marked";
import { related } from "@/variants/with-taste-skill/opus-5.6/source/lib/engine";
import { downloadMarkdown, useDraft } from "@/variants/with-taste-skill/opus-5.6/source/lib/draft";
import { clamp, ease, mix, seeded, useReducedMotion, useStage } from "@/variants/with-taste-skill/opus-5.6/source/lib/motion";
import { NOTES, TODAY, byId, day, daysBetween } from "@/variants/with-taste-skill/opus-5.6/source/lib/notes";
import s from "./page.module.css";

const AGE = NOTES.map((n) => daysBetween(n.date, TODAY));
const OLDEST = Math.max(...AGE);
/** Each note gets its own bearing, a golden angle from the last, so neighbors in time sit far apart. */
const BEARING = NOTES.map((_, i) => [Math.cos(i * 2.39996 + 0.9), Math.sin(i * 2.39996 + 0.9)]);
const dayAt = (age: number) => day(new Date(Date.parse(`${TODAY}T00:00:00Z`) - age * 86_400_000).toISOString().slice(0, 10));

export default function Fog() {
  return (
    <div className={s.page}>
      <header className={s.top}>
        <a href="#top" className={s.name}>Mull</a>
        <nav aria-label="On this page"><a href="#find">Find a note</a><a href="#start">Start writing</a></nav>
      </header>
      <main id="top">
        <Travel />
        <Forgetting />
        <OneLine />
        <Half />
        <Arcs />
        <Leave />
        <Questions />
        <Start />
      </main>
    </div>
  );
}

function Travel() {
  const track = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const still = useReducedMotion();

  const draw = useCallback((progress: number) => {
    const el = stage.current;
    if (!el) return;
    const p = still ? 0 : progress;
    const W = el.clientWidth, H = el.clientHeight, wide = W > 760;
    const settle = ease(clamp(p / 0.12));
    const vx = W * mix(wide ? 0.68 : 0.52, 0.5, settle), vy = H * mix(wide ? 0.31 : 0.25, 0.45, settle);
    const cam = mix(-24, OLDEST, ease(clamp((p - 0.02) / 0.88)) * 0.35 + clamp((p - 0.02) / 0.88) * 0.65);

    el.querySelectorAll<HTMLElement>("[data-far]").forEach((note, i) => {
      const depth = AGE[i] - cam;
      const last = AGE[i] === OLDEST;
      if (depth < -9 && !last) {
        note.style.visibility = "hidden";
        return;
      }
      const scale = 46 / Math.max(14, 46 + depth);
      const [bx, by] = last ? [0, 0] : BEARING[i];
      const x = vx + bx * W * (wide ? 0.3 : 0.24) * scale;
      const y = vy + by * H * mix(wide ? 0.3 : 0.24, 0.32, settle) * scale;
      const near = last ? 1 : clamp((depth + 9) / 9) * (1 - clamp((p - 0.88) / 0.06));
      const seen = Math.exp(-Math.max(0, depth) / 46) * near;
      note.style.visibility = seen < 0.045 ? "hidden" : "visible";
      note.style.opacity = seen.toFixed(3);
      note.style.zIndex = String(100 + i);
      note.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) translate(-50%, -50%) scale(${scale.toFixed(4)})`;
    });

    const gone = clamp(p / 0.09);
    el.style.setProperty("--gone", gone.toFixed(3));
    el.style.setProperty("--there", clamp((p - 0.88) / 0.08).toFixed(3));
    el.dataset.moving = gone > 0.6 ? "" : "no";
    const out = el.querySelector<HTMLElement>("[data-date]")!;
    const text = dayAt(Math.round(clamp(cam, 0, OLDEST)));
    if (out.textContent !== text) out.textContent = text;
    el.querySelector<HTMLElement>("[data-line]")!.style.transform = `scaleX(${clamp(cam / OLDEST).toFixed(4)})`;
  }, [still]);
  useStage(track, draw);

  return (
    <section className={s.travel} ref={track}>
      <div className={s.stage} ref={stage}>
        <ul className={s.far} aria-label="Sample notes, newest last">
          {NOTES.map((n) => <li key={n.id} data-far="">{n.text}</li>)}
        </ul>
        <div className={s.title}>
          <h1>A second brain for what you’d forget by Thursday</h1>
          <a href="#start" className={s.button}>Start writing</a>
        </div>
        <div className={s.when} aria-hidden="true">
          <span data-date="">{day(TODAY)}</span>
          <i><b data-line="" /></i>
        </div>
        <h2 className={s.there}>Written {OLDEST} days ago. Not a word has faded.</h2>
      </div>
    </section>
  );
}

/* Hermann Ebbinghaus, "Über das Gedächtnis", 1885: share saved when relearning made-up syllables. */
const CURVE: [string, number][] = [["20 minutes", 58], ["1 hour", 44], ["9 hours", 36], ["1 day", 34], ["2 days", 28], ["6 days", 25], ["31 days", 21]];
const SENTENCE = byId("bell").text.split(" ");
/** The order in which words survive: the bell goes last. */
const HOLD = ["bell", "garage.", "Dad", "ferry", "old", "Brass,", "heavier", "still", "has", "looks.", "in", "than", "the", "it"];
const RANK = SENTENCE.map((w, i) => [HOLD.indexOf(w) + (SENTENCE.indexOf(w) === i ? 0 : 20), i]).sort((a, b) => a[0] - b[0]).map(([, i]) => i);

function Forgetting() {
  return (
    <section className={s.curve}>
      <h2>By tomorrow, two thirds of it is gone</h2>
      <p className={s.lead}>In 1885 Hermann Ebbinghaus learned lists of made-up syllables, waited, and measured what was left. Here are his figures, applied to one of our sample notes.</p>
      <ol className={s.rows}>
        {CURVE.map(([time, share]) => {
          const kept = new Set(RANK.slice(0, Math.round((SENTENCE.length * share) / 100)));
          return (
            <li key={time}>
              <span>{time}</span><span>{share}%</span>
              <p aria-hidden="true">{SENTENCE.map((w, i) => <span key={i} data-kept={kept.has(i) ? "" : undefined}>{w} </span>)}</p>
            </li>
          );
        })}
        <li className={s.kept}>
          <span>7 months, written down</span><span>100%</span>
          <p>{byId("bell").text}</p>
        </li>
      </ol>
      <p className={s.fine}>Shares are rounded from Ebbinghaus’s own tables. The fading words show the proportion and were not measured with this sentence.</p>
    </section>
  );
}

const BY_LENGTH = [...NOTES].sort((a, b) => a.text.length - b.text.length);
const WORDS = NOTES.map((n) => n.text.split(/\s+/).length);
const MEAN = Math.round(WORDS.reduce((a, b) => a + b, 0) / WORDS.length);

function OneLine() {
  return (
    <section className={s.one}>
      <ol aria-label="Sample notes, shortest first">{BY_LENGTH.map((n) => <li key={n.id}>{n.text}</li>)}</ol>
      <div>
        <h2>One line is enough</h2>
        <p className={s.lead}>The sample notes are {MEAN} words long on average. No title, no folder, no tidy ending. Write the line and go back to your day.</p>
      </div>
    </section>
  );
}

const HALVES = ["Something about a boat", "It was too quiet", "What did Ines have?", "The flea market"];

function Half() {
  const [query, setQuery] = useState(HALVES[0]);
  const hits = related(query).slice(0, 3);
  return (
    <section id="find" className={s.half}>
      <div className={s.lamp}>
        <h2>Half a memory is enough to find it</h2>
        <label htmlFor="q4">Say what you still know</label>
        <input id="q4" value={query} onChange={(e) => setQuery(e.target.value)} autoComplete="off" maxLength={70} />
        <div role="group" aria-label="Half memories to try">
          {HALVES.map((h) => <button key={h} type="button" aria-pressed={h === query} onClick={() => setQuery(h)}>{h}</button>)}
        </div>
      </div>
      <div className={s.murk}>
        <ul aria-hidden="true">
          {NOTES.map((n, i) => (
            <li key={n.id} data-hit={hits.some((h) => h.note.id === n.id) ? "" : undefined} style={{ left: `${(4 + seeded(i + 5) * 78).toFixed(2)}%`, top: `${((i * 100) / NOTES.length).toFixed(2)}%`, fontSize: `${(0.72 + seeded(i + 60) * 0.5).toFixed(3)}rem`, opacity: (0.1 + seeded(i + 60) * 0.2).toFixed(3) }}>{n.text}</li>
          ))}
        </ul>
        <div aria-live="polite">
          {hits.length ? hits.map((h, i) => (
            <p key={`${h.note.id}-${query}`} style={{ animationDelay: `${i * 90}ms` }}>
              <Marked text={h.note.text} only={h.keys} />
              <time dateTime={h.note.date}>{day(h.note.date)}</time>
            </p>
          )) : <p>{query.trim() ? "Nothing in the sample notes is close to that. Try a person, a place or a sound." : "Type anything you remember."}</p>}
        </div>
      </div>
    </section>
  );
}

const RETURNS = [
  { id: "lisbon", back: "2026-07-01", why: "You found a second flea market." },
  { id: "hear", back: "2026-09-15", why: "You wrote that Room 2 was too quiet." },
  { id: "valve", back: "2026-10-21", why: "You wrote that the boiler was noisy again." },
  { id: "ines-maps", back: "2026-11-07", why: "Ines’s birthday was a week away." },
  { id: "bell", back: "2026-11-09", why: "You asked about the old ferry." },
];
const YEAR = ["Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov"];

function Arcs() {
  const [at, setAt] = useState(3);
  const box = useRef<HTMLDivElement>(null);
  const [w, setW] = useState(1100);
  useEffect(() => {
    const ro = new ResizeObserver(([e]) => setW(e.contentRect.width));
    ro.observe(box.current!);
    return () => ro.disconnect();
  }, []);
  const h = Math.min(420, Math.max(210, w * 0.36));
  const x = (iso: string) => 6 + (daysBetween("2026-03-01", iso) / 274) * (w - 12);
  const now = RETURNS[at];
  return (
    <section className={s.arcs}>
      <h2>Then, months later, it walks back in</h2>
      <p className={s.lead}>You don’t have to remember to look. When something you write or plan touches an old note, Mull brings the old note to you.</p>
      <div className={s.year} ref={box}>
        <svg width={w} height={h + 44} viewBox={`0 0 ${w} ${h + 44}`} aria-hidden="true">
          {RETURNS.map((r, i) => {
            const a = x(byId(r.id).date), b = x(r.back), top = h - ((b - a) / w) * h * 1.12;
            return (
              <g key={r.id} data-on={i === at ? "" : undefined} onClick={() => setAt(i)}>
                <path className={s.hit} d={`M${a} ${h}C${a} ${top} ${b} ${top} ${b} ${h}`} />
                <path d={`M${a} ${h}C${a} ${top} ${b} ${top} ${b} ${h}`} />
                <circle cx={a} cy={h} r="5" /><circle cx={b} cy={h} r="8" />
              </g>
            );
          })}
          {YEAR.map((m, i) => <text key={m} x={x(`2026-${String(i + 3).padStart(2, "0")}-01`)} y={h + 36}>{w < 560 ? m[0] : m}</text>)}
        </svg>
      </div>
      <div className={s.story}>
        <ul>
          {RETURNS.map((r, i) => (
            <li key={r.id}><button type="button" aria-pressed={i === at} onClick={() => setAt(i)}>{day(byId(r.id).date)} to {day(r.back)}</button></li>
          ))}
        </ul>
        <div aria-live="polite">
          <blockquote key={now.id}>{byId(now.id).text}</blockquote>
          <p>Written on {day(byId(now.id).date)}. Back on {day(now.back)}, {daysBetween(byId(now.id).date, now.back)} days later. {now.why}</p>
        </div>
      </div>
    </section>
  );
}

function Leave() {
  return (
    <section className={s.leave}>
      <h2>If you leave, your notes come with you. They are plain text files, and any editor can open them.</h2>
      <button type="button" className={s.quiet} onClick={() => downloadMarkdown(NOTES.map((n) => `## ${n.date}\n\n${n.text}`).join("\n\n"), "sample-notes")}>Download the sample notes</button>
    </section>
  );
}

const FAQ = [
  ["Isn’t this just search?", "Search needs the right word. Mull also knows that a boat, a crossing and a ferry are the same thing."],
  ["Will it nag me?", "No. An old note comes back when a new note or a plan touches it, and at no other time."],
  ["Can I bring notes from years ago?", "Yes, as text or Markdown files. They keep their dates, so they land in the right part of the fog."],
  ["What happens to what I type here?", "It stays in your browser. This page is a demo and has no server."],
];

function Questions() {
  return (
    <section className={s.questions}>
      <h2>Before you start</h2>
      <dl>{FAQ.map(([q, a]) => <div key={q}><dt>{q}</dt><dd>{a}</dd></div>)}</dl>
    </section>
  );
}

function Start() {
  const [draft, setDraft] = useDraft();
  const [away, setAway] = useState(false);
  const input = useRef<HTMLTextAreaElement>(null);
  const ready = draft.trim().length > 0;
  const bring = () => {
    setAway(false);
    requestAnimationFrame(() => input.current?.focus({ preventScroll: true }));
  };
  return (
    <section id="start" className={s.start} data-away={away ? "" : undefined}>
      <h2>Write it down. Let it go.</h2>
      <form onSubmit={(e) => { e.preventDefault(); if (away) bring(); else if (ready) setAway(true); }}>
        <textarea ref={input} aria-label="Your first note" value={draft} readOnly={away} onChange={(e) => setDraft(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); if (ready) setAway(true); } }} placeholder="Something you want to keep" maxLength={140} rows={2} spellCheck={false} />
        <div>
          <button type="submit" className={s.button} disabled={!ready}>{away ? "Bring it back" : "Let it go"}</button>
          <button type="button" className={s.quiet} disabled={!ready} onClick={() => downloadMarkdown(draft)}>Download it</button>
        </div>
      </form>
      <p aria-live="polite">{away ? "It’s out there, and it will be there when you need it. Saved in this browser." : ready ? "Saved in this browser as you type." : "It saves in this browser as you type."}</p>
      <footer><span>Mull</span><a href="#top">Back to today</a></footer>
    </section>
  );
}
