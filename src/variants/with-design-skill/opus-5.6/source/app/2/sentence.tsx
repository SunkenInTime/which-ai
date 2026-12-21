"use client";

import {
  Fragment,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { Signup } from "../_shared/signup";
import { passage, phraseIds, type Part } from "./copy";
import styles from "./sentence.module.css";

const everyPhrase = phraseIds(passage);
const SIGNUP = "signup";

const MIN_SIZE = 25;
const MAX_SIZE = 190;

/** Leading loosens as the type gets smaller: 1.02 at poster size, 1.4 at reading size. */
function leading(size: number) {
  const t = Math.min(1, Math.max(0, (size - MIN_SIZE) / (110 - MIN_SIZE)));
  return 1.4 - 0.36 * Math.sqrt(t);
}

/** True when a part starts with punctuation that belongs to the word before it. */
function hugs(part: Part | undefined) {
  return typeof part === "string" && /^[^\s]/.test(part);
}

const useIsoLayoutEffect =
  typeof window === "undefined" ? useEffect : useLayoutEffect;

export function Sentence() {
  const [open, setOpen] = useState<ReadonlySet<string>>(() => new Set());
  const room = useRef<HTMLDivElement>(null);
  const text = useRef<HTMLDivElement>(null);
  const before = useRef<Map<string, DOMRect> | null>(null);
  const moving = useRef<Animation[]>([]);

  const all = everyPhrase.every((id) => open.has(id));

  /** Set the largest size at which the whole passage fits the window. */
  const fit = useCallback(() => {
    const roomEl = room.current;
    const textEl = text.current;
    if (!roomEl || !textEl) return;
    const style = getComputedStyle(roomEl);
    const height =
      window.innerHeight -
      parseFloat(style.paddingTop) -
      parseFloat(style.paddingBottom);
    const apply = (size: number) => {
      textEl.style.fontSize = `${size}px`;
      textEl.style.lineHeight = String(leading(size));
    };
    let low = window.innerWidth < 640 ? 21 : MIN_SIZE;
    let high = Math.min(MAX_SIZE, window.innerWidth * 0.16);
    for (let i = 0; i < 9; i++) {
      const size = (low + high) / 2;
      apply(size);
      const fits =
        textEl.offsetHeight <= height &&
        textEl.scrollWidth <= textEl.clientWidth + 1;
      if (fits) low = size;
      else high = size;
    }
    apply(Math.floor(low));
    textEl.dataset.ready = "true";
  }, []);

  // Refit, then slide each word from where it was to where it now belongs.
  useIsoLayoutEffect(() => {
    // Words still in flight would count as overflow and shrink the result.
    moving.current.forEach((animation) => animation.cancel());
    moving.current = [];
    fit();
    const old = before.current;
    before.current = null;
    if (!old || !text.current) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timing = {
      duration: 620,
      easing: "cubic-bezier(0.25, 0.9, 0.3, 1)",
      fill: "backwards",
    } as const;

    const words = [
      ...text.current.querySelectorAll<HTMLElement>("[data-word]"),
    ].map((el) => ({ el, to: el.getBoundingClientRect() }));
    let arrivals = 0;
    for (const { el, to } of words) {
      const from = old.get(el.dataset.word!);
      if (from) {
        const scale = from.height / to.height;
        moving.current.push(
          el.animate(
            [
              {
                transform: `translate(${from.left - to.left}px, ${from.top - to.top}px) scale(${scale})`,
              },
              { transform: "none" },
            ],
            timing,
          ),
        );
      } else {
        moving.current.push(
          el.animate([{ opacity: 0 }, { opacity: 1 }], {
            duration: 240,
            delay: 260 + arrivals++ * 16,
            fill: "backwards",
          }),
        );
      }
    }
    // Underlines and highlights wait until their words have landed.
    for (const el of text.current.querySelectorAll("[aria-expanded]")) {
      if (el.hasAttribute("data-word")) continue;
      moving.current.push(
        el.animate([{ backgroundSize: "100% 0" }, {}], {
          duration: 260,
          delay: 440,
          fill: "backwards",
        }),
      );
    }
  }, [open, fit]);

  useEffect(() => {
    window.addEventListener("resize", fit);
    document.fonts.ready.then(fit);
    return () => window.removeEventListener("resize", fit);
  }, [fit]);

  function change(next: ReadonlySet<string>) {
    const rects = new Map<string, DOMRect>();
    text.current
      ?.querySelectorAll<HTMLElement>("[data-word]")
      .forEach((el) => rects.set(el.dataset.word!, el.getBoundingClientRect()));
    before.current = rects;
    setOpen(next);
  }

  function toggle(id: string) {
    const next = new Set(open);
    if (!next.delete(id)) next.add(id);
    change(next);
  }

  function word(value: string, key: string) {
    return (
      <span key={key} className={styles.word} data-word={key}>
        {value}
      </span>
    );
  }

  /**
   * Browsers will break a line after any inline-block, even before a full
   * stop. `tight` marks text followed directly by punctuation, whose last word
   * then has to sit in a no-wrap span.
   */
  function words(value: string, key: string, tight = false): ReactNode[] {
    const chunks = value.split(/(\s+)/);
    return chunks.map((chunk, i) => {
      if (chunk === "") return null;
      if (/^\s/.test(chunk)) return <Fragment key={i}> </Fragment>;
      const el = word(chunk, `${key}.${i}`);
      return tight && i === chunks.length - 1 ? (
        <span key={i} className={styles.tight}>
          {el}
        </span>
      ) : (
        el
      );
    });
  }

  function render(parts: Part[], path: string, tightEnd = false): ReactNode {
    return parts.map((part, i) => {
      const key = `${path}/${i}`;
      const tight = i === parts.length - 1 ? tightEnd : hugs(parts[i + 1]);
      if (typeof part === "string") {
        return <Fragment key={key}>{words(part, key, tight)}</Fragment>;
      }
      const isOpen = open.has(part.id);
      return (
        <Fragment key={key}>
          <span
            role="button"
            tabIndex={0}
            className={styles.phrase}
            aria-expanded={isOpen}
            onClick={() => toggle(part.id)}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                toggle(part.id);
              }
            }}
          >
            {words(part.label, key, isOpen ? hugs(part.more[0]) : tight)}
          </span>
          {isOpen && render(part.more, key, tight)}
        </Fragment>
      );
    });
  }

  const signingUp = open.has(SIGNUP);

  return (
    <main ref={room} className={styles.room}>
      <h1 className={styles.srOnly}>
        Mull, a note-taking app that works as a second brain
      </h1>
      <div ref={text} className={styles.text}>
        {render(passage, "root")}
        <button
          type="button"
          className={styles.cta}
          data-word="cta"
          aria-expanded={signingUp}
          onClick={() => toggle(SIGNUP)}
        >
          Start your first note
        </button>
        {signingUp && (
          <>
            {" "}
            {words("by telling us", "signup")}{" "}
            <Signup
              className={styles.form}
              fieldClassName={styles.field}
              buttonClassName={styles.send}
              messageClassName={styles.message}
              label="where to send the link:"
              button="Send the link"
            />
          </>
        )}
      </div>
      <footer className={styles.footer}>
        <button
          type="button"
          onClick={() =>
            change(
              all
                ? new Set()
                : new Set([...everyPhrase, ...(signingUp ? [SIGNUP] : [])]),
            )
          }
        >
          {all ? "Keep it short" : "Tell me everything"}
        </button>
        <p>
          {all
            ? "Or pick a highlighted phrase to fold it away."
            : "Or pick any underlined phrase to hear more about it."}
        </p>
      </footer>
    </main>
  );
}
