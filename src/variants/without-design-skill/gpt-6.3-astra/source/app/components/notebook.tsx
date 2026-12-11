"use client";

import Image from "next/image";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { ArrowLeft, Check, Network, Pin, Plus, Search, Trash2 } from "../lucide-icons";
import { Sketch } from "./illustrations";

export type Note = {
  id: string;
  title: string;
  body: string;
  image?: string;
  pinned?: boolean;
  date?: string;
};
export type Screen =
  "notes" | "editor" | "templates" | "pricing" | "tour" | "search" | "graph" | "pinned";

const examples: Note[] = [
  {
    id: "ideas",
    title: "Brain dump",
    body: "A little space for big ideas.\n\n• Start a tiny photo journal\n• Collect colors from my walks\n• Design a postcard for every city\n\n#ideas #travel",
    pinned: true,
  },
  {
    id: "books",
    title: "Reading list",
    body: "Books to get lost in this year.\n\n☐ The Creative Act — Rick Rubin\n☐ A Room of One’s Own — Virginia Woolf\n☐ Just Kids — Patti Smith\n\n#books #ideas",
    pinned: true,
  },
  {
    id: "trip",
    title: "Japan trip",
    body: "Tokyo, Kyoto, and a few quiet days by the sea.\n\nFind a little stationery shop, take the train to Kyoto, and spend a morning sketching in the gardens.\n\n#travel #journal",
    pinned: true,
  },
  {
    id: "habits",
    title: "Morning pages",
    body: "Write for ten minutes before checking my phone. A walk to the bakery, fresh coffee, and a few quiet minutes with my notebook.\n\n#journal #ideas",
  },
  {
    id: "design",
    title: "Design principles",
    body: "Use space to set a rhythm. Make the next step easy to see. Look for inspiration beyond the screen.\n\n#design #ideas",
  },
  {
    id: "studio",
    title: "Studio projects",
    body: "A little zine about our neighborhood. Try a two-color print and a hand-lettered cover.\n\n#design #journal",
  },
];
const templates = [
  {
    title: "Daily reflection",
    body: "One thing I noticed today\n\n\nSomething I’m grateful for\n\n\nWhat I want to remember\n\n\n#journal",
  },
  {
    title: "Project outline",
    body: "The idea\n\n\nWhat success looks like\n\n\nNext steps\n☐ \n☐ \n\n#ideas",
  },
  { title: "Book notes", body: "Title and author\n\n\nFavorite passage\n\n\nIdeas to try\n\n\n#books" },
  {
    title: "Travel plans",
    body: "Destination and dates\n\n\nPlaces to visit\n\n\nPacking list\n☐ \n☐ \n\n#travel",
  },
];
const storageKey = "mimo.notes.v1";
type Notebook = {
  notes: Note[];
  screen: Screen | null;
  open: (screen: Screen | null) => void;
  edit: (note?: Note) => void;
  selected: Note;
  save: (note: Note) => void;
  remove: (id: string) => void;
  failed: boolean;
};

const Context = createContext<Notebook | null>(null);
const blank = { id: "", title: "", body: "" };

export function useBook() {
  const book = useContext(Context);
  if (!book) throw new Error("Missing notebook provider");
  return book;
}

export function NotebookProvider({ children }: { children: ReactNode }) {
  const [notes, setNotes] = useState(examples);
  const [screen, open] = useState<Screen | null>(null);
  const [selected, select] = useState<Note>(blank);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    function load() {
      try {
        const saved = window.localStorage.getItem(storageKey);
        if (saved) setNotes(JSON.parse(saved));
      } catch {
        setFailed(true);
      }
    }
    load();
    window.addEventListener("storage", load);
    return () => window.removeEventListener("storage", load);
  }, []);
  function persist(next: Note[]) {
    setNotes(next);
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(next));
      setFailed(false);
    } catch {
      setFailed(true);
    }
    open("notes");
  }
  function save(note: Note) {
    const updated = {
      ...note,
      title: note.title.trim() || "Untitled",
      id: note.id || crypto.getRandomValues(new Uint32Array(4)).join("-"),
      date: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric" }),
    };
    persist([updated, ...notes.filter((n) => n.id !== note.id)]);
  }
  function edit(note = blank) {
    select(note);
    open("editor");
  }
  return (
    <Context.Provider
      value={{
        notes,
        screen,
        open,
        edit,
        selected,
        save,
        remove: (id) => persist(notes.filter((n) => n.id !== id)),
        failed,
      }}
    >
      {children}
    </Context.Provider>
  );
}

export function Templates() {
  const { edit } = useBook();
  return (
    <>
      <h2>Start with a template</h2>
      <p>Choose a starting point for your next note.</p>
      <div className="template-options">
        {templates.map((t, i) => (
          <button key={t.title} onClick={() => edit({ ...t, id: "" })}>
            <Sketch kind={["daily", "ideas", "books", "trip"][i]} />
            {t.title}
            <Plus size={17} />
          </button>
        ))}
      </div>
    </>
  );
}

