"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  ChevronRight,
  Expand,
  FileText,
  FolderClosed,
  Link2,
  Mic,
  Network,
  PanelLeft,
  Pause,
  Play,
  Plus,
  Search,
  SquarePen,
  Star,
  Sun,
  X,
} from "../lucide-icons";
import Showcase, { Footer, Header, Mark, Questions, usePonder } from "../ui/showcase";
import { samples } from "../ui/content";
import "@/generated/scoped-variant-css/with-design-skill/gpt-6.3-astra/source/app/1/paper.css";

const levels = [
  6, 11, 18, 10, 25, 34, 17, 11, 20, 11, 6, 9, 16, 23, 13, 18, 28, 35, 23, 16, 11, 15, 20, 14, 10, 7, 11,
  18, 27, 17, 10, 16, 12, 7, 4,
];

function VoiceNote() {
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  // Gallery adaptation: stop the voice memo when the gallery moves to another design or page.
  useEffect(() => {
    const element = audio.current;
    return () => element?.pause();
  }, []);
  return (
    <div className="voice-card">
      <audio
        src="/variants/with-design-skill/gpt-6.3-astra/walk.mp3"
        ref={audio}
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
        onEnded={() => setTime(0)}
      />
      <div className="voice-label">
        <Mic size={15} />
        Voice memo<span>0:0{time ? Math.floor(time) : 8}</span>
      </div>
      <button
        aria-label={playing ? "Pause voice memo" : "Play voice memo"}
        onClick={() => {
          if (playing) {
            audio.current?.pause();
          } else {
            void audio.current?.play()?.catch(() => {});
          }
        }}
      >
        <span>
          {playing ? <Pause size={15} fill="currentColor" /> : <Play size={15} fill="currentColor" />}
        </span>
        <span>
          {levels.map((v, i) => (
            <i
              key={i}
              style={{ height: v + "%", opacity: !time || i / levels.length < time / 7.81 ? 1 : 0.3 }}
            />
          ))}
        </span>
      </button>
    </div>
  );
}

function Checklist() {
  const [tasks, setTasks] = useState([true, false, false]);
  return (
    <div className="paper-list">
      <svg viewBox="0 0 42 83" className="paperclip" aria-hidden="true">
        <path
          d="M10 34V18c0-17 24-19 24-1v46c0 20-28 20-28 1V29c0-12 19-14 19 0v30c0 7-9 7-9 1V34"
          stroke="#eb594b"
          strokeWidth="4.5"
          fill="none"
          strokeLinecap="round"
        />
      </svg>
      <strong>Today</strong>
      {["Morning pages", "Read 10 pages", "Sketch ideas"].map((task, i) => (
        <button
          key={task}
          role="checkbox"
          aria-checked={tasks[i]}
          onClick={() => setTasks(tasks.map((v, j) => (i === j ? !v : v)))}
        >
          <span>{tasks[i] && <Check size={22} strokeWidth={3} />}</span>
          {task}
        </button>
      ))}
    </div>
  );
}

function Scraps() {
  const { openNote } = usePonder();
  return (
    <div className="scraps">
      <button className="idea" onClick={() => openNote("studio")} aria-label="Open project ideas">
        <Image
          src="/variants/with-design-skill/gpt-6.3-astra/images/idea.webp"
          width={500}
          height={500}
          unoptimized
          priority
          alt="Ideas for later"
        />
      </button>
      <button
        className="dolomites"
        onClick={() => openNote("travel")}
        aria-label="Open Dolomites itinerary"
      >
        <Image
          src="/variants/with-design-skill/gpt-6.3-astra/images/dolomites.webp"
          width={600}
          height={567}
          unoptimized
          priority
          alt="Taped photo of the Dolomites"
        />
      </button>
      <VoiceNote />
      <Checklist />
      <svg className="loopy-arrow" viewBox="0 0 151 125" aria-hidden="true">
        <path d="M6 4c3 53 70 96 79 59 7-29-60-8-31 28 11 15 44 25 90-3M118 86q17 2 27 0l-15 24" />
      </svg>
      <svg className="blue-flicks" viewBox="0 0 60 60" aria-hidden="true">
        <path d="M16 33 13 8m15 29L41 15m-1 34 14-5" />
      </svg>
      <svg className="blue-stars" viewBox="0 0 83 72" aria-hidden="true">
        <path d="M22 17C20 37 17 40 4 44c15 1 21 7 23 24 0-17 1-23 16-29-15-1-17-4-21-22ZM57 4c0 9-1 14-10 18 8 0 13 5 14 13 1-11 2-14 10-18-10 0-11-2-14-13Z" />
      </svg>
    </div>
  );
}

function PaperHero() {
  const { open, openNote } = usePonder();
  return (
    <section className="paper-hero">
      <Scraps />
      <h1>
        A second brain
        <br />
        for your{" "}
        <span>
          ideas.
          <svg viewBox="0 0 270 27" preserveAspectRatio="none" aria-hidden="true">
            <path d="M3 20C61 1 187-4 265 11q6 2 1 5C175 6 85 11 5 26q-6 .5-2-6Z" />
            <path d="M53 23C95 10 195 7 236 15q4 1 2 3-94-7-185 5Z" />
          </svg>
        </span>
      </h1>
      <p>
        Ponder brings your notes, links, and ideas together in one connected space, so nothing slips
        away.
      </p>
      <div className="paper-actions">
        <button className="hero-button" onClick={() => openNote("new")}>
          Get started free
          <ArrowRight size={19} />
        </button>
        <button className="hero-button" onClick={() => open("tour")}>
          <Play fill="currentColor" strokeWidth={1} size={17} />
          How it works
        </button>
      </div>
    </section>
  );
}

