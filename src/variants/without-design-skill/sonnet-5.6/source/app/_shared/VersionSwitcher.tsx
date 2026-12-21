"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { VERSIONS } from "./versions";
import styles from "./VersionSwitcher.module.css";

/** Keys typed into these belong to the page, not the switcher. */
const OWNS_KEYS = "input, textarea, select, [contenteditable='true']";

export default function VersionSwitcher() {
  const pathname = usePathname();
  const router = useRouter();
  const index = VERSIONS.findIndex((v) => v.href === pathname);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey) return;
      if (event.target instanceof Element && event.target.closest(OWNS_KEYS)) return;

      // Read the URL now: a key can arrive before React has re-run this effect.
      const at = VERSIONS.findIndex((v) => v.href === window.location.pathname);
      if (at === -1) return;

      const count = VERSIONS.length;
      let next: (typeof VERSIONS)[number] | undefined;
      if (event.key === "ArrowRight") next = VERSIONS[(at + 1) % count];
      else if (event.key === "ArrowLeft") next = VERSIONS[(at - 1 + count) % count];
      else next = VERSIONS.find((v) => String(v.id) === event.key);

      if (!next) return;
      event.preventDefault();
      router.push(next.href);
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [router]);

  if (index === -1) return null;
  const current = VERSIONS[index];

  return (
    <nav className={styles.switcher} aria-label="Design versions">
      <span className={styles.name}>{current.name}</span>
      <ul className={styles.list}>
        {VERSIONS.map((v) => (
          <li key={v.id}>
            <Link
              href={v.href}
              className={styles.item}
              aria-current={v.id === current.id ? "page" : undefined}
              aria-label={`Design ${v.id}: ${v.name}`}
              title={`${v.name}: ${v.angle}  (press ${v.id}, or ← →)`}
            >
              {v.id}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