export function Editor() {
  const { open, selected, save, remove, notes, edit } = useBook();
  const [draft, setDraft] = useState(selected);
  const [deleting, setDeleting] = useState(false);
  const dirty = selected !== draft;
  const links = relatedNotes(draft, notes);
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        save(draft);
      }}
    >
      <div className="book-tools">
        <button type="button" onClick={() => open("notes")}>
          <ArrowLeft size={16} /> All notes
        </button>
        <button
          type="button"
          aria-pressed={Boolean(draft.pinned)}
          onClick={() => setDraft({ ...draft, pinned: !draft.pinned })}
        >
          <Pin size={15} fill={draft.pinned ? "currentColor" : "none"} />
          {draft.pinned ? "Pinned" : "Pin"}
        </button>
      </div>
      {draft.image && (
        <Image
          className="note-photo"
          src={`/variants/without-design-skill/gpt-6.3-astra/art/${draft.image}.webp`}
          alt={draft.title}
          width={587}
          height={887}
          unoptimized
        />
      )}
      <input
        className="note-title"
        placeholder="Untitled"
        aria-label="Note title"
        value={draft.title}
        onChange={(event) => setDraft({ ...draft, title: event.target.value })}
        autoFocus={!draft.title}
      />
      <textarea
        placeholder="Write a thought… Use #tags to connect notes."
        aria-label="Note text"
        value={draft.body}
        onChange={(event) => setDraft({ ...draft, body: event.target.value })}
        autoFocus={!!draft.title}
      />
      {links.length > 0 && !dirty && (
        <div className="related-notes">
          <Network size={16} />{" "}
          {links.slice(0, 3).map((n) => (
            <button key={n.id} type="button" onClick={() => edit(n)}>
              {n.title}
            </button>
          ))}
        </div>
      )}
      <div className="book-tools save-row">
        {deleting ? (
          <>
            <button type="button" onClick={() => setDeleting(false)}>
              Cancel
            </button>
            <button type="button" className="delete" onClick={() => remove(selected.id)}>
              Confirm deletion
            </button>
          </>
        ) : (
          <>
            {selected.id && (
              <button type="button" aria-label="Delete note" onClick={() => setDeleting(true)}>
                <Trash2 size={18} />
              </button>
            )}
            <button className="solid" disabled={!draft.title.trim() && !draft.body.trim()}>
              <Check size={17} />
              Save note
            </button>
          </>
        )}
      </div>
    </form>
  );
}

function relatedNotes(note: Note, notes: Note[]) {
  const tags = (n: Note) => (n.title + " " + n.body).toLowerCase().match(/#[\p{L}\p{N}_-]+/gu) || [];
  const source = new Set(tags(note));
  return notes.filter((n) => n.id !== note.id && tags(n).some((tag) => source.has(tag)));
}

function Connections() {
  const { notes, edit } = useBook();
  const [center, focus] = useState(notes[0]);
  if (!center) return <p>Add a note with a #tag to begin your map.</p>;
  const links = relatedNotes(center, notes);
  return (
    <>
      <h2>Connections</h2>
      <p>Notes with matching #tags share a link. Choose a note to explore its connections.</p>
      <select
        aria-label="Map center"
        value={center.id}
        onChange={(event) => focus(notes.find((n) => n.id === event.target.value)!)}
      >
        {notes.map((n) => (
          <option value={n.id} key={n.id}>
            {n.title}
          </option>
        ))}
      </select>
      <div className="note-map">
        {links.slice(0, 6).map((n, i) => {
          const angle = (i / Math.min(6, links.length)) * 2 * Math.PI;
          const x = 50 + Math.sin(angle) * 35;
          const y = 50 - Math.cos(angle) * 39;
          return (
            <div key={n.id}>
              <svg aria-hidden>
                <line
                  x1="50%"
                  y1="50%"
                  x2={x + "%"}
                  y2={y + "%"}
                  stroke="#b1a5d7"
                  strokeDasharray="4 3"
                />
              </svg>
              <button onClick={() => focus(n)} style={{ left: x + "%", top: y + "%" }}>
                {n.title}
              </button>
            </div>
          );
        })}
        <button className="center-note" onClick={() => edit(center)}>
          {center.title}
        </button>
      </div>
      <p>
        {links.length} related {links.length === 1 ? "note" : "notes"} · Select the center to edit
      </p>
    </>
  );
}

export function Library() {
  const { notes, open, screen, edit, failed } = useBook();
  const [q, setQ] = useState("");
  const pinned = screen === "pinned";
  const filtered = notes.filter(
    (n) => (!pinned || n.pinned) && (n.title + " " + n.body).toLowerCase().includes(q.toLowerCase()),
  );
  return (
    <>
      <div className="book-tools">
        <button onClick={() => open("notes")} aria-pressed={!pinned && screen !== "graph"}>
          All notes
        </button>
        <button onClick={() => open("pinned")} aria-pressed={pinned}>
          Pinned
        </button>
        <button onClick={() => open("graph")} aria-pressed={screen === "graph"}>
          Graph
        </button>
      </div>
      {screen === "graph" ? (
        <Connections />
      ) : (
        <>
          <div className="book-tools">
            <label className="search-notes">
              <Search size={18} />
              <input
                aria-label="Search notes"
                placeholder="Search notes…"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                autoFocus={screen === "search"}
              />
            </label>
            <button className="solid" onClick={() => edit()}>
              <Plus size={16} />
              New note
            </button>
          </div>
          <div className="note-results">
            {filtered.map((n) => (
              <button key={n.id} onClick={() => edit(n)}>
                <Sketch kind={n.id} />
                <span>
                  <strong>{n.title}</strong>
                  {n.body}
                </span>
                {n.pinned && <Pin size={16} />}
              </button>
            ))}
            {!filtered.length && (
              <p>
                {q
                  ? "No matches. Try a different search."
                  : pinned
                    ? "Pin a note to keep it here."
                    : "Write your first note to get started."}
              </p>
            )}
          </div>
        </>
      )}
      <p className="storage-info">
        {failed
          ? "Browser storage unavailable. Changes only last while this page is open."
          : "Your notes are stored in this browser."}
      </p>
    </>
  );
}