const dots = [
  [22, 50, 5, "#8898f9"],
  [80, 30, 8, "#a695ef"],
  [132, 90, 10, "#5274fc"],
  [189, 38, 6, "#ffad69"],
  [238, 85, 5, "#9d94f3"],
  [74, 122, 7, "#ffb86f"],
  [114, 171, 5, "#c693ed"],
  [187, 143, 8, "#86c9aa"],
  [37, 172, 5, "#77c0ff"],
  [56, 78, 4, "#90c5fd"],
  [156, 19, 3, "#80cba2"],
  [224, 166, 4, "#95b4fa"],
  [38, 126, 3, "#c197ed"],
  [213, 112, 3, "#f6b6cc"],
] as const;
function NoteGraph() {
  return (
    <svg viewBox="0 0 262 192" className="mini-graph" aria-hidden="true">
      {[
        [0, 1],
        [0, 9],
        [1, 2],
        [1, 9],
        [1, 3],
        [2, 3],
        [2, 4],
        [2, 5],
        [2, 6],
        [2, 7],
        [2, 9],
        [2, 10],
        [2, 13],
        [3, 4],
        [3, 10],
        [4, 7],
        [4, 13],
        [5, 6],
        [5, 8],
        [5, 9],
        [5, 12],
        [6, 7],
        [6, 8],
        [7, 11],
        [8, 12],
        [9, 12],
        [11, 13],
      ].map(([a, b]) => (
        <path
          key={a + "-" + b}
          d={`M${dots[a][0]} ${dots[a][1]}L${dots[b][0]} ${dots[b][1]}`}
          stroke="#d4d7e2"
          strokeWidth="1.3"
        />
      ))}
      {dots.map(([x, y, r, color]) => (
        <circle key={x} cx={x} cy={y} r={r} fill={color} />
      ))}
    </svg>
  );
}

function Preview() {
  const { openNote } = usePonder();
  const [selected, setSelected] = useState(0);
  const [favorite, setFavorite] = useState(false);
  const [sidebar, setSidebar] = useState(true);
  const note = samples[selected];
  return (
    <section
      id="preview"
      aria-label="Explore a sample notebook"
      className={"paper-preview" + (sidebar ? "" : " no-sidebar")}
    >
      <aside className="preview-sidebar">
        <div>
          <Mark />
          My workspace
          <button aria-label="Hide sidebar" onClick={() => setSidebar(false)}>
            <PanelLeft size={17} />
          </button>
        </div>
        <button onClick={() => openNote("search")}>
          <Search />
          Search
        </button>
        <button onClick={() => openNote("new")}>
          <SquarePen />
          New note
          <Plus />
        </button>
        <button
          onClick={() => {
            setFavorite(!favorite);
            setSelected(0);
          }}
        >
          <Star />
          Favorites{favorite && <X />}
        </button>
        <h3>
          {favorite ? "Favorites" : "Recent notes"}
          <ChevronDown size={14} />
        </h3>
        {samples.map((s, i) =>
          favorite && !s.favorite ? null : (
            <button
              className={i === selected ? "selected" : ""}
              key={s.id}
              onClick={() => setSelected(i)}
            >
              <FileText />
              {s.title}
            </button>
          ),
        )}
      </aside>
      <div className="preview-main">
        <header>
          {!sidebar && (
            <button aria-label="Show sidebar" onClick={() => setSidebar(true)}>
              <PanelLeft size={16} />
            </button>
          )}
          <FolderClosed size={16} />
          All notes
          <ChevronRight size={15} />
          <span>{note.title}</span>
          <button onClick={() => openNote(note.id)} aria-label="Open note in app">
            <Expand size={17} />
          </button>
        </header>
        <article>
          <h2>
            <Sun size={34} />
            {note.title}
          </h2>
          {note.body
            .split("\n\n")
            .map((paragraph, i) =>
              note.id === "notice" && i === 1 ? (
                <h3 key={i}>{paragraph}</h3>
              ) : (
                <p key={i}>{paragraph}</p>
              ),
            )}
          <button onClick={() => openNote(note.id)}>
            Open note
            <ArrowUpRight size={16} />
          </button>
        </article>
      </div>
      <aside className="preview-related">
        <header>
          <Network size={16} />
          Connections
        </header>
        <NoteGraph />
        <h3>
          <Link2 size={16} />
          Linked notes
        </h3>
        {note.links.map((id) => (
          <button
            key={id}
            onClick={() => {
              setSelected(samples.findIndex((s) => s.id === id));
              setFavorite(false);
            }}
          >
            <FileText size={15} />
            {samples.find((s) => s.id === id)?.title}
          </button>
        ))}
      </aside>
    </section>
  );
}

export default function Paper() {
  return (
    <Showcase page={1}>
      <Header
        links={[
          ["Features", "features"],
          ["How it works", "tour"],
          ["Pricing", "pricing"],
          ["FAQ", "#faq"],
        ]}
      />
      <main>
        <PaperHero />
        <Preview />
        <section className="paper-faq" id="faq">
          <h2>Good to know.</h2>
          <Questions />
        </section>
      </main>
      <Footer />
    </Showcase>
  );
}
