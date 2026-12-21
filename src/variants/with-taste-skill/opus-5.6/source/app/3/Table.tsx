"use client";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { linksOf, label, related } from "@/variants/with-taste-skill/opus-5.6/source/lib/engine";
import { downloadMarkdown, useDraft } from "@/variants/with-taste-skill/opus-5.6/source/lib/draft";
import { clamp, ease, mix, seeded, useReducedMotion, useStage } from "@/variants/with-taste-skill/opus-5.6/source/lib/motion";
import { NOTES, byId, day, month, shortDay } from "@/variants/with-taste-skill/opus-5.6/source/lib/notes";
import s from "./page.module.css";

/* Paper color stands for the subject, so a sorted table reads at a glance. */
const SUBJECTS = [
  { name: "Room 2", paper: "salmon", ids: ["exhibit", "hear", "budget", "quiet", "touch", "friday"] },
  { name: "The ferry", paper: "sky", ids: ["ines-ferry", "bell", "timetable", "waiting", "book"] },
  { name: "Home", paper: "white", ids: ["valve", "cake", "dentist", "tyre", "noise"] },
  { name: "People", paper: "gold", ids: ["ines-maps", "lena", "party"] },
  { name: "Ideas and places", paper: "mint", ids: ["pascal", "lisbon", "walking", "map"] },
];
const paper = (id: string) => SUBJECTS.find((x) => x.ids.includes(id))!.paper;
const PEOPLE: [string, string[]][] = [
  ["Ines", ["ines-ferry", "ines-maps"]], ["Tomasz", ["budget", "lena", "friday"]], ["Mum", ["cake", "party"]], ["Dad", ["bell"]], ["Pascal", ["pascal"]],
];
const SORTS: Record<string, { name: string; ids: string[] }[]> = {
  subject: SUBJECTS,
  person: [
    ...PEOPLE.map(([name, ids]) => ({ name, ids })),
    { name: "No one named", ids: NOTES.map((n) => n.id).filter((id) => !PEOPLE.some(([, ids]) => ids.includes(id))) },
  ],
  month: [...new Set(NOTES.map((n) => month(n.date)))].map((m) => ({ name: m, ids: NOTES.filter((n) => month(n.date) === m).map((n) => n.id) })),
};

export default function Table() {
  return (
    <div className={s.page}>
      <header className={s.top}>
        <a href="#top" className={s.name}>Mull</a>
        <a href="#start" className={s.button}>Start writing</a>
      </header>
      <main id="top">
        <Heap />
        <Receipt />
        <Dominoes />
        <Drawer />
        <Morning />
        <Box />
        <Questions />
        <Start />
      </main>
    </div>
  );
}

type Spot = { x: number; y: number; r: number };

/** Where each slip lands when the pile is tipped out. Wide screens spill to the right, phones to the top. */
const tipped = (i: number, wide: boolean): Spot => {
  const a = i * 2.39996 + 0.5;
  const d = Math.sqrt((i + 0.6) / NOTES.length);
  const turn = (seeded(i + 3) - 0.5) * 64;
  return wide
    ? { x: 0.79 + 0.255 * d * Math.cos(a), y: 0.5 + 0.5 * d * Math.sin(a), r: turn }
    : { x: 0.52 + 0.46 * d * Math.cos(a), y: 0.265 + 0.2 * d * Math.sin(a), r: turn };
};

