import type { Metadata } from "next";
import type { CSSProperties, ReactNode } from "react";
import { Signup } from "../_shared/signup";
import { lines, roundedPath, type LineId } from "./network";
import { Planner } from "./planner";
import styles from "./map.module.css";

export const metadata: Metadata = { title: "Map" };

/** Left to right in the bundle. The rightmost line always leaves first. */
const bundle: LineId[] = ["kitchen", "work", "reading", "home", "travel"];

// Units inside the rail. It scales down as one piece on small screens.
const RAIL = 130;
const PITCH = 22;
const WIDTH = 14;
const centre = (i: number) => i * PITCH + WIDTH / 2;

const branches: {
  title: string;
  text: string;
  stops: { name: string; detail: string }[];
}[] = [
  {
    title: "Get on anywhere.",
    text: "There’s no right way to put something into Mull, and no form to fill in when you do.",
    stops: [
      { name: "Type it", detail: "One word is enough." },
      { name: "Say it", detail: "Mull writes it out." },
      { name: "Photograph it", detail: "Handwriting included." },
      { name: "Forward it", detail: "Emails become notes." },
      { name: "Clip it", detail: "Whole pages, not just links." },
    ],
  },
  {
    title: "Mull lays the track.",
    text: "You don’t sort anything into folders. Connections are found for you, and you can always see why one was made.",
    stops: [
      { name: "You save a note", detail: "“Sourdough, attempt four.”" },
      { name: "Mull reads it", detail: "What it says, not just its title." },
      { name: "It finds the neighbours", detail: "That book about salt." },
      { name: "They join up", detail: "Open one, and the other is a stop away." },
    ],
  },
  {
    title: "Ask for directions.",
    text: "Use your own words. The answer comes from your notes and nowhere else, and shows you which ones.",
    stops: [
      { name: "You ask", detail: "“Did we ever fix the boiler?”" },
      { name: "Mull answers", detail: "“Yes, on 4 March. It was the valve.”" },
      { name: "You check", detail: "The original note is right there." },
    ],
  },
  {
    title: "It runs underground.",
    text: "Your notes are on your device first, so losing signal changes nothing.",
    stops: [
      { name: "Works offline", detail: "Write and search in a tunnel." },
      { name: "Stays private", detail: "Never sold, never used for training." },
      { name: "Leaves with you", detail: "Export it all as plain text files." },
    ],
  },
  {
    title: "Two fares.",
    text: "Both include everything on this page, on iPhone, Android, Mac, Windows and the web.",
    stops: [
      { name: "Free", detail: "For your first 500 notes." },
      { name: "$6 a month", detail: "For every note after that." },
    ],
  },
];

export default function Page() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <a href="#top" className={styles.logo}>
          Mull
        </a>
        <a href="#fares">Fares</a>
        <a href="#start" className={styles.headerCta}>
          Start your first note
        </a>
      </header>

      <main id="top">
        <Planner />

        <div className={styles.gather} aria-hidden="true">
          <svg viewBox={`0 0 ${RAIL} ${RAIL}`}>
            {bundle.map((id, i) => (
              <path
                key={id}
                d={roundedPath(
                  [
                    [9000, centre(i)],
                    [centre(i), centre(i)],
                    [centre(i), RAIL + 1],
                  ],
                  RAIL - centre(i),
                )}
                stroke={lines[id].color}
              />
            ))}
          </svg>
        </div>

        {branches.map((branch, i) => {
          const leaving = bundle.length - 1 - i;
          return (
            <Branch
              key={branch.title}
              id={i === branches.length - 1 ? "fares" : undefined}
              staying={bundle.slice(0, leaving)}
              leaving={leaving}
              title={branch.title}
              text={branch.text}
            >
              {branch.stops.map((stop) => (
                <li key={stop.name}>
                  <h3>{stop.name}</h3>
                  <p>{stop.detail}</p>
                </li>
              ))}
            </Branch>
          );
        })}

        <section className={styles.start} id="start">
          <h2 className={styles.h2}>Your first note is the first station.</h2>
          <div>
            <p>
              The map draws itself from there. We’ll email you a link to sign
              in, so there’s no password to forget.
            </p>
            <Signup
              className={styles.form}
              fieldClassName={styles.field}
              buttonClassName={styles.submit}
              messageClassName={styles.message}
            />
          </div>
        </section>
      </main>
    </div>
  );
}

function Branch({
  id,
  staying,
  leaving,
  title,
  text,
  children,
}: {
  id?: string;
  staying: LineId[];
  leaving: number;
  title: string;
  text: string;
  children: ReactNode;
}) {
  const color = lines[bundle[leaving]].color;
  const x = centre(leaving);
  const bar = (i: number) =>
    ({
      left: `${((i * PITCH) / RAIL) * 100}%`,
      width: `${(WIDTH / RAIL) * 100}%`,
      background: lines[bundle[i]].color,
    }) satisfies CSSProperties;

  return (
    <section
      id={id}
      className={styles.branch}
      style={{ "--line": color } as CSSProperties}
    >
      <div className={styles.staying} aria-hidden="true">
        {staying.map((line, i) => (
          <span key={line} style={bar(i)} />
        ))}
      </div>
      <div className={styles.leaving} aria-hidden="true">
        <span style={bar(leaving)} />
      </div>
      <svg
        className={styles.elbow}
        viewBox={`0 0 ${RAIL} ${RAIL}`}
        aria-hidden="true"
      >
        <path
          className={styles.elbowWide}
          stroke={color}
          d={roundedPath([
            [x, -60],
            [x, RAIL - WIDTH / 2 - (RAIL - 8 - x)],
            [RAIL - 8, RAIL - WIDTH / 2],
            [9000, RAIL - WIDTH / 2],
          ], 26)}
        />
        <path
          className={styles.elbowNarrow}
          stroke={color}
          d={roundedPath([
            [x, -60],
            [x, 6],
            [RAIL + 7, RAIL + 13 - x],
            [RAIL + 7, RAIL + 2],
          ], 26)}
        />
      </svg>
      <div className={styles.branchText}>
        <h2 className={styles.h2}>{title}</h2>
        <p>{text}</p>
      </div>
      <ol className={styles.stops}>{children}</ol>
    </section>
  );
}
