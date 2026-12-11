"use client";

import { Check, ChevronLeft, ChevronRight, Layers } from "../lucide-icons";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const versions = ["Playroom", "Neural", "Stillness", "Scrapbook", "Daydream"];

export function Switcher() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const frame = useRef<HTMLElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const current = Number(path.slice(1));
  useEffect(() => {
    if (!open) return;
    const closeOutside = (event: Event) => {
      if (!frame.current?.contains(event.target as Node)) setOpen(false);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        button.current?.focus();
      }
    };
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("focusin", closeOutside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("focusin", closeOutside);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  if (!versions[current - 1]) return null;
  return (
    <nav className="switcher" aria-label="Switch designs" ref={frame}>
      <Link
        href={`/${current === 1 ? 5 : current - 1}`}
        onClick={() => setOpen(false)}
        aria-label="Previous design"
        title="Previous design"
      >
        <ChevronLeft size={16} />
      </Link>
      <button
        ref={button}
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        title="Switch designs"
        aria-label={`Switch designs, ${current} of 5`}
      >
        <Layers size={15} /> {current}
        <span>/</span>5
      </button>
      {open && (
        <div className="designs">
          {versions.map((name, i) => (
            <Link
              key={name}
              href={`/${i + 1}`}
              aria-current={current === i + 1 ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              <span>{i + 1}</span>
              {name}
              {current === i + 1 && <Check size={16} />}
            </Link>
          ))}
        </div>
      )}
      <Link
        href={`/${current === 5 ? 1 : current + 1}`}
        onClick={() => setOpen(false)}
        aria-label="Next design"
        title="Next design"
      >
        <ChevronRight size={16} />
      </Link>
    </nav>
  );
}
