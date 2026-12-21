"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import styles from "./switcher.module.css";

const DESIGNS = [
  { href: "/1", name: "Margin" },
  { href: "/2", name: "Sleep on it" },
  { href: "/3", name: "Forgetting curve" },
  { href: "/4", name: "The pile" },
  { href: "/5", name: "The index" },
];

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
  const current = DESIGNS.findIndex((d) => d.href === pathname);

  // A page asked for by key but not yet showing, so that quick presses count
  // from where you're headed and not from the page being left.
  const pending = useRef(-1);

  useEffect(() => {
    if (pending.current === current) pending.current = -1;
  }, [current]);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.defaultPrevented) return;
      if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
      if (isTyping(event.target)) return;

      // The URL is up to date before React's effects are, so ask it directly.
      const here = DESIGNS.findIndex((d) => d.href === window.location.pathname);
      if (here === -1) return;
      const from = pending.current === -1 ? here : pending.current;

      let next = -1;
      if (event.key === "ArrowRight") next = (from + 1) % DESIGNS.length;
      else if (event.key === "ArrowLeft")
        next = (from + DESIGNS.length - 1) % DESIGNS.length;
      else if (/^[1-5]$/.test(event.key)) next = Number(event.key) - 1;

      if (next === -1 || next === from) return;
      pending.current = next;
      router.push(DESIGNS[next].href);
    }

    // Back, forward and clicks replace whatever the keys had asked for.
    function forget() {
      pending.current = -1;
    }

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("popstate", forget);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("popstate", forget);
    };
  }, [router]);

  if (current === -1) return null;

  return (
    <nav className={styles.switcher} aria-label="Switch design">
      <span className={styles.name} aria-hidden="true">
        {DESIGNS[current].name}
      </span>
      {DESIGNS.map((design, i) => (
        <Link
          key={design.href}
          href={design.href}
          className={styles.item}
          onClick={() => {
            pending.current = -1;
          }}
          aria-current={i === current ? "page" : undefined}
          aria-label={`Design ${i + 1}: ${design.name}`}
          title={design.name}
        >
          <span>{i + 1}</span>
        </Link>
      ))}
    </nav>
  );
}
