"use client";

// Gallery adaptation: the model's design switcher, moved here from showcase.tsx unchanged apart from the export. The
// gallery doesn't render it; its own iteration rail switches designs. Original: see docs/benchmarks/gpt-6-3-astra.
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Check, ChevronLeft, ChevronRight, Layers } from "../lucide-icons";

const designs = ["Paper trail", "Constellation", "Meadow", "Cut & paste", "Bookshelf"];
type Page = 1 | 2 | 3 | 4 | 5;

export function Switcher({ page }: { page: Page }) {
  const [opened, setOpened] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!opened) return;
    const outside = (e: Event) => {
      if (!ref.current?.contains(e.target as Node)) setOpened(false);
    };
    const escape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpened(false);
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [opened]);
  return (
    <div ref={ref} className="design-switch">
      <Link
        aria-label="Previous design"
        title="Previous design"
        href={"/" + (page === 1 ? 5 : page - 1)}
      >
        <ChevronLeft size={17} />
      </Link>
      <button
        aria-label={`Switch design, ${page} of 5`}
        title="Switch design"
        aria-expanded={opened}
        onClick={() => setOpened(!opened)}
      >
        <Layers size={15} />
        {page}
        <span>/</span>5
      </button>
      <Link aria-label="Next design" title="Next design" href={"/" + ((page % 5) + 1)}>
        <ChevronRight size={17} />
      </Link>
      {opened && (
        <nav aria-label="Designs">
          {designs.map((name, i) => (
            <Link
              key={name}
              href={"/" + (i + 1)}
              onClick={() => setOpened(false)}
              aria-current={page === i + 1 ? "page" : undefined}
            >
              <span className={"swatch" + (i + 1)}>{i + 1}</span>
              {name}
              {page === i + 1 && <Check size={16} />}
            </Link>
          ))}
        </nav>
      )}
    </div>
  );
}
