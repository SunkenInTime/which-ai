"use client";

import Image from "next/image";
import { useState } from "react";
import {
  ArrowRight,
  FileText,
  House,
  LayoutGrid,
  List,
  Network,
  PanelLeft,
  Pin,
  Play,
  Plus,
  Search,
  Star,
  LayoutTemplate,
} from "../lucide-icons";
import { Site, Header, EndPage, ToolRow } from "../components/site";
import { useBook } from "../components/notebook";
import { Sketch, Sun } from "../components/illustrations";
import "@/generated/scoped-variant-css/without-design-skill/gpt-6.3-astra/source/app/1/playroom.css";

function Portrait() {
  return (
    <svg width="32" viewBox="0 0 40 40" fill="none" aria-hidden>
      <clipPath id="frame">
        <circle cx="20" cy="20" r="20" />
      </clipPath>
      <g clipPath="url(#frame)">
        <circle cx="20" cy="20" r="20" fill="#c5b5f9" />
        <path d="M8 25C1 19 9 5 16 7 21 2 35 8 31 15S17 31 8 25Z" fill="#161616" />
        <path
          d="M14 26c-6-7 1-8 2-6l1-5q7 1 11-3l1 6 3 4-3 1q1 7-7 7l1 4-11-1Z"
          fill="white"
          stroke="#161616"
          strokeWidth="1.6"
        />
        <path d="M12 30Q3 32 3 44h32q-2-11-13-12-3 5-10-2" fill="#171717" />
        <path
          d="M24 25q1 2 4 1M24 19v1M28 18v1"
          stroke="#161616"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}

function Dashboard() {
  const { open, edit, notes } = useBook();
  const [list, setList] = useState(false);
  const [collapsed, collapse] = useState(false);
  const pinned = notes.filter((n) => n.pinned).slice(0, 3);
  return (
    <div className="dashboard-wrap">
      <div className={`dashboard${collapsed ? " compact" : ""}`}>
        <aside>
          <div className="profile">
            <Portrait />
            <strong>Alex’s space</strong>
            <button
              onClick={() => collapse(!collapsed)}
              aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            >
              <PanelLeft size={17} />
            </button>
          </div>
          <button className="home-link" onClick={() => open("notes")} aria-label="Home">
            <House />
            Home
          </button>
          <button onClick={() => open("search")} aria-label="Search">
            <Search />
            Search
          </button>
          <button onClick={() => open("notes")} aria-label="All notes">
            <FileText />
            All notes
          </button>
          <button onClick={() => open("graph")} aria-label="Graph view">
            <Network />
            Graph view
          </button>
          <button onClick={() => open("templates")} aria-label="Templates">
            <LayoutTemplate />
            Templates
          </button>
          <div className="favorites">
            <Star size={15} />
            Favorites
          </div>
          {pinned.map((n) => (
            <button key={n.id} onClick={() => edit(n)}>
              <Sketch kind={n.id} />
              {n.title}
            </button>
          ))}
        </aside>
        <div className="desk">
          <div className="greeting">
            <h2>
              Good morning, Alex
              <Sun />
            </h2>
            <button onClick={() => edit()} className="new-note">
              <Plus size={17} />
              New note
            </button>
          </div>
          <div className="view-tools">
            <button className="pinned-link" onClick={() => open("pinned")}>
              <Pin size={17} />
              Pinned notes
            </button>
            <button aria-label="Grid view" aria-pressed={!list} onClick={() => setList(false)}>
              <LayoutGrid size={17} />
            </button>
            <button aria-label="List view" aria-pressed={list} onClick={() => setList(true)}>
              <List size={18} />
            </button>
          </div>
          <div className={list ? "tiles lines" : "tiles"}>
            {pinned.map((n) => (
              <button className="tile" key={n.id} onClick={() => edit(n)}>
                <Sketch kind={n.id} />
                <strong>{n.title}</strong>
                <p>{n.body.split("\n")[0]}</p>
              </button>
            ))}
            {!pinned.length && (
              <button className="tile" onClick={() => open("notes")}>
                Choose a note to pin
              </button>
            )}
          </div>
          <div className="recent">
            <FileText size={17} />
            Recent notes
          </div>
          {notes
            .filter((n) => !n.pinned)
            .slice(0, 3)
            .map((n) => (
              <button className="recent-note" key={n.id} onClick={() => edit(n)}>
                {n.title} <span>{n.date || n.body.match(/#\w+/)?.[0]}</span>
              </button>
            ))}
        </div>
      </div>
    </div>
  );
}

function Doodles() {
  return (
    <div className="doodles" aria-hidden>
      <Image
        className="writer"
        src="/variants/without-design-skill/gpt-6.3-astra/art/write.webp"
        alt=""
        width={887}
        height={887}
        unoptimized
        loading="eager"
      />
      <Image
        className="reader"
        src="/variants/without-design-skill/gpt-6.3-astra/art/read.webp"
        alt=""
        width={887}
        height={887}
        unoptimized
        loading="eager"
      />
      <svg className="glints" viewBox="0 0 68 67" fill="#141414">
        <path d="M25 0q0 26 22 28Q25 31 22 57 21 31 0 28 21 26 25 0M54 35q1 14 14 15-13 1-15 17-1-16-13-17 13-2 14-15" />
      </svg>
      <svg
        className="loopy"
        viewBox="0 0 115 80"
        fill="none"
        stroke="#141414"
        strokeWidth="3.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M110 5C94 46 46 58 50 26 54-5 101 44 6 69M18 50 5 69l22 5" />
      </svg>
      <svg
        className="lilac-star"
        viewBox="0 0 52 58"
        stroke="#151515"
        strokeWidth="2.6"
        strokeLinejoin="round"
        fill="#b7a2ff"
      >
        <path d="M31 3Q28 28 49 32 26 32 22 55 23 31 3 26 25 27 31 3Z" />
      </svg>
      <svg
        className="butter-star"
        viewBox="0 0 52 58"
        stroke="#151515"
        strokeWidth="3.2"
        strokeLinejoin="round"
        fill="#ffce48"
      >
        <path d="M21 3Q26 27 49 27 30 32 29 55 24 33 3 31 23 25 21 3Z" />
      </svg>
    </div>
  );
}

function Playroom() {
  const { open, edit } = useBook();
  return (
    <>
      <Header theme="playroom" />
      <div className="play-stage">
        <section className="play-hero">
          <Doodles />
          <h1>
            Your second brain,
            <br />
            made{" "}
            <span>
              simple
              <svg viewBox="0 0 300 30" fill="none" preserveAspectRatio="none" aria-hidden>
                <path
                  d="M4 23C50 10 147 1 235 5C257 6 288 9 296 13C302 16 298 20 293 20C210 13 111 18 9 29C2 30-2 26 4 23Z"
                  fill="#baa5ff"
                />
              </svg>
            </span>
            .
          </h1>
          <p>
            Mimo brings your notes, ideas, and everyday thoughts together in one beautifully connected
            space.
          </p>
          <div className="action-row">
            <button className="primary" onClick={() => edit()}>
              Get started for free <ArrowRight size={20} />
            </button>
            <button className="secondary" onClick={() => open("tour")}>
              <Play size={16} fill="currentColor" />
              See how it works
            </button>
          </div>
        </section>
        <Dashboard />
      </div>
      <section className="play-features" id="features">
        <h2>From a spark to a plan.</h2>
        <ToolRow />
      </section>
      <EndPage theme="playroom" title="Give your ideas a home." />
    </>
  );
}

export default function Page() {
  return (
    <Site theme="playroom">
      <Playroom />
    </Site>
  );
}
