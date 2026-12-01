"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";

const iterations = [
  { id: 1, name: "Editorial" },
  { id: 2, name: "Neural" },
  { id: 3, name: "Minimal" },
  { id: 4, name: "Playful" },
  { id: 5, name: "Premium" },
];

export default function SiteSwitcher() {
  const pathname = usePathname();
  const router = useRouter();
  const current = Number(pathname.split("/")[1]);
  const isIteration = iterations.some((item) => item.id === current);
  const active = isIteration ? current : 1;

  useEffect(() => {
    if (!isIteration) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (!event.altKey || (event.key !== "ArrowLeft" && event.key !== "ArrowRight")) return;
      event.preventDefault();
      const direction = event.key === "ArrowRight" ? 1 : -1;
      const next = ((active - 1 + direction + iterations.length) % iterations.length) + 1;
      router.push(`/${next}`);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [active, isIteration, router]);

  if (!isIteration) return null;

  return (
    <nav
      aria-label="Switch landing page iteration"
      className="fixed bottom-4 left-1/2 z-[100] flex -translate-x-1/2 items-center gap-1 rounded-full border border-white/20 bg-zinc-950/90 p-1.5 text-white shadow-2xl shadow-black/30 backdrop-blur-xl"
    >
      <span className="hidden px-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/45 sm:block">
        Iteration
      </span>
      {iterations.map((item) => {
        const selected = item.id === active;
        return (
          <Link
            key={item.id}
            href={`/${item.id}`}
            aria-label={`View iteration ${item.id}: ${item.name}`}
            aria-current={selected ? "page" : undefined}
            title={`${item.id} — ${item.name} (Alt + arrow keys)`}
            className={`group relative flex h-9 min-w-9 items-center justify-center rounded-full px-2.5 text-sm font-semibold transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
              selected
                ? "bg-white text-zinc-950 shadow-sm"
                : "text-white/60 hover:bg-white/10 hover:text-white"
            }`}
          >
            {item.id}
            <span className="pointer-events-none absolute bottom-full left-1/2 mb-3 hidden -translate-x-1/2 whitespace-nowrap rounded-md bg-zinc-900 px-2.5 py-1.5 text-[11px] font-medium text-white opacity-0 shadow-lg transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 md:block">
              {item.name}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
