"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import styles from "./Switcher.module.css";

const DESIGNS = [
  { id: "1", name: "Workbench", about: "A working editor, light" },
  { id: "2", name: "Constellation", about: "A map of notes, dark" },
  { id: "3", name: "Card box", about: "Index cards you can move" },
  { id: "4", name: "Ask", about: "Questions first, loud" },
  { id: "5", name: "One week", about: "A story you scroll" },
];

export function Switcher() {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  const index = DESIGNS.findIndex((d) => pathname === `/${d.id}`);
  const current = DESIGNS[index];
  const prev = DESIGNS[(index + DESIGNS.length - 1) % DESIGNS.length];
  const next = DESIGNS[(index + 1) % DESIGNS.length];

  useEffect(() => {
    if (index < 0) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (root.current?.contains(document.activeElement)) toggle.current?.focus();
        setOpen(false);
        return;
      }
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey) return;
      const el = e.target as HTMLElement;
      if (el.closest?.("input, textarea, select, [contenteditable]")) return;
      const to =
        e.key === "[" ? prev : e.key === "]" ? next : DESIGNS.find((d) => d.id === e.key);
      if (!to) return;
      setOpen(false);
      router.push(`/${to.id}`);
    };
    const onDown = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [index, prev, next, router]);

  if (!current) return null;

  return (
    <nav ref={root} className={styles.switcher} aria-label="Design versions">
      {open && (
        <div className={styles.panel} id="design-list">
          <ul>
            {DESIGNS.map((d) => (
              <li key={d.id}>
                <Link
                  href={`/${d.id}`}
                  aria-current={d.id === current.id ? "page" : undefined}
                  onClick={() => setOpen(false)}
                >
                  <span className={styles.num}>{d.id}</span>
                  <span>
                    <strong>{d.name}</strong>
                    <small>{d.about}</small>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <p>Keys 1 to 5 jump. [ and ] step.</p>
        </div>
      )}
      <div className={styles.bar}>
        <Link
          className={styles.step}
          href={`/${prev.id}`}
          aria-label={`Previous design: ${prev.name}`}
          onClick={() => setOpen(false)}
        >
          <Chevron flip />
        </Link>
        <button
          ref={toggle}
          type="button"
          className={styles.toggle}
          aria-expanded={open}
          aria-controls="design-list"
          onClick={() => setOpen((o) => !o)}
        >
          <span className={styles.num}>{current.id}</span>
          <span className={styles.name}>{current.name}</span>
        </button>
        <Link
          className={styles.step}
          href={`/${next.id}`}
          aria-label={`Next design: ${next.name}`}
          onClick={() => setOpen(false)}
        >
          <Chevron />
        </Link>
      </div>
    </nav>
  );
}

function Chevron({ flip }: { flip?: boolean }) {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
      <path
        d={flip ? "M9 2 4 7l5 5" : "m5 2 5 5-5 5"}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
