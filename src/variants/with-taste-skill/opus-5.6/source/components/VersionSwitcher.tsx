"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import s from "./VersionSwitcher.module.css";

const VERSIONS = [
  ["1", "The app is the page"],
  ["2", "Open a sentence"],
  ["3", "Slips on a table"],
  ["4", "Notes in fog"],
  ["5", "A brain of words"],
] as const;

export default function VersionSwitcher() {
  const path = usePathname();
  const router = useRouter();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.defaultPrevented) return;
      const t = e.target as HTMLElement;
      if (t.isContentEditable || t.closest("input, textarea, select")) return;
      if (VERSIONS.some(([id]) => id === e.key)) router.push(`/${e.key}`);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [router]);

  return (
    <nav className={s.bar} aria-label="Design versions">
      {VERSIONS.map(([id, name]) => {
        const current = path === `/${id}`;
        return (
          <Link key={id} href={`/${id}`} className={s.item} aria-current={current ? "page" : undefined} aria-label={`Version ${id}: ${name}`}>
            {id}
            <span className={s.tip} aria-hidden="true">{name}</span>
          </Link>
        );
      })}
    </nav>
  );
}
