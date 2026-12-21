import type { Metadata } from "next";
import { FAQ } from "../_shared/faq";
import { Reveal } from "../_shared/Reveal";
import {
  AskMap,
  FirstDot,
  Hero,
  Hubs,
  MapProvider,
  Paths,
  PlainText,
  Suggestions,
  Timeline,
} from "./Sections";
import s from "./page.module.css";

export const metadata: Metadata = { title: "Constellation" };

export default function Page() {
  return (
    <div className={`font-sonnet-taste-2 ${s.page}`}>
      <header className={s.nav}>
        <a href="#map" className={s.brand}>
          <svg width="26" height="26" viewBox="0 0 26 26" aria-hidden="true">
            <path d="M5 19 12 6l9 11Z" fill="none" stroke="currentColor" strokeWidth="1.5" />
            <circle cx="5" cy="19" r="3.5" fill="#6fd3bf" />
            <circle cx="12" cy="6" r="3.5" fill="#ffb648" />
            <circle cx="21" cy="17" r="3.5" fill="#f28a6b" />
          </svg>
          Annex
        </a>
        <nav aria-label="Page">
          <a href="#paths">Trails</a>
          <a href="#year">Your year</a>
          <a href="#ask">Ask</a>
          <a href="#questions">Questions</a>
        </nav>
        <a href="#start" className={s.action}>
          Add a note
        </a>
      </header>

      <MapProvider>
        <main>
          <Hero />

          <section id="paths" className={s.section}>
            <Reveal className={s.head}>
              <h2>Find the way from one idea to another</h2>
              <p>Choose two notes and Annex walks the links between them.</p>
            </Reveal>
            <Paths />
          </section>

          <section className={`${s.section} ${s.raised}`}>
            <Reveal className={s.head}>
              <h2>Links you haven’t made yet</h2>
              <p>
                When one note names another, Annex offers to join them. The
                map above updates.
              </p>
            </Reveal>
            <Suggestions />
          </section>

          <section id="year" className={s.section}>
            <Reveal className={s.head}>
              <h2>Watch a year of notes join up</h2>
              <p>Drag through the months of this sample collection.</p>
            </Reveal>
            <Timeline />
          </section>

          <section className={`${s.section} ${s.split}`}>
            <Reveal className={s.head}>
              <h2>Your real subjects rise to the top</h2>
              <p>
                The notes with the most links are usually what you keep
                thinking about.
              </p>
            </Reveal>
            <Hubs />
          </section>

          <section id="ask" className={`${s.section} ${s.raised}`}>
            <Reveal className={s.head}>
              <h2>Ask, and see which notes answered</h2>
              <p>The sources light up, so you can open them and check.</p>
            </Reveal>
            <AskMap />
          </section>

          <section className={s.section}>
            <Reveal className={s.head}>
              <h2>Under the map, plain text</h2>
              <p>
                Each note is a Markdown file on your computer. The lines on the
                map are the links written inside them.
              </p>
            </Reveal>
            <PlainText />
          </section>

          <section id="questions" className={s.section}>
            <h2 className={s.faqTitle}>Questions</h2>
            <dl className={s.faq}>
              {FAQ.map(({ q, a }) => (
                <div key={q}>
                  <dt>{q}</dt>
                  <dd>{a}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section id="start" className={s.close}>
            <h2>Put your first dot on the map</h2>
            <FirstDot />
          </section>
        </main>
      </MapProvider>

      <footer className={s.footer}>
        <strong>Annex</strong>
        <span>A design concept. All notes shown are sample data.</span>
      </footer>
    </div>
  );
}
