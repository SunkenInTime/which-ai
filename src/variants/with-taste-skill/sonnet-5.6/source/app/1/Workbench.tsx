"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import {
  NOTES,
  backlinksOf,
  byId,
  findByTitle,
  linksOf,
  plain,
  shortDate,
  type Note,
} from "../_shared/notes";
import s from "./page.module.css";

const NEW_NOTE = "annex:new-note";

export function WriteButton({ className }: { className: string }) {
  return (
    <button
      type="button"
      className={className}
      onClick={() => window.dispatchEvent(new Event(NEW_NOTE))}
    >
      Write a note
    </button>
  );
}

export function Workbench() {
  const [notes, setNotes] = useState<Note[]>(NOTES);
  const [activeId, setActiveId] = useState("talk");
  const [query, setQuery] = useState("");
  const [caret, setCaret] = useState<number | null>(null);
  const [pick, setPick] = useState(0);
  const [focusTitle, setFocusTitle] = useState(0);
  const shell = useRef<HTMLDivElement>(null);
  const area = useRef<HTMLTextAreaElement>(null);
  const title = useRef<HTMLInputElement>(null);
  const oldTitle = useRef("");
  const count = useRef(0);

  const active = byId(activeId, notes) ?? notes[0];
  const isNew = active.id.startsWith("new-");

  // The text between an open "[[" and the caret, if there is one.
  const before = caret === null ? "" : active.body.slice(0, caret);
  const partial = before.match(/\[\[([^[\]\n]*)$/)?.[1];
  const suggestions =
    partial === undefined
      ? []
      : notes
          .filter(
            (n) =>
              n.id !== active.id &&
              n.title &&
              n.title.toLowerCase().includes(partial.toLowerCase()),
          )
          .slice(0, 5);

  useEffect(() => {
    const create = () => {
      const id = `new-${++count.current}`;
      const note: Note = {
        id,
        title: "",
        body: "",
        topic: "Writing",
        date: new Date().toISOString().slice(0, 10),
      };
      setNotes((all) => [note, ...all.filter((n) => n.title || n.body)]);
      setActiveId(id);
      setQuery("");
      setCaret(null);
      setFocusTitle((n) => n + 1);
    };
    window.addEventListener(NEW_NOTE, create);
    return () => window.removeEventListener(NEW_NOTE, create);
  }, []);

  useEffect(() => {
    if (!focusTitle) return;
    shell.current?.scrollIntoView({ block: "center" });
    title.current?.focus({ preventScroll: true });
  }, [focusTitle]);

  const update = (patch: Partial<Note>) =>
    setNotes((all) => all.map((n) => (n.id === active.id ? { ...n, ...patch } : n)));

  const moveCaret = (at: number) => {
    setCaret(at);
    requestAnimationFrame(() => {
      area.current?.focus();
      area.current?.setSelectionRange(at, at);
    });
  };

  const insert = (name: string) => {
    if (caret === null || partial === undefined) return;
    const head = active.body.slice(0, caret - partial.length);
    const tail = active.body.slice(caret).replace(/^\]\]/, "");
    update({ body: `${head}${name}]]${tail}` });
    moveCaret(head.length + name.length + 2);
    setPick(0);
  };

  const startLink = () => {
    const at = area.current?.selectionStart ?? active.body.length;
    const gap = at && !/\s$/.test(active.body.slice(0, at)) ? " " : "";
    update({ body: `${active.body.slice(0, at)}${gap}[[${active.body.slice(at)}` });
    moveCaret(at + gap.length + 2);
    setPick(0);
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (!suggestions.length) return;
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      const step = e.key === "ArrowDown" ? 1 : -1;
      setPick((p) => (p + step + suggestions.length) % suggestions.length);
    } else if (e.key === "Enter" || e.key === "Tab") {
      e.preventDefault();
      insert(suggestions[Math.min(pick, suggestions.length - 1)].title);
    } else if (e.key === "Escape") {
      e.preventDefault();
      setCaret(null);
    }
  };

  // Renaming a note rewrites the links that point to it.
  const commitTitle = () => {
    const from = oldTitle.current;
    const to = active.title.trim();
    if (!from || !to || from === to) return;
    setNotes((all) =>
      all.map((n) => ({ ...n, body: n.body.replaceAll(`[[${from}]]`, `[[${to}]]`) })),
    );
  };

  const open = (id: string) => {
    setActiveId(id);
    setCaret(null);
  };

  const q = query.trim().toLowerCase();
  const listed = q
    ? notes.filter((n) => `${n.title} ${plain(n.body)}`.toLowerCase().includes(q))
    : [...notes].sort((a, b) => b.date.localeCompare(a.date));
  const out = linksOf(active, notes);
  const back = backlinksOf(active.id, notes);

  return (
    <div className={s.app} ref={shell}>
      <aside className={s.side} aria-label="Notes">
        <input
          type="search"
          className={s.search}
          placeholder="Search notes"
          aria-label="Search notes"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <ul className={s.list}>
          {listed.map((n) => (
            <li key={n.id}>
              <button type="button" aria-current={n.id === active.id} onClick={() => open(n.id)}>
                <span>{n.title || "Untitled"}</span>
                <small>{shortDate(n.date)}</small>
              </button>
            </li>
          ))}
          {!listed.length && <li className={s.empty}>No note mentions “{query}”.</li>}
        </ul>
      </aside>

      <div className={s.editor}>
        {isNew ? (
          <input
            ref={title}
            className={s.title}
            aria-label="Note title"
            placeholder="Give it a title"
            value={active.title}
            onFocus={() => (oldTitle.current = active.title.trim())}
            onBlur={commitTitle}
            onChange={(e) => update({ title: e.target.value.replace(/[[\]]/g, "") })}
          />
        ) : (
          <h3 className={s.title}>{active.title}</h3>
        )}
        <textarea
          ref={area}
          className={s.body}
          aria-label="Note text"
          placeholder="Write here. Type [[ to link another note."
          value={active.body}
          onKeyDown={onKeyDown}
          onSelect={(e) => setCaret(e.currentTarget.selectionStart)}
          onChange={(e) => {
            update({ body: e.target.value });
            setCaret(e.target.selectionStart);
            setPick(0);
          }}
        />
        {suggestions.length > 0 && (
          <ul className={s.suggest} role="listbox" aria-label="Notes to link">
            {suggestions.map((n, i) => (
              <li
                key={n.id}
                role="option"
                aria-selected={i === Math.min(pick, suggestions.length - 1)}
                onMouseDown={(e) => {
                  e.preventDefault();
                  insert(n.title);
                }}
              >
                {n.title}
              </li>
            ))}
          </ul>
        )}
        <div className={s.editorFoot}>
          <button type="button" onClick={startLink}>
            Link a note
          </button>
          <span>Sample notes. Changes reset on reload.</span>
        </div>
      </div>

      <aside className={s.links} aria-label="Connections">
        <h4>Links to</h4>
        {out.length ? (
          <ul>
            {out.map((id) => (
              <li key={id}>
                <button type="button" className={s.chip} onClick={() => open(id)}>
                  {byId(id, notes)?.title}
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p>No links yet.</p>
        )}
        <h4>Linked from</h4>
        {back.length ? (
          <ul>
            {back.map((n) => (
              <li key={n.id}>
                <button type="button" className={s.back} onClick={() => open(n.id)}>
                  <strong>{n.title || "Untitled"}</strong>
                  <span>{excerpt(n, active.title)}</span>
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p>Nothing points here yet.</p>
        )}
      </aside>
    </div>
  );
}

/** The sentence around a link, so a backlink explains itself. */
function excerpt(note: Note, target: string) {
  const sentences = note.body.split(/(?<=[.?!\]])\s+/);
  const hit = sentences.find((x) => x.includes(`[[${target}]]`)) ?? note.body;
  const text = plain(hit);
  return findByTitle(text, [note]) || text.length < 90 ? text : `${text.slice(0, 88)}…`;
}
