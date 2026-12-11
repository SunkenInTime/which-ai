"use client";

import Image from "next/image";
import { ArrowUpRight, BookOpen, FileText, Lightbulb, Network } from "../lucide-icons";
import { EndPage, Header, Site, ToolRow } from "../components/site";
import { useBook } from "../components/notebook";
import "@/generated/scoped-variant-css/without-design-skill/gpt-6.3-astra/source/app/2/neural.css";

function Constellation() {
  const { notes, edit } = useBook();
  const nodes = [
    [notes.find((n) => n.id === "design"), FileText],
    [notes.find((n) => n.id === "ideas"), Lightbulb],
    [notes.find((n) => n.id === "books"), BookOpen],
  ] as const;
  return (
    <div className="constellation">
      <Image
        src="/variants/without-design-skill/gpt-6.3-astra/art/mind.webp"
        width={1254}
        height={1254}
        alt="A web of glowing orange and white strands connecting notes"
        unoptimized
        loading="eager"
      />
      {nodes.map(([sample, Icon], i) => {
        const note = sample || notes[i];
        return (
          note && (
            <button key={i} onClick={() => edit(note)} className={`node node-${i}`}>
              <Icon size={15} />
              <span>{note.title}</span>
              <i />
            </button>
          )
        );
      })}
    </div>
  );
}

function Neural() {
  const { open, edit } = useBook();
  return (
    <>
      <Header theme="neural" />
      <div className="neural-hero">
        <div className="neural-copy">
          <div className="eyebrow">Connected note-taking</div>
          <h1>
            Think in
            <br />
            connections<span>.</span>
          </h1>
          <p>
            Turn scattered notes into a second brain. Capture ideas, discover links, and bring the right
            thought back into focus.
          </p>
          <div className="action-row">
            <button className="primary" onClick={() => edit()}>
              Get started free <ArrowUpRight size={19} />
            </button>
            <button className="secondary" onClick={() => open("graph")}>
              <Network size={19} />
              Explore graph
            </button>
          </div>
        </div>
        <Constellation />
      </div>
      <section id="features" aria-label="Features">
        <ToolRow />
      </section>
      <EndPage theme="neural" title="Follow a new connection." />
    </>
  );
}

export default function Page() {
  return (
    <Site theme="neural">
      <Neural />
    </Site>
  );
}
