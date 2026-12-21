"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { designs } from "./designs";
import styles from "./switcher.module.css";

function isTyping(target: EventTarget | null) {
  return (
    target instanceof HTMLElement &&
    (target.isContentEditable ||
      ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName))
  );
}

export function Switcher() {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const listId = useId();

  const index = designs.findIndex((d) => d.path === pathname);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      if (event.key === "Escape" && open) {
        setOpen(false);
        toggle.current?.focus();
        return;
      }
      if (isTyping(event.target)) return;
      const design = designs[Number(event.key) - 1];
      if (design && design.path !== pathname) {
        setOpen(false);
        router.push(design.path);
      }
    }
    function onPointer(event: PointerEvent) {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPointer);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPointer);
    };
  }, [open, pathname, router]);

  if (index === -1) return null;

  const current = designs[index];
  const previous = designs[(index + designs.length - 1) % designs.length];
  const next = designs[(index + 1) % designs.length];

  return (
    <nav ref={root} className={styles.switcher} aria-label="Switch design">
      {open && (
        <ol id={listId} className={styles.list}>
          {designs.map((design, i) => (
            <li key={design.path}>
              <Link
                href={design.path}
                className={styles.item}
                aria-current={i === index ? "page" : undefined}
                onClick={() => setOpen(false)}
              >
                <kbd className={styles.key}>{i + 1}</kbd>
                <span>
                  <span className={styles.name}>{design.name}</span>
                  <span className={styles.idea}>{design.idea}</span>
                </span>
              </Link>
            </li>
          ))}
        </ol>
      )}
      <div className={styles.bar}>
        <Link
          href={previous.path}
          className={styles.step}
          aria-label={`Previous design: ${previous.name}`}
        >
          <Chevron direction="left" />
        </Link>
        <button
          ref={toggle}
          type="button"
          className={styles.toggle}
          aria-expanded={open}
          aria-controls={open ? listId : undefined}
          onClick={() => setOpen((value) => !value)}
        >
          <span className={styles.number}>{index + 1}</span>
          {current.name}
        </button>
        <Link
          href={next.path}
          className={styles.step}
          aria-label={`Next design: ${next.name}`}
        >
          <Chevron direction="right" />
        </Link>
      </div>
    </nav>
  );
}

function Chevron({ direction }: { direction: "left" | "right" }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
      <path
        d={direction === "left" ? "M10 3 5 8l5 5" : "m6 3 5 5-5 5"}
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
