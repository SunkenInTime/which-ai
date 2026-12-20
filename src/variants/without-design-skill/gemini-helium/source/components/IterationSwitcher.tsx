"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { getIterationByPath, ITERATIONS } from "./iterations/meta";

export function IterationSwitcher() {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const current = getIterationByPath(pathname);
  const currentIndex = ITERATIONS.findIndex((item) => item.id === current.id);
  const prev =
    ITERATIONS[(currentIndex - 1 + ITERATIONS.length) % ITERATIONS.length];
  const next = ITERATIONS[(currentIndex + 1) % ITERATIONS.length];

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      const target = event.target as HTMLElement | null;
      const isTyping =
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable);

      if (event.key === "Escape") {
        setOpen(false);
        return;
      }

      if (isTyping || event.metaKey || event.ctrlKey || event.altKey) {
        return;
      }

      if (event.key >= "1" && event.key <= "5") {
        const idx = Number(event.key) - 1;
        const dest = ITERATIONS[idx];
        if (dest && dest.path !== pathname) {
          router.push(dest.path);
          setOpen(false);
        }
      } else if (event.key === "[") {
        router.push(prev.path);
        setOpen(false);
      } else if (event.key === "]") {
        router.push(next.path);
        setOpen(false);
      }
    }

    document.addEventListener("mousedown", handleOutsideClick);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [pathname, prev.path, next.path, router]);

  const isDark = current.isDark;

  const shellClasses = isDark
    ? "bg-[#16191F]/90 text-[#F2F3F5] border-white/15 shadow-[0_12px_40px_rgba(0,0,0,0.55)]"
    : "bg-[#18181B]/92 text-[#FAFAF9] border-white/15 shadow-[0_12px_36px_rgba(15,15,15,0.22)]";

  const dividerClasses = "bg-white/15";

  return (
    <div
      ref={containerRef}
      className="fixed right-5 bottom-5 z-50 flex flex-col items-end gap-2 font-geist"
      aria-label="Design iteration switcher"
    >
      {open && (
        <div
          role="menu"
          aria-label="Choose a landing page iteration"
          className={`w-[272px] rounded-2xl border p-2 backdrop-blur-xl transition-all ${shellClasses}`}
        >
          <div className="flex items-center justify-between px-2.5 pt-1.5 pb-2">
            <span className="font-mono text-[10px] tracking-[0.14em] text-white/55 uppercase">
              Cairn Iterations
            </span>
            <span className="font-mono text-[10px] text-white/40">
              Keys 1–5
            </span>
          </div>
          <div className="flex flex-col gap-0.5">
            {ITERATIONS.map((item) => {
              const active = item.id === current.id;
              return (
                <Link
                  key={item.id}
                  href={item.path}
                  role="menuitem"
                  onClick={() => setOpen(false)}
                  className={`group flex items-center gap-3 rounded-xl px-2.5 py-2 transition-colors ${
                    active
                      ? "bg-white/14 text-white"
                      : "text-white/75 hover:bg-white/8 hover:text-white"
                  }`}
                >
                  <span
                    className="relative flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-white/20"
                    style={{ backgroundColor: item.bgPreview }}
                    aria-hidden="true"
                  >
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: item.swatch }}
                    />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-1.5 text-[12.5px] leading-tight font-medium">
                      <span className="font-mono text-[10px] text-white/50">
                        /{item.id}
                      </span>
                      <span className="truncate">{item.name}</span>
                    </span>
                    <span className="mt-0.5 block truncate text-[11px] text-white/48">
                      {item.direction}
                    </span>
                  </span>
                  {active && (
                    <span
                      className="h-1.5 w-1.5 shrink-0 rounded-full"
                      style={{ backgroundColor: item.swatch }}
                    />
                  )}
                </Link>
              );
            })}
          </div>
        </div>
      )}

      <div
        className={`flex items-center rounded-full border p-1 backdrop-blur-xl transition-all ${shellClasses}`}
      >
        <Link
          href={prev.path}
          title={`Previous: ${prev.name} ([)`}
          aria-label={`Previous iteration: ${prev.name}`}
          className="flex h-8 w-8 items-center justify-center rounded-full text-white/70 transition-colors hover:bg-white/12 hover:text-white"
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 16 16"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M9.75 3.5L5.25 8L9.75 12.5"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </Link>

        <span className={`mx-0.5 h-4 w-px ${dividerClasses}`} aria-hidden="true" />

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-haspopup="menu"
          className="flex h-8 items-center gap-2 rounded-full px-3 text-[12px] font-medium tracking-[-0.01em] text-white transition-colors hover:bg-white/10"
        >
          <span
            className="h-2 w-2 rounded-full ring-1 ring-white/30"
            style={{ backgroundColor: current.swatch }}
            aria-hidden="true"
          />
          <span className="font-mono text-[11px] tabular-nums text-white/70">
            {current.id}/5
          </span>
          <span className="hidden sm:inline">{current.name}</span>
          <svg
            width="12"
            height="12"
            viewBox="0 0 16 16"
            fill="none"
            aria-hidden="true"
            className={`text-white/60 transition-transform duration-150 ${
              open ? "rotate-180" : ""
            }`}
          >
            <path
              d="M4.5 9.75L8 6.25L11.5 9.75"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        <span className={`mx-0.5 h-4 w-px ${dividerClasses}`} aria-hidden="true" />

        <Link
          href={next.path}
          title={`Next: ${next.name} (])`}
          aria-label={`Next iteration: ${next.name}`}
          className="flex h-8 w-8 items-center justify-center rounded-full text-white/70 transition-colors hover:bg-white/12 hover:text-white"
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 16 16"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M6.25 3.5L10.75 8L6.25 12.5"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </Link>
      </div>
    </div>
  );
}
