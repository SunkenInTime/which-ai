"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { designs } from "../_content/product";
import styles from "./switcher.module.css";

export function Switcher() {
  const pathname = usePathname();
  const router = useRouter();

  // Number keys 1–5 jump between designs, unless someone is typing.
  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.metaKey || event.ctrlKey || event.altKey || event.repeat) return;
      const target = event.target as HTMLElement | null;
      // Sliders and radios are inputs too, but digits mean nothing to them.
      const typing = "input:not([type='range'], [type='radio']), textarea, select, [contenteditable='true']";
      if (target?.closest(typing)) return;
      const design = designs.find((d) => String(d.id) === event.key);
      if (design) router.push(`/${design.id}`);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [router]);

  const current = designs.find((d) => pathname === `/${d.id}`);

  return (
    <nav className={styles.switcher} aria-label="Switch design">
      {current && <span className={styles.name}>{current.name}</span>}
      {designs.map((design) => (
        <Link
          key={design.id}
          href={`/${design.id}`}
          className={styles.item}
          aria-current={current?.id === design.id ? "page" : undefined}
          aria-label={`Design ${design.id}: ${design.name}`}
          title={`${design.name} (press ${design.id})`}
        >
          {design.id}
        </Link>
      ))}
    </nav>
  );
}
