"use client";

import { useEffect, useState } from "react";
import styles from "./console.module.css";

const KEYS = [
  { key: "c", name: "capture", text: "new note, cursor ready" },
  { key: "/", name: "search", text: "every word in every file" },
  { key: "l", name: "link", text: "connect to another note" },
  { key: "b", name: "backlinks", text: "who points here?" },
  { key: "t", name: "today", text: "open the daily note" },
  { key: "g", name: "graph", text: "see the neighbourhood" },
  { key: "r", name: "resurface", text: "one old note, on purpose" },
  { key: "?", name: "help", text: "you will not need it long" },
];

export default function Keymap() {
  const [pressed, setPressed] = useState<string | null>(null);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    function onKeyDown(event: KeyboardEvent) {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      if (event.target instanceof Element && event.target.closest("input, textarea")) return;
      const key = event.key.toLowerCase();
      if (!KEYS.some((k) => k.key === key)) return;
      setPressed(key);
      clearTimeout(timer);
      timer = setTimeout(() => setPressed(null), 600);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  return (
    <ul className={styles.keys}>
      {KEYS.map((k) => (
        <li key={k.key} data-pressed={pressed === k.key}>
          <kbd>{k.key}</kbd>
          <div>
            <b>{k.name}</b>
            <span>{k.text}</span>
          </div>
        </li>
      ))}
    </ul>
  );
}
