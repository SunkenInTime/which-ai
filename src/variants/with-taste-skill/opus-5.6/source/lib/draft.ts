"use client";
import { useCallback, useSyncExternalStore } from "react";

/** The visitor's first note. It stays in this browser and follows them between versions. */
const KEY = "mull:first-note";
const listeners = new Set<() => void>();
let memory = "";

const read = () => {
  try {
    return localStorage.getItem(KEY) ?? "";
  } catch {
    return memory;
  }
};
const subscribe = (fn: () => void) => {
  listeners.add(fn);
  window.addEventListener("storage", fn);
  return () => {
    listeners.delete(fn);
    window.removeEventListener("storage", fn);
  };
};

export function useDraft() {
  const draft = useSyncExternalStore(subscribe, read, () => "");
  const setDraft = useCallback((value: string) => {
    memory = value;
    try {
      localStorage.setItem(KEY, value);
    } catch {
      /* Private mode: keep it in memory for this visit. */
    }
    listeners.forEach((fn) => fn());
  }, []);
  return [draft, setDraft] as const;
}

/** Saves a real Markdown file, the same format the page describes. */
export function downloadMarkdown(text: string, name = "first-note") {
  const url = URL.createObjectURL(new Blob([text.trim() + "\n"], { type: "text/markdown" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = `${name}.md`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
