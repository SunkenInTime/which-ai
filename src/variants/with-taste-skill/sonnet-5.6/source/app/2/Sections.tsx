"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import { ANSWERS, sourcesOf } from "../_shared/answers";
import {
  NOTES,
  byId,
  linksOf,
  monthOf,
  plain,
  related,
  segments,
  shortDate,
  type Note,
  type Topic,
} from "../_shared/notes";
import { COLOURS, Graph, edgeKey, neighbours, type Edge, type Point } from "./Graph";
import s from "./page.module.css";

const POSITIONS: Record<string, Point> = {
  walking: [520, 330],
  talk: [625, 205],
  calm: [805, 110],
  keepopen: [605, 500],
  sleep: [360, 255],
  commonplace: [775, 485],
  slipbox: [875, 350],
  memex: [815, 240],
  onboarding: [265, 615],
  decision: [365, 510],
  ask: [500, 605],
  pricing: [700, 620],
  bread: [220, 165],
  kitchen: [110, 280],
  garden: [125, 455],
  lisbon: [430, 90],
};

const BASE_EDGES: Edge[] = [
  ...new Map(
    NOTES.flatMap((n) =>
      linksOf(n).map((to) => [edgeKey(n.id, to), [n.id, to] as Edge] as const),
    ),
  ).values(),
];

type Store = {
  notes: Note[];
  edges: Edge[];
  positions: Record<string, Point>;
  selected: string;
  select: (id: string) => void;
  added: string[];
  toggleLink: (a: string, b: string) => void;
  addNote: (title: string) => void;
};

const Context = createContext<Store | null>(null);
const useMap = () => useContext(Context)!;

export function MapProvider({ children }: { children: ReactNode }) {
  const [selected, select] = useState("walking");
  const [extraNotes, setExtraNotes] = useState<Note[]>([]);
  const [extraEdges, setExtraEdges] = useState<Edge[]>([]);

  const value = useMemo<Store>(() => {
    const positions = { ...POSITIONS };
    extraNotes.forEach((n, i) => {
      positions[n.id] = [300 + (i % 4) * 150, 400 - Math.floor(i / 4) * 70];
    });
    return {
      notes: [...NOTES, ...extraNotes],
      edges: [...BASE_EDGES, ...extraEdges],
      positions,
      selected,
      select,
      added: extraEdges.map(([a, b]) => edgeKey(a, b)),
      toggleLink: (a, b) =>
        setExtraEdges((all) =>
          all.some(([x, y]) => edgeKey(x, y) === edgeKey(a, b))
            ? all.filter(([x, y]) => edgeKey(x, y) !== edgeKey(a, b))
            : [...all, [a, b]],
        ),
      addNote: (title) => {
        const id = `mine-${extraNotes.length + 1}`;
        setExtraNotes((all) => [
          ...all,
          { id, title, body: "", topic: "Writing", date: new Date().toISOString().slice(0, 10) },
        ]);
        select(id);
      },
    };
  }, [selected, extraNotes, extraEdges]);

  return <Context.Provider value={value}>{children}</Context.Provider>;
}

export function Hero() {
  const { notes, edges, positions, selected, select, toggleLink } = useMap();
  const note = byId(selected, notes)!;
  const linked = neighbours(selected, edges);
  const maybe = linked.length ? [] : related(note.title, notes.filter((n) => n.id !== note.id), 2);

  return (
    <section className={s.hero} id="map">
      <div className={s.intro}>
        <h1>Your notes, drawn as a map</h1>
        <p>Annex links what you write and shows the shape of it.</p>
        <div className={s.card} aria-live="polite">
          <h2>
            <i style={{ background: COLOURS[note.topic] }} />
            {note.title}
          </h2>
          <p>{note.body ? plain(note.body) : "A new note. It has no text yet."}</p>
          <ul aria-label="Linked notes">
            {linked.map((id) => (
              <li key={id}>
                <button type="button" onClick={() => select(id)}>
                  {byId(id, notes)!.title}
                </button>
              </li>
            ))}
            {maybe.map(({ note: other }) => (
              <li key={other.id}>
                <button type="button" onClick={() => toggleLink(note.id, other.id)}>
                  Link to {other.title}
                </button>
              </li>
            ))}
            {!linked.length && !maybe.length && <li>Nothing links here yet.</li>}
          </ul>
        </div>
      </div>
      <figure className={s.stage}>
        <Graph
          label="Map of sample notes. Choose a dot to read it."
          notes={notes}
          edges={edges}
          positions={positions}
          selected={selected}
          onSelect={select}
        />
        <figcaption>
          <span>Press a dot to read it. Drag to pull its neighbours.</span>
          {(Object.keys(COLOURS) as Topic[]).map((t) => (
            <span key={t} className={s.key}>
              <i style={{ background: COLOURS[t] }} />
              {t}
            </span>
          ))}
        </figcaption>
        <label className={s.picker}>
          <span>Or pick a note by name</span>
          <select value={selected} onChange={(e) => select(e.target.value)}>
            {notes.map((n) => (
              <option key={n.id} value={n.id}>
                {n.title}
              </option>
            ))}
          </select>
        </label>
      </figure>
    </section>
  );
}

