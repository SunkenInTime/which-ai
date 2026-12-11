"use client";

import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, PenLine } from "../lucide-icons";
import Showcase, { Footer, Header, Questions, usePonder } from "../ui/showcase";
import "@/generated/scoped-variant-css/with-design-skill/gpt-6.3-astra/source/app/5/shelf.css";

const books = [
  { title: "Reading", id: "reading", color: "wine" },
  { title: "Field notes", id: "walks", color: "moss" },
  { title: "Journal", id: "journal", color: "orange" },
  { title: "Travels", id: "travel", color: "blue" },
  { title: "Ideas", id: "studio", color: "cream" },
];

function Stamp({ id }: { id: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.45"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {id === "reading" && (
        <>
          <path d="M50 82C43 75 30 72 9 72V28q28 0 41 10 13-10 41-10v44q-28 0-41 10Zm0-44v44M17 28V17q21 2 33 14 12-12 33-14v11M9 34H4v45q24-3 46 6 22-9 46-6V34h-5" />
          {Array.from({ length: 7 }, (_, i) => (
            <path key={i} transform={`translate(0 ${4.5 * i})`} d="M15 36q18-.5 29 5m12 0q11-5.5 29-5" />
          ))}
        </>
      )}
      {id === "walks" && (
        <>
          <g transform="rotate(21 50 50)">
            <path d="M50 96V22M50 22Q40 14 50 1Q60 14 50 22Z" />
            {Array.from({ length: 4 }, (_, i) => (
              <g key={i} transform={`translate(50 ${30 + i * 17}) scale(${0.78 + i * 0.075})`}>
                <path d="M0 0Q19 1 27-19Q8-18 0 0ZM0 7Q-19 8-27-12Q-8-11 0 7Z" />
              </g>
            ))}
          </g>
        </>
      )}
      {id === "journal" && (
        <>
          <circle cx="50" cy="50" r="19" />
          <circle cx="50" cy="50" r="16" />
          {Array.from({ length: 60 }, (_, i) => (
            <path
              key={i}
              transform={`rotate(${6 * i} 50 50)`}
              d={i % 2 === 0 ? "M50 27V4" : "M50 28V13"}
            />
          ))}
        </>
      )}
      {id === "travel" && (
        <>
          <circle cx="50" cy="50" r="44" />
          <circle cx="61" cy="31" r="8" />
          <path d="m7 56 30-33 21 31 13-12 20 20M37 23 19 66l19-19-7 20 14-11 8 9 18-23-4 16 6-4 13 15M11 70h78M18 78h64M24 85h52M35 90h30" />
          {Array.from({ length: 5 }, (_, i) => (
            <path key={i} transform={`translate(${i * 2} ${i * 2.7})`} d="m14 56 12-13" />
          ))}
        </>
      )}
      {id === "studio" && (
        <>
          {Array.from({ length: 16 }, (_, i) => (
            <ellipse key={i} rx="19" ry="43" cx="50" cy="50" transform={`rotate(${11.25 * i} 50 50)`} />
          ))}
        </>
      )}
    </svg>
  );
}

function Shelf() {
  const { openNote } = usePonder();
  const [index, setIndex] = useState(2);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const change = (direction: number) => setIndex((index + direction + books.length) % books.length);
  return (
    <section className="shelf" aria-label="Sample notebooks" id="library">
      <div
        className="collection"
        onTouchStart={({ touches }) => {
          touchStart.current = { x: touches[0].clientX, y: touches[0].clientY };
        }}
        onTouchEnd={({ changedTouches }) => {
          if (!touchStart.current) return;
          const dx = changedTouches[0].clientX - touchStart.current.x;
          const dy = changedTouches[0].clientY - touchStart.current.y;
          if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) change(dx > 0 ? -1 : 1);
          touchStart.current = null;
        }}
      >
        {books.map(({ title, id, color }, i) => {
          const position = ((i - index + 7) % 5) - 2;
          return (
            <button
              className={"cover " + color}
              data-index={position}
              key={id}
              aria-label={"Open " + title + " notebook"}
              onClick={() => openNote(id)}
            >
              <span className="ribbon" />
              <span className="linen">
                <strong>{title}</strong>
                <Stamp id={id} />
                <span>Ponder</span>
              </span>
              <span className="elastic" />
            </button>
          );
        })}
      </div>
      <div className="shelf-controls">
        <button onClick={() => change(-1)} aria-label="Previous notebook">
          <ArrowLeft size={18} />
        </button>
        <span aria-live="polite">
          Explore <button onClick={() => openNote(books[index].id)}>{books[index].title}</button>
        </span>
        <button onClick={() => change(1)} aria-label="Next notebook">
          <ArrowRight size={18} />
        </button>
      </div>
    </section>
  );
}

function Library() {
  const { openNote } = usePonder();
  return (
    <main>
      <section className="shelf-title">
        <h1>One mind. Many notebooks.</h1>
        <p>
          Give every thought a home. Ponder connects all your notes, from daily reflections to your next
          big idea.
        </p>
        <button className="hero-button" onClick={() => openNote("new")}>
          <PenLine size={17} />
          Write your first note
        </button>
      </section>
      <Shelf />
      <section id="answers" className="shelf-faq">
        <h2>About Ponder</h2>
        <Questions />
      </section>
    </main>
  );
}

export default function Books() {
  return (
    <Showcase page={5}>
      <Header
        links={[
          ["Notebooks", "#library"],
          ["How it works", "tour"],
          ["Pricing", "pricing"],
          ["FAQ", "#answers"],
        ]}
      />
      <Library />
      <Footer />
    </Showcase>
  );
}
