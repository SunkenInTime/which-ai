"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import { NOTES, type VaultNote } from "./notes";
import styles from "./console.module.css";

function search(query: string): VaultNote[] {
  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (terms.length === 0) return NOTES;

  return NOTES.map((note) => {
    const path = note.path.toLowerCase();
    const body = note.body.toLowerCase();
    let score = 0;
    for (const term of terms) {
      if (path.includes(term)) score += 3;
      else if (body.includes(term)) score += 1;
      else return { note, score: 0 };
    }
    return { note, score };
  })
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((r) => r.note);
}

export default function Vault() {
  const [query, setQuery] = useState("");
  const [openSlug, setOpenSlug] = useState("second-brain");
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  const results = search(query);
  const open = NOTES.find((n) => n.slug === openSlug) ?? NOTES[0];
  const backlinks = NOTES.filter((n) => n.body.includes(`[[${open.slug}]]`));

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "/" || event.metaKey || event.ctrlKey) return;
      if (event.target instanceof Element && event.target.closest("input, textarea")) return;
      event.preventDefault();
      inputRef.current?.focus();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  function onInput(value: string) {
    setQuery(value);
    const [first] = search(value);
    if (first) setOpenSlug(first.slug);
  }

  function onKeyDown(event: React.KeyboardEvent) {
    if (event.key === "Escape") {
      onInput("");
      return;
    }
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
    event.preventDefault();
    if (results.length === 0) return;

    const at = results.findIndex((n) => n.slug === openSlug);
    const step = event.key === "ArrowDown" ? 1 : -1;
    const next = results[(at + step + results.length) % results.length];
    setOpenSlug(next.slug);

    // Scroll the list only, never the page.
    const list = listRef.current;
    const row = list?.querySelector<HTMLElement>(`[data-slug="${next.slug}"]`);
    if (!list || !row) return;
    if (row.offsetTop < list.scrollTop) list.scrollTop = row.offsetTop;
    else if (row.offsetTop + row.offsetHeight > list.scrollTop + list.clientHeight) {
      list.scrollTop = row.offsetTop + row.offsetHeight - list.clientHeight;
    }
  }

  /** Renders a line of markdown with clickable [[links]] and tinted #tags. */
  function inline(line: string) {
    return line.split(/(\[\[[^\]]+\]\]|#[a-z]+)/g).map((part, i) => {
      if (part.startsWith("[[")) {
        const slug = part.slice(2, -2);
        return (
          <button type="button" key={i} className={styles.link} onClick={() => setOpenSlug(slug)}>
            {part}
          </button>
        );
      }
      if (/^#[a-z]+$/.test(part)) {
        return (
          <span key={i} className={styles.tag}>
            {part}
          </span>
        );
      }
      return <Fragment key={i}>{part}</Fragment>;
    });
  }

  return (
    <div className={styles.window}>
      <div className={styles.titlebar}>
        <span>~/brain</span>
        <span>demo vault · {NOTES.length} files</span>
      </div>

      <div className={styles.panes}>
        <div className={styles.finder}>
          <label className={styles.prompt}>
            <span aria-hidden="true">❯</span>
            <input
              ref={inputRef}
              value={query}
              onChange={(e) => onInput(e.target.value)}
              onKeyDown={onKeyDown}
              placeholder="search: memory, sam, oven…"
              aria-label="Search the demo vault"
              spellCheck={false}
              autoComplete="off"
            />
            <kbd>/</kbd>
          </label>
          <ul ref={listRef}>
            {results.map((n) => (
              <li key={n.slug}>
                <button
                  type="button"
                  data-slug={n.slug}
                  aria-current={n.slug === open.slug}
                  onClick={() => setOpenSlug(n.slug)}
                >
                  {n.path}
                </button>
              </li>
            ))}
            {results.length === 0 && <li className={styles.none}>no match. esc to clear.</li>}
          </ul>
        </div>

        <div className={styles.preview}>
          <pre>
            {open.body.split("\n").map((line, i) => (
              <div key={i} className={line.startsWith("# ") ? styles.heading : undefined}>
                {line ? inline(line) : " "}
              </div>
            ))}
          </pre>
          <div className={styles.backlinks}>
            <span>backlinks ({backlinks.length})</span>
            {backlinks.map((n) => (
              <button type="button" key={n.slug} onClick={() => setOpenSlug(n.slug)}>
                ← {n.slug}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className={styles.statusbar}>
        <b>SEARCH</b>
        <span>{open.path}</span>
        <span>
          {results.length}/{NOTES.length} · ↑↓ move · esc clear
        </span>
      </div>
    </div>
  );
}