function shortestPath(from: string, to: string, edges: Edge[]) {
  const came = new Map<string, string | null>([[from, null]]);
  const queue = [from];
  while (queue.length) {
    const id = queue.shift()!;
    if (id === to) {
      const path = [id];
      while (came.get(path[0])) path.unshift(came.get(path[0])!);
      return path;
    }
    for (const n of neighbours(id, edges)) {
      if (came.has(n)) continue;
      came.set(n, id);
      queue.push(n);
    }
  }
  return null;
}

export function Paths() {
  const { notes, edges, positions } = useMap();
  const [from, setFrom] = useState("bread");
  const [to, setTo] = useState("memex");
  const path = shortestPath(from, to, edges);
  const pathEdges = path?.slice(1).map((id, i) => edgeKey(path[i], id)) ?? [];

  const picker = (label: string, value: string, set: (v: string) => void) => (
    <label>
      <span>{label}</span>
      <select value={value} onChange={(e) => set(e.target.value)}>
        {notes.map((n) => (
          <option key={n.id} value={n.id}>
            {n.title}
          </option>
        ))}
      </select>
    </label>
  );

  return (
    <div className={s.paths}>
      <div>
        <div className={s.pickers}>
          {picker("From", from, setFrom)}
          {picker("To", to, setTo)}
        </div>
        <div aria-live="polite">
          {path ? (
            <ol className={s.chain}>
              {path.map((id) => {
                const n = byId(id, notes)!;
                return (
                  <li key={id}>
                    <i style={{ background: COLOURS[n.topic] }} />
                    {n.title}
                  </li>
                );
              })}
            </ol>
          ) : (
            <p className={s.none}>
              No trail yet. One of these notes is on its own, so link it to something first.
            </p>
          )}
        </div>
      </div>
      <Graph
        className={s.quiet}
        label={
          path
            ? `Trail: ${path.map((id) => byId(id, notes)!.title).join(", then ")}`
            : "No trail between these notes"
        }
        notes={notes}
        edges={edges}
        positions={positions}
        lit={path ?? [from, to]}
        litEdges={pathEdges}
      />
    </div>
  );
}

/** Notes that name another note's title without linking to it. */
const MENTIONS = NOTES.flatMap((a) =>
  NOTES.filter((b) => {
    if (a.id === b.id || linksOf(a).includes(b.id) || linksOf(b).includes(a.id)) return false;
    return plain(a.body).toLowerCase().includes(b.title.toLowerCase());
  }).map((b) => ({ a, b })),
);

