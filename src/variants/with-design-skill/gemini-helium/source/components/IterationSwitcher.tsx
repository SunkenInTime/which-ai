"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const ITERATIONS = [
  {
    id: 1,
    href: "/1",
    name: "Drafting Desk",
    tone: "Paper & cobalt",
    swatchBg: "#F3F5F2",
    swatchDot: "#1B3B8C",
    swatchRing: "#F4D35E",
  },
  {
    id: 2,
    href: "/2",
    name: "Midnight Room",
    tone: "Prussian & brass",
    swatchBg: "#0D1C2B",
    swatchDot: "#D8A85C",
    swatchRing: "#EDE7D9",
  },
  {
    id: 3,
    href: "/3",
    name: "Transit Map",
    tone: "White & blue",
    swatchBg: "#0038FF",
    swatchDot: "#FFFFFF",
    swatchRing: "#FF5A1F",
  },
  {
    id: 4,
    href: "/4",
    name: "Pinboard Studio",
    tone: "Cotton & riso",
    swatchBg: "#F9C80E",
    swatchDot: "#D92B7A",
    swatchRing: "#17151C",
  },
  {
    id: 5,
    href: "/5",
    name: "Field Journal",
    tone: "Sage & pine",
    swatchBg: "#EBF0E8",
    swatchDot: "#163024",
    swatchRing: "#3B5373",
  },
] as const;

export function IterationSwitcher() {
  const pathname = usePathname();
  const router = useRouter();
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const open = openForPath === pathname;
  const containerRef = useRef<HTMLDivElement>(null);

  const match = /^\/([1-5])(?:\/|$)/.exec(pathname ?? "");
  const currentId = match ? Number(match[1]) : 1;
  const currentIndex = Math.max(0, currentId - 1);
  const current = ITERATIONS[currentIndex];
  const prevItem =
    ITERATIONS[(currentIndex - 1 + ITERATIONS.length) % ITERATIONS.length];
  const nextItem = ITERATIONS[(currentIndex + 1) % ITERATIONS.length];

  useEffect(() => {
    function handleOutside(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpenForPath(null);
      }
    }

    function handleKey(event: KeyboardEvent) {
      const target = event.target as HTMLElement | null;
      const isEditing =
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable);

      if (event.key === "Escape") {
        setOpenForPath(null);
        return;
      }

      if (isEditing || event.metaKey || event.ctrlKey || event.altKey) {
        return;
      }

      if (/^[1-5]$/.test(event.key)) {
        setOpenForPath(null);
        router.push(`/${event.key}`);
      } else if (event.key === "[") {
        setOpenForPath(null);
        router.push(prevItem.href);
      } else if (event.key === "]") {
        setOpenForPath(null);
        router.push(nextItem.href);
      }
    }

    document.addEventListener("mousedown", handleOutside);
    window.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      window.removeEventListener("keydown", handleKey);
    };
  }, [nextItem.href, prevItem.href, router]);

  return (
    <div
      ref={containerRef}
      className="fixed right-4 bottom-4 z-50 flex flex-col items-end gap-2"
      style={{
        fontFamily:
          'ui-sans-serif, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
      }}
    >
      {open && (
        <nav
          aria-label="Design iterations"
          className="w-60 rounded-xl border border-white/15 bg-[#15181F]/95 p-1.5 text-[#F4F6F9] shadow-[0_18px_42px_rgba(0,0,0,0.34)] backdrop-blur-md"
        >
          <div className="px-2.5 pt-1.5 pb-1 text-[11px] font-medium text-[#A4AFBE]">
            Switch iteration (keys 1–5)
          </div>
          <ul className="flex flex-col gap-0.5">
            {ITERATIONS.map((item) => {
              const active = item.id === currentId;
              return (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    onClick={() => setOpenForPath(null)}
                    className={`flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm transition-colors ${
                      active
                        ? "bg-white/14 font-medium text-white"
                        : "text-[#CFD6E0] hover:bg-white/8 hover:text-white"
                    }`}
                    aria-current={active ? "page" : undefined}
                  >
                    <span
                      className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full border"
                      style={{
                        backgroundColor: item.swatchBg,
                        borderColor: item.swatchRing,
                      }}
                      aria-hidden="true"
                    >
                      <span
                        className="h-1.5 w-1.5 rounded-full"
                        style={{ backgroundColor: item.swatchDot }}
                      />
                    </span>
                    <span className="flex min-w-0 flex-1 flex-col leading-tight">
                      <span className="truncate text-[13px]">
                        {item.id}. {item.name}
                      </span>
                      <span className="text-[11px] text-[#98A4B5]">
                        {item.tone}
                      </span>
                    </span>
                    {active && (
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 16 16"
                        fill="none"
                        aria-hidden="true"
                        className="shrink-0 text-white"
                      >
                        <path
                          d="M3.5 8.5L6.5 11.5L12.5 4.5"
                          stroke="currentColor"
                          strokeWidth="1.75"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      )}

      <div className="flex items-center rounded-full border border-white/16 bg-[#15181F]/92 p-1 text-[#F4F6F9] shadow-[0_10px_30px_rgba(0,0,0,0.28)] backdrop-blur-md">
        <Link
          href={prevItem.href}
          aria-label={`Previous iteration: ${prevItem.name}`}
          className="flex h-7 w-7 items-center justify-center rounded-full text-[#C4CCD8] transition-colors hover:bg-white/10 hover:text-white"
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 16 16"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M9.75 3.75L5.5 8L9.75 12.25"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </Link>

        <button
          type="button"
          onClick={() => setOpenForPath((prev) => (prev === pathname ? null : pathname))}
          aria-expanded={open}
          aria-label={`Choose design iteration, currently ${current.id} of 5: ${current.name}`}
          className="flex h-7 items-center gap-2 rounded-full px-2.5 text-[12.5px] font-medium transition-colors hover:bg-white/10"
        >
          <span
            className="flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full border"
            style={{
              backgroundColor: current.swatchBg,
              borderColor: current.swatchRing,
            }}
            aria-hidden="true"
          >
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: current.swatchDot }}
            />
          </span>
          <span className="tabular-nums">{current.id} / 5</span>
          <span className="hidden max-w-[104px] truncate text-[#B8C1CE] sm:inline">
            {current.name}
          </span>
          <svg
            width="12"
            height="12"
            viewBox="0 0 16 16"
            fill="none"
            aria-hidden="true"
            className={`text-[#B8C1CE] transition-transform ${
              open ? "rotate-180" : ""
            }`}
          >
            <path
              d="M4.25 10L8 6.25L11.75 10"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        <Link
          href={nextItem.href}
          aria-label={`Next iteration: ${nextItem.name}`}
          className="flex h-7 w-7 items-center justify-center rounded-full text-[#C4CCD8] transition-colors hover:bg-white/10 hover:text-white"
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 16 16"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M6.25 3.75L10.5 8L6.25 12.25"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </Link>
      </div>
    </div>
  );
}