function Heap() {
  const track = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [sort, setSort] = useState<keyof typeof SORTS | "tip">("subject");
  const still = useReducedMotion();
  const now = useRef<(Spot & { dx: number; dy: number })[]>([]);
  const held = useRef<{ i: number; x: number; y: number } | null>(null);

  const clock = useRef(0);

  const draw = useCallback((progress: number, time: number) => {
    const el = stage.current;
    if (!el) return;
    const W = el.clientWidth, H = el.clientHeight, wide = W > 760;
    const slips = el.querySelectorAll<HTMLElement>("[data-slip]");
    const w = slips[0].offsetWidth, h = slips[0].offsetHeight;
    const groups = sort === "tip" ? SUBJECTS : SORTS[sort];
    const cols = wide ? (groups.length > 6 ? 5 : groups.length) : 2;
    const rows = Math.ceil(groups.length / cols);
    const padX = wide ? W * 0.046 : 16, top = wide ? 172 : 246, bottom = wide ? 40 : 76;
    const cellW = (W - padX * 2) / cols, cellH = (H - top - bottom) / rows;
    const fit = Math.min(1, (cellW - 14) / w);
    const pull = still ? 1 : 1 - Math.exp(-Math.min(120, time - clock.current) / 85);
    clock.current = time;
    const out = sort === "tip" ? 0 : ease(clamp((progress - 0.14) / 0.62));

    el.style.setProperty("--sorted", String(out));
    el.dataset.sorted = out > 0.5 ? "" : "no";
    el.querySelectorAll<HTMLElement>("[data-group]").forEach((g, k) => {
      const x = padX + (k % cols) * cellW, y = top + Math.floor(k / cols) * cellH;
      g.style.transform = `translate(${x}px, ${y}px)`;
    });
    slips.forEach((slip, i) => {
      const id = NOTES[i].id;
      const k = groups.findIndex((g) => g.ids.includes(id));
      const n = groups[k].ids.indexOf(id);
      const head = wide ? 40 : 28;
      const step = Math.min(h + 8, (cellH - head - h - 6) / Math.max(1, groups[k].ids.length - 1));
      const t = clamp(out * 1.5 - (i / NOTES.length) * 0.5);
      const a = tipped(i, wide);
      const goal = {
        x: mix(a.x * W - w / 2, padX + (k % cols) * cellW - (w * (1 - fit)) / 2, t),
        y: mix(a.y * H - h / 2, top + Math.floor(k / cols) * cellH + head + n * Math.max(8, step), t) - Math.sin(t * Math.PI) * 60,
        r: mix(a.r, 0, t),
      };
      const c = (now.current[i] ??= { ...goal, dx: 0, dy: 0 });
      c.x += (goal.x - c.x) * pull;
      c.y += (goal.y - c.y) * pull;
      c.r += (goal.r - c.r) * pull;
      if (held.current?.i !== i && t > 0.02) {
        c.dx *= 0.84;
        c.dy *= 0.84;
      }
      slip.style.zIndex = held.current?.i === i ? "99" : String(t > 0.5 ? n + 1 : i + 1);
      slip.style.transform = `translate(${(c.x + c.dx).toFixed(1)}px, ${(c.y + c.dy).toFixed(1)}px) rotate(${c.r.toFixed(2)}deg) scale(${mix(1, fit, t).toFixed(4)})`;
    });
  }, [sort, still]);
  useStage(track, draw);

  return (
    <section className={s.heap} ref={track}>
      <div className={s.stage} ref={stage}>
        <div className={s.title}>
          <h1>A second brain that sorts itself</h1>
          <a href="#start" className={s.button}>Start writing</a>
        </div>
        <div className={s.sorting}>
          <h2>Sort it any way you like</h2>
          <div className={s.pick} role="group" aria-label="Sort the slips">
            {(["subject", "person", "month", "tip"] as const).map((k) => (
              <button key={k} type="button" aria-pressed={sort === k} onClick={() => setSort(k)}>{k === "tip" ? "Tip it out again" : `By ${k}`}</button>
            ))}
          </div>
        </div>
        {(sort === "tip" ? [] : SORTS[sort]).map((g) => <h3 key={`${sort}-${g.name}`} data-group="" className={s.group}>{g.name}</h3>)}
        <ul aria-label={`${NOTES.length} sample notes`}>
          {NOTES.map((n, i) => (
            <li
              key={n.id} data-slip="" data-paper={paper(n.id)} className={s.slip}
              style={{ "--x": tipped(i, true).x.toFixed(4), "--y": tipped(i, true).y.toFixed(4), "--mx": tipped(i, false).x.toFixed(4), "--my": tipped(i, false).y.toFixed(4), "--r": `${tipped(i, true).r.toFixed(2)}deg`, zIndex: i + 1 } as CSSProperties}
              onPointerDown={(e) => {
                if (e.pointerType === "touch") return;
                e.currentTarget.setPointerCapture(e.pointerId);
                const c = now.current[i];
                held.current = { i, x: e.clientX - c.dx, y: e.clientY - c.dy };
              }}
              onPointerMove={(e) => {
                const h = held.current;
                if (h?.i !== i) return;
                now.current[i].dx = e.clientX - h.x;
                now.current[i].dy = e.clientY - h.y;
              }}
              onPointerUp={() => { held.current = null; }}
              onPointerCancel={() => { held.current = null; }}
            >
              {n.text}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const LINES: [string, string][] = [["Inner tube, 2", "11.00"], ["Tyre 35 mm, returned", "−24.00"], ["Tyre 32 mm, rear", "26.50"], ["Chain oil", "8.00"], ["Fitting, 20 min", "15.00"]];

function Receipt() {
  const [found, setFound] = useState(false);
  return (
    <section className={s.receipt} data-found={found ? "" : undefined}>
      <div className={s.receiptText}>
        <h2>Toss in the whole receipt. Keep the one line you need.</h2>
        <p>Typed, spoken or photographed, it all goes on the same table. Mull reads it and writes a slip in plain words.</p>
        <button type="button" className={s.button} aria-pressed={found} onClick={() => setFound(!found)}>{found ? "Show the whole receipt" : "Find the useful line"}</button>
        <div aria-live="polite">{found && <p className={s.result} data-paper="white">{byId("tyre").text}</p>}</div>
      </div>
      <div className={s.paperRoll}>
        <strong>Bike shop</strong>
        <span>25 August, 16:52</span>
        <table>
          <tbody>
            {LINES.map(([what, cost], i) => <tr key={what} data-keep={i === 1 || i === 2 ? "" : undefined}><td>{what}</td><td>{cost}</td></tr>)}
            <tr className={s.total}><td>Paid by card</td><td>36.50</td></tr>
          </tbody>
        </table>
        <span>Keep this receipt for returns</span>
      </div>
    </section>
  );
}

function Dominoes() {
  const [chain, setChain] = useState<{ id: string; via: string }[]>([{ id: "bell", via: "" }, { id: "ines-ferry", via: "ferry" }]);
  const end = useRef<HTMLDivElement>(null);
  const last = byId(chain[chain.length - 1].id);
  const options = linksOf(last).filter((h) => !chain.some((c) => c.id === h.note.id)).slice(0, 4);
  const add = (next: typeof chain) => {
    setChain(next);
    requestAnimationFrame(() => end.current?.focus({ preventScroll: true }));
  };
  return (
    <section className={s.dominoes}>
      <h2>Notes join like dominoes</h2>
      <p className={s.lead}>One shared word is enough to lay the next slip. Start in Dad’s garage and see how far you get.</p>
      <ol className={s.chain}>
        {chain.map((c, i) => (
          <li key={c.id} data-paper={paper(c.id)}>
            {c.via && <b>{label(c.via)}</b>}
            <p>{byId(c.id).text}</p>
            <time dateTime={byId(c.id).date}>{day(byId(c.id).date)}</time>
            {i === chain.length - 1 && <span className="sr">Last slip in the chain</span>}
          </li>
        ))}
        <li className={s.next}>
          <div ref={end} tabIndex={-1}>
            <h3>{options.length ? "Lay the next slip" : "The chain ends here"}</h3>
            {options.map((h) => (
              <button key={h.note.id} type="button" data-paper={paper(h.note.id)} onClick={() => add([...chain, { id: h.note.id, via: h.keys[0] }])}>
                <strong>{label(h.keys[0])}</strong> {h.note.text.split(/[.:,]/)[0]}
              </button>
            ))}
            {chain.length > 1 && <button type="button" className={s.undo} onClick={() => add(chain.slice(0, -1))}>Take the last one back</button>}
          </div>
        </li>
      </ol>
      <p className={s.score} aria-live="polite">{chain.length} slips joined, from {day(chain.map((c) => byId(c.id).date).sort()[0])} to {day(chain.map((c) => byId(c.id).date).sort().at(-1)!)}.</p>
    </section>
  );
}

function Drawer() {
  const [query, setQuery] = useState("boat");
  const area = useRef<HTMLDivElement>(null);
  const [{ w, wide }, setSize] = useState({ w: 0, wide: true });
  useEffect(() => {
    const ro = new ResizeObserver(([e]) => setSize({ w: e.contentRect.width, wide: innerWidth > 760 }));
    ro.observe(area.current!);
    return () => ro.disconnect();
  }, []);
  const slipW = wide ? 232 : Math.min(300, w * 0.84);
  const hits = related(query).slice(0, wide ? Math.max(3, Math.min(5, Math.floor(w / 250))) : 3);
  return (
    <section className={s.drawer}>
      <div className={s.search}>
        <h2>Say what you remember</h2>
        <form onSubmit={(e) => e.preventDefault()}>
          <label htmlFor="q3">Word, name or half a thought</label>
          <input id="q3" value={query} onChange={(e) => setQuery(e.target.value)} autoComplete="off" maxLength={60} />
        </form>
        <div className={s.pick} role="group" aria-label="Try a word">
          {["boat", "Ines birthday", "noise", "flea market", "quiet"].map((q) => <button key={q} type="button" aria-pressed={query === q} onClick={() => setQuery(q)}>{q}</button>)}
        </div>
      </div>
      <p className="sr" aria-live="polite">{hits.length ? hits.map((h) => h.note.text).join(" ") : "No slip matches."}</p>
      <div className={s.cabinet} ref={area} aria-hidden="true">
        {!hits.length && <p className={s.nothing}>No slip mentions that. Try a person, a place or a thing.</p>}
        {w > 0 && NOTES.map((n, i) => {
          const at = hits.findIndex((h) => h.note.id === n.id);
          const pitch = (w - slipW) / (NOTES.length - 1);
          const slot = wide ? { x: (w - hits.length * (slipW + 14) + 14) / 2 + at * (slipW + 14), y: 0 } : { x: (w - slipW) / 2, y: at * 128 };
          const rest = { x: i * pitch, y: (wide ? 250 : 420) + (seeded(i) * 26) };
          const p = at >= 0 ? slot : rest;
          return (
            <div key={n.id} data-paper={paper(n.id)} className={s.filed} style={{ width: slipW, zIndex: at >= 0 ? 60 + at : i, transform: `translate(${p.x.toFixed(1)}px, ${p.y.toFixed(1)}px) rotate(${at >= 0 ? 0 : ((seeded(i + 40) - 0.5) * 5).toFixed(2)}deg)` }}>
              <p>{n.text}</p><span>{shortDay(n.date)}</span>
            </div>
          );
        })}
        <div className={s.front}><span>{query.trim() || "All slips"}</span></div>
      </div>
    </section>
  );
}

const MORNINGS = [
  { id: "ines-maps", when: "Saturday 14 November", why: "Dinner at Ines’s tonight" },
  { id: "bell", when: "Monday 16 November", why: "Room 2 opens to visitors" },
  { id: "valve", when: "Tuesday 17 November", why: "The boiler engineer is coming" },
  { id: "party", when: "Wednesday 18 November", why: "You promised to call Mum" },
];

function Morning() {
  const [at, setAt] = useState(0);
  const now = MORNINGS[at % MORNINGS.length];
  return (
    <section className={s.morning}>
      <div className={s.morningText}>
        <h2>Every morning, the right slip on top</h2>
        <div aria-live="polite">
          <p><strong>{now.when}.</strong> {now.why}.</p>
        </div>
        <button type="button" className={s.button} onClick={() => setAt(at + 1)}>Go to the next day</button>
      </div>
      <div className={s.pile}>
        {[2, 1, 0].map((back) => {
          const k = at + back;
          const m = MORNINGS[k % MORNINGS.length];
          return (
            <div key={k} data-paper={paper(m.id)} data-back={back} className={s.top1} aria-hidden={back ? true : undefined}>
              <p>{byId(m.id).text}</p><time dateTime={byId(m.id).date}>Written {day(byId(m.id).date)}</time>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function Box() {
  const all = NOTES.map((n) => `## ${n.date}\n\n${n.text}`).join("\n\n");
  return (
    <section className={s.box}>
      <div>
        <h2>The whole box is yours</h2>
        <p>Every slip is a text file with a date for a name. Copy the folder and you have everything, links included.</p>
        <button type="button" className={s.button} onClick={() => downloadMarkdown(`# Sample notes\n\n${all}`, "sample-notes")}>Download the sample notes</button>
      </div>
      <ul>{NOTES.map((n) => <li key={n.id}><i data-paper={paper(n.id)} />{n.date}-{n.id}.md</li>)}</ul>
    </section>
  );
}

const FAQ = [
  ["Who decides where a slip goes?", "You don’t have to. Mull reads the words and sorts by them. Move a slip yourself and it stays where you put it.", "gold"],
  ["What if it joins the wrong two?", "Pull them apart once. That pair will not be suggested again.", "salmon"],
  ["Can I tip in my old notes?", "Yes, as text or Markdown files. They are sorted with everything else.", "mint"],
  ["Does this page keep what I type?", "Only in your own browser. The table is a demo with sample notes and no server.", "sky"],
];

function Questions() {
  return (
    <section className={s.questions}>
      <h2>Fair questions</h2>
      <div>
        {FAQ.map(([q, a, c], i) => <details key={q} data-paper={c} open={i === 0}><summary>{q}</summary><p>{a}</p></details>)}
      </div>
    </section>
  );
}

function Start() {
  const [draft, setDraft] = useDraft();
  const [tossed, setTossed] = useState(false);
  return (
    <section id="start" className={s.start}>
      <h2>Add your slip to the pile</h2>
      <div className={s.desk}>
        <div className={s.under} aria-hidden="true">
          {NOTES.slice(0, 11).map((n, i) => <i key={n.id} data-paper={paper(n.id)} style={{ transform: `translate(${((seeded(i + 9) - 0.5) * 74).toFixed(1)}%, ${((seeded(i + 21) - 0.5) * 44).toFixed(1)}%) rotate(${((seeded(i + 33) - 0.5) * 34).toFixed(1)}deg)` }} />)}
        </div>
        <textarea aria-label="Your first note" data-tossed={tossed ? "" : undefined} readOnly={tossed} value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Write it here" maxLength={200} spellCheck={false} />
      </div>
      <div className={s.keep}>
        <button type="button" className={s.button} disabled={!draft.trim()} onClick={() => setTossed(!tossed)}>{tossed ? "Pick it up again" : "Toss it on the pile"}</button>
        <button type="button" className={s.plain} disabled={!draft.trim()} onClick={() => downloadMarkdown(draft)}>Download it</button>
      </div>
      <p className={s.status} aria-live="polite">{tossed ? "It’s on the pile, and saved in this browser." : draft.trim() ? "Saved in this browser as you type." : "One line is plenty."}</p>
      <footer><span>Mull</span><a href="#top">Back to the top</a></footer>
    </section>
  );
}