export function Suggestions() {
  const { added, toggleLink } = useMap();
  return (
    <ul className={s.mentions}>
      {MENTIONS.map(({ a, b }) => {
        const on = added.includes(edgeKey(a.id, b.id));
        const text = plain(a.body);
        const start = text.toLowerCase().indexOf(b.title.toLowerCase());
        const end = start + b.title.length;
        return (
          <li key={a.id + b.id} data-on={on}>
            <div>
              <h3>{a.title}</h3>
              <p>
                {text.slice(0, start)}
                <mark>{text.slice(start, end)}</mark>
                {text.slice(end)}
              </p>
            </div>
            <svg viewBox="0 0 120 20" aria-hidden="true">
              <line x1="10" y1="10" x2="110" y2="10" />
              <circle cx="10" cy="10" r="8" fill={COLOURS[a.topic]} />
              <circle cx="110" cy="10" r="8" fill={COLOURS[b.topic]} />
            </svg>
            <div className={s.target}>
              <h3>{b.title}</h3>
              <button type="button" aria-pressed={on} onClick={() => toggleLink(a.id, b.id)}>
                {on ? "Unlink" : "Link them"}
              </button>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

const MONTH_NAMES = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

export function Timeline() {
  const { edges, positions } = useMap();
  const [month, setMonth] = useState(12);
  const [playing, setPlaying] = useState(false);
  const visible = new Set(NOTES.filter((n) => monthOf(n.date) <= month).map((n) => n.id));
  const links = edges.filter(([a, b]) => visible.has(a) && visible.has(b)).length;

  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(() => {
      if (month >= 12) setPlaying(false);
      else setMonth(month + 1);
    }, 700);
    return () => clearTimeout(t);
  }, [playing, month]);

  return (
    <div className={s.timeline}>
      <div className={s.scrub}>
        <button
          type="button"
          onClick={() => {
            if (!playing && month === 12) setMonth(2);
            setPlaying(!playing);
          }}
        >
          {playing ? "Pause" : "Play the year"}
        </button>
        <input
          type="range"
          min={2}
          max={12}
          value={month}
          aria-label="Show notes written up to"
          aria-valuetext={MONTH_NAMES[month - 1]}
          onChange={(e) => {
            setPlaying(false);
            setMonth(Number(e.target.value));
          }}
        />
        <output aria-live={playing ? "off" : "polite"}>
          <strong>{MONTH_NAMES[month - 1]}</strong>
          {visible.size} notes, {links} {links === 1 ? "link" : "links"}
        </output>
      </div>
      <Graph
        label={`Map as it stood at the end of ${MONTH_NAMES[month - 1]}`}
        notes={NOTES}
        edges={edges}
        positions={positions}
        visible={visible}
      />
    </div>
  );
}

export function Hubs() {
  const { notes, edges, select } = useMap();
  const top = notes
    .map((n) => ({ note: n, count: neighbours(n.id, edges).length }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 6);
  const max = top[0].count;
  return (
    <ul className={s.hubs}>
      {top.map(({ note, count }) => (
        <li key={note.id}>
          <a href="#map" onClick={() => select(note.id)}>
            {note.title}
          </a>
          <span>
            <i style={{ width: `${(count / max) * 100}%`, background: COLOURS[note.topic] }} />
          </span>
          <b>{count} links</b>
        </li>
      ))}
    </ul>
  );
}

export function AskMap() {
  const { notes, edges, positions } = useMap();
  const [at, setAt] = useState(1);
  const answer = ANSWERS[at];
  const sources = sourcesOf(answer);
  return (
    <div className={s.askMap}>
      <div>
        <div className={s.questions} role="group" aria-label="Sample questions">
          {ANSWERS.map((a, i) => (
            <button key={a.question} type="button" aria-pressed={i === at} onClick={() => setAt(i)}>
              {a.question}
            </button>
          ))}
        </div>
        <div className={s.reply} aria-live="polite">
          <p>{answer.parts.map((p) => p.text).join(" ")}</p>
          <ul>
            {sources.map((id) => {
              const n = byId(id)!;
              return (
                <li key={id}>
                  <i style={{ background: COLOURS[n.topic] }} />
                  {n.title}, {shortDate(n.date)}
                </li>
              );
            })}
          </ul>
          <small>Scripted demo with sample answers.</small>
        </div>
      </div>
      <Graph
        label={`Notes used for the answer: ${sources.map((id) => byId(id)!.title).join(", ")}`}
        notes={notes}
        edges={edges}
        positions={positions}
        lit={sources}
      />
    </div>
  );
}

export function PlainText() {
  const note = byId("bread")!;
  return (
    <div className={s.plain}>
      <pre>
        <span># {note.title}</span>
        {"\n\n"}
        {segments(note.body).map((seg, i) =>
          seg.link ? <mark key={i}>[[{seg.text}]]</mark> : <span key={i}>{seg.text}</span>,
        )}
      </pre>
      <svg viewBox="0 0 400 260" role="img" aria-label="Sunday bread linked to Kitchen log and to Sleep and memory">
        <line x1="90" y1="70" x2="300" y2="190" className={s.written} />
        <line x1="90" y1="70" x2="320" y2="60" />
        <circle cx="90" cy="70" r="20" fill={COLOURS.Home} />
        <circle cx="300" cy="190" r="14" fill={COLOURS.Home} />
        <circle cx="320" cy="60" r="14" fill={COLOURS.Memory} />
        <text x="90" y="118">Sunday bread</text>
        <text x="300" y="230">Kitchen log</text>
        <text x="300" y="102">Sleep and memory</text>
      </svg>
    </div>
  );
}

export function FirstDot() {
  const { addNote } = useMap();
  const [title, setTitle] = useState("");
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    addNote(title.trim());
    setTitle("");
    document.getElementById("map")?.scrollIntoView();
  };
  return (
    <form className={s.first} onSubmit={submit}>
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Name your first note"
        aria-label="Title of a note to add to the demo map"
        maxLength={40}
      />
      <button type="submit">Add to the map</button>
    </form>
  );
}
