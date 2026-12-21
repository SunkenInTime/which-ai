import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { FAQ } from "../_shared/faq";
import { Reveal } from "../_shared/Reveal";
import {
  AskBox,
  BoxProvider,
  CardOrFile,
  Desk,
  DrawOld,
  Drawer,
  StartButton,
  WriteCard,
} from "./CardBox";
import s from "./page.module.css";

export const metadata: Metadata = { title: "Card box" };

const HISTORY = [
  {
    year: 1686,
    who: "John Locke",
    what: "publishes a way to index a commonplace book, so a copied passage can be found again.",
  },
  {
    year: 1945,
    who: "Vannevar Bush",
    what: "imagines the memex, a desk that follows trails between everything you have read.",
  },
  {
    year: 1952,
    who: "Niklas Luhmann",
    what: "is filling a box of linked cards. It grows to about 90,000.",
  },
  {
    year: 2026,
    who: "You",
    what: "write one card, and the box remembers what it belongs with.",
  },
];

/** Where a year falls on the line from 1680 to 2030. */
const along = (year: number) => `${((year - 1680) / 350) * 100}%`;

export default function Page() {
  return (
    <div className={`font-sonnet-taste-3 ${s.page}`}>
      <header className={s.nav}>
        <a href="#desk" className={s.brand}>
          Annex
        </a>
        <nav aria-label="Page">
          <a href="#write">Write a card</a>
          <a href="#drawer">The drawer</a>
          <a href="#ask">Ask the box</a>
          <a href="#questions">Questions</a>
        </nav>
      </header>

      <BoxProvider>
        <main>
          <section id="desk" className={s.hero}>
            <Desk>
              <h1>One thought, one card</h1>
              <p>
                Annex keeps each note small and ties it to the others, so you
                can pull one out and find the rest.
              </p>
              <a href="#write" className={s.button}>
                Write a card
              </a>
            </Desk>
          </section>

          <section id="write" className={s.section}>
            <Reveal className={s.head}>
              <h2>Write it before it goes</h2>
              <p>A title and a few lines are enough. Filing can wait.</p>
            </Reveal>
            <WriteCard />
          </section>

          <section id="drawer" className={`${s.section} ${s.wood}`}>
            <Reveal className={s.head}>
              <h2>Pull open the drawer</h2>
              <p>Every card is here. Pick a divider, then lift a card to read it.</p>
            </Reveal>
            <Drawer />
          </section>

          <section className={s.section}>
            <Reveal className={s.head}>
              <h2>People have wanted this for a long time</h2>
            </Reveal>
            <Reveal>
              <ol className={s.history}>
                {HISTORY.map((h) => (
                  <li key={h.year} style={{ "--at": along(h.year) } as CSSProperties}>
                    <time>{h.year === 1952 ? "1950s" : h.year === 2026 ? "Now" : h.year}</time>
                    <p>
                      <strong>{h.who}</strong> {h.what}
                    </p>
                  </li>
                ))}
              </ol>
            </Reveal>
          </section>

          <section id="ask" className={`${s.section} ${s.green}`}>
            <Reveal className={s.head}>
              <h2>Ask the box a question</h2>
              <p>It answers from your cards and lays them on the table.</p>
            </Reveal>
            <AskBox />
          </section>

          <section className={`${s.section} ${s.half}`}>
            <Reveal className={s.head}>
              <h2>Every card is also a plain file</h2>
              <p>
                Annex saves each one as Markdown in a folder on your computer.
                You can read it without Annex.
              </p>
            </Reveal>
            <CardOrFile />
          </section>

          <section className={`${s.section} ${s.half} ${s.flipSides}`}>
            <Reveal className={s.head}>
              <h2>Meet a card you forgot</h2>
              <p>
                Old cards come back up, so a thought from spring can help with
                this week’s work.
              </p>
            </Reveal>
            <DrawOld />
          </section>

          <section id="questions" className={s.section}>
            <Reveal className={s.head}>
              <h2>Questions</h2>
            </Reveal>
            <div className={s.faq}>
              {FAQ.map(({ q, a }) => (
                <details key={q}>
                  <summary>{q}</summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
          </section>

          <section className={s.close}>
            <h2>A box starts with one card</h2>
            <StartButton />
          </section>
        </main>
      </BoxProvider>

      <footer className={s.footer}>
        <strong>Annex</strong>
        <span>A design concept. All cards shown are sample data.</span>
      </footer>
    </div>
  );
}
