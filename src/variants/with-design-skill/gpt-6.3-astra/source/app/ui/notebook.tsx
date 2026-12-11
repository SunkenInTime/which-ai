import { useRef, useState } from "react";
import {
  ArrowLeft,
  Download,
  FileText,
  Link2,
  Plus,
  Search,
  Star,
  Trash2,
  Unlink,
  X,
} from "../lucide-icons";
import { samples, type Note } from "./content";
import "@/generated/scoped-variant-css/with-design-skill/gpt-6.3-astra/source/app/ui/notebook.css";

const key = "ponder:notes:v1";

function loadNotes() {
  try {
    const stored = JSON.parse(localStorage.getItem(key) || "null");
    if (Array.isArray(stored)) return stored as Note[];
  } catch {
    /* Private browsing may block storage. */
  }
  return samples;
}

export function Notebook({ start }: { start?: string }) {
  const titleInput = useRef<HTMLInputElement>(null);
  const [notes, setNotes] = useState(loadNotes);
  const [active, setActive] = useState(() => {
    if (start === "new") return "";
    if (!start || start === "search") return notes[0]?.id || "";
    return notes.some((n) => n.id === start) ? start : "";
  });
  const [query, setQuery] = useState("");
  const [view, setView] = useState<"read" | "list" | "link" | "delete">(
    start === "search" || !start ? "list" : "read",
  );
  const [saved, setSaved] = useState(true);
  const note: Note = notes.find((n) => n.id === active) || { id: "", title: "", body: "", links: [] };

  function store(next: Note[]) {
    setNotes(next);
    try {
      localStorage.setItem(key, JSON.stringify(next));
      setSaved(true);
    } catch {
      setSaved(false);
    }
  }

  function select(id: string) {
    setActive(id);
    setView("read");
    setQuery("");
    if (!id) requestAnimationFrame(() => titleInput.current?.focus());
  }

  function edit(change: Partial<Note>, list = notes) {
    const updated = { ...note, ...change };
    if (note.id) {
      store(list.map((n) => (n.id === note.id ? updated : n)));
    } else {
      updated.id = crypto.getRandomValues(new Uint32Array(4)).join("-");
      setActive(updated.id);
      store([updated, ...list]);
    }
  }

  function remove() {
    const remaining = notes
      .filter((n) => n.id !== active)
      .map((n) => ({ ...n, links: n.links.filter((id) => id !== active) }));
    store(remaining);
    select(remaining[0]?.id || "");
  }

  function link(other: Note) {
    const linked = note.links.includes(other.id);
    const toggle = (ids: string[], id: string) => (linked ? ids.filter((i) => i !== id) : [...ids, id]);
    edit(
      { links: toggle(note.links, other.id) },
      notes.map((n) => (n.id === other.id ? { ...n, links: toggle(n.links, note.id) } : n)),
    );
    setView("read");
  }

  const results = notes.filter((n) =>
    (n.title + " " + n.body).toLowerCase().includes(query.toLowerCase()),
  );
  results.sort((a, b) => Number(!!b.favorite) - Number(!!a.favorite));
  const candidates = notes.filter((n) => n.id !== active && !note.links.includes(n.id));

  return (
    <div className="notebook" data-view={view}>
      <aside>
        <header>
          <strong>My notes</strong>
          <button className="nb-new" onClick={() => select("")}>
            <Plus size={16} /> New
          </button>
        </header>
        <label>
          <Search size={16} />
          <input
            data-autofocus={start === "search" || undefined}
            aria-label="Search notes"
            placeholder="Search notes"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
        <div className="nb-list">
          {results.map((n) => (
            <button
              className={n.id === active ? "is-active" : ""}
              onClick={() => select(n.id)}
              key={n.id}
            >
              {n.favorite ? <Star size={15} fill="#ffc749" stroke="#dfa025" /> : <FileText size={15} />}
              <span>{n.title || "Untitled"}</span>
            </button>
          ))}
          {!results.length && (
            <p>{query ? "No matches. Try a shorter phrase." : "Choose New to write your first note."}</p>
          )}
        </div>
      </aside>
      <section>
        <header>
          <button className="nb-mobile" aria-label="All notes" onClick={() => setView("list")}>
            <ArrowLeft size={19} />
          </button>
          <span role="status">
            {!saved
              ? "Can’t save here. Download a copy."
              : note.id
                ? "Saved in this browser"
                : "New note"}
          </span>
          {note.id && (
            <>
              <button
                title={note.favorite ? "Remove from favorites" : "Add to favorites"}
                onClick={() => edit({ favorite: !note.favorite })}
              >
                <Star size={18} fill={note.favorite ? "#ffc749" : "none"} />
              </button>
              <a
                title="Download note"
                href={
                  "data:text/plain;charset=utf-8," + encodeURIComponent(note.title + "\n\n" + note.body)
                }
                download={(note.title || "Untitled") + ".txt"}
              >
                <Download size={18} />
              </a>
              <button title="Delete note" onClick={() => setView("delete")}>
                <Trash2 size={17} />
              </button>
            </>
          )}
        </header>
        <input
          ref={titleInput}
          data-autofocus={start === "new" || undefined}
          aria-label="Note title"
          value={note.title}
          placeholder="Untitled"
          onChange={(e) => edit({ title: e.target.value })}
        />
        <textarea
          aria-label="Note text"
          placeholder="What’s on your mind?"
          value={note.body}
          onChange={(e) => edit({ body: e.target.value })}
        />
        {note.id && (
          <div className="nb-links">
            {notes
              .filter((n) => note.links.includes(n.id))
              .map((n) => (
                <span key={n.id}>
                  <button onClick={() => select(n.id)}>{n.title || "Untitled"}</button>
                  <button title="Remove link" onClick={() => link(n)}>
                    <Unlink size={13} />
                  </button>
                </span>
              ))}
            <button onClick={() => setView("link")}>
              <Link2 size={15} /> Link note
            </button>
          </div>
        )}
        {(view === "delete" || view === "link") && (
          <div className="nb-action">
            <header>
              {view === "delete" ? "Delete this note?" : "Link another note"}{" "}
              <button title="Cancel" onClick={() => setView("read")}>
                <X size={18} />
              </button>
            </header>
            {view === "delete" ? (
              <>
                <p>This will also remove its links from other notes.</p>
                <button className="nb-delete" onClick={remove}>
                  Delete note
                </button>
              </>
            ) : (
              <div className="nb-list">
                {candidates.map((n) => (
                  <button key={n.id} onClick={() => link(n)}>
                    <Link2 size={16} />
                    <span>{n.title || "Untitled"}</span>
                  </button>
                ))}
                {!candidates.length && (
                  <p>All available notes are linked. Create a new note to add another connection.</p>
                )}
              </div>
            )}
          </div>
        )}
      </section>
    </div>
  );
}
