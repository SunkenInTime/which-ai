"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import { segments } from "../_shared/notes";
import { DAYS } from "./days";
import s from "./page.module.css";

type Store = { today: number; mine: string[]; keep: (line: string) => void };
const Context = createContext<Store>({ today: -1, mine: [], keep: () => {} });

export function WeekProvider({ children }: { children: ReactNode }) {
  const [today, setToday] = useState(-1);
  const [mine, setMine] = useState<string[]>([]);

  // "Today" is the last day whose section has passed the middle of the screen.
  useEffect(() => {
    let frame = 0;
    const read = () => {
      frame = 0;
      let now = -1;
      DAYS.forEach((d, i) => {
        const el = document.getElementById(d.id);
        if (el && el.getBoundingClientRect().top < innerHeight * 0.55) now = i;
      });
      setToday(now);
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(read);
    };
    read();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
    };
  }, []);

  const keep = (line: string) => setMine((all) => [...all, line]);
  return <Context.Provider value={{ today, mine, keep }}>{children}</Context.Provider>;
}

export function DayRail() {
  const { today } = useContext(Context);
  return (
    <nav className={s.rail} aria-label="Days of the week">
      {DAYS.map((d, i) => (
        <a
          key={d.id}
          href={`#${d.id}`}
          aria-current={i === today ? "step" : undefined}
          data-past={i < today}
        >
          {d.short}
        </a>
      ))}
    </nav>
  );
}

const Line = ({ text }: { text: string }) => (
  <>
    {segments(text).map((seg, i) =>
      seg.link ? <u key={i}>{seg.text}</u> : <span key={i}>{seg.text}</span>,
    )}
  </>
);

/** The note as it stands today. */
export function Sheet() {
  const { today, mine } = useContext(Context);
  const upTo = Math.max(today, 0);
  const sheet = useRef<HTMLElement>(null);

  // On short screens the note scrolls inside itself; keep the newest line in view.
  useEffect(() => {
    const el = sheet.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [upTo, mine.length]);

  return (
    <article ref={sheet} className={s.sheet} aria-label="The note so far">
      <h2>{upTo === 0 ? "Untitled" : "Talk: tools that wait"}</h2>
      <ol>
        {DAYS.slice(0, upTo + 1).map((d, i) => (
          <li key={d.id} data-new={i === upTo}>
            <time>
              {d.short} {d.time}
            </time>
            <p>
              <Line text={d.adds} />
            </p>
            {i === 0 &&
              mine.map((line, n) => (
                <p key={n} className={s.mine}>
                  {line}
                </p>
              ))}
          </li>
        ))}
      </ol>
    </article>
  );
}

/** On small screens the sheet can't follow along, so each day shows its line. */
export function Adds({ day }: { day: string }) {
  const d = DAYS.find((x) => x.id === day)!;
  return (
    <p className={s.adds}>
      <small>Added to the note</small>
      <Line text={d.adds} />
    </p>
  );
}

function CaptureForm({
  label,
  button,
  onKeep,
}: {
  label: string;
  button: string;
  onKeep: (line: string) => void;
}) {
  const [text, setText] = useState("");
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    onKeep(text.trim());
    setText("");
  };
  return (
    <form className={s.field} onSubmit={submit}>
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="What’s on your mind?"
        aria-label={label}
        maxLength={80}
      />
      <button type="submit">{button}</button>
    </form>
  );
}

export function MondayCapture() {
  const { mine, keep } = useContext(Context);
  return (
    <div className={s.capture}>
      <CaptureForm label="Add your own line to Monday" button="Keep it" onKeep={keep} />
      <p aria-live="polite">
        {mine.length
          ? `Kept “${mine.at(-1)}” under Monday.`
          : "Try it. Your line joins the note until you reload."}
      </p>
    </div>
  );
}

export function CloseCapture() {
  const { keep } = useContext(Context);
  return (
    <div className={s.capture}>
      <CaptureForm
        label="Write a thought to add to the demo note"
        button="Keep it"
        onKeep={(line) => {
          keep(line);
          document.getElementById("monday")?.scrollIntoView();
        }}
      />
      <p>This demo adds it to Monday’s note above.</p>
    </div>
  );
}
