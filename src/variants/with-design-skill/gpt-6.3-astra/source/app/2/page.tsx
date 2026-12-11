"use client";

import Image from "next/image";
import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CirclePlay,
  FileText,
  Lightbulb,
  MapPin,
  Network,
  ScanSearch,
  SquarePen,
  Sunrise,
} from "../lucide-icons";
import Showcase, { Header, Footer, usePonder } from "../ui/showcase";
import { samples } from "../ui/content";
import "@/generated/scoped-variant-css/with-design-skill/gpt-6.3-astra/source/app/2/space.css";

const nodes = [
  { title: "Reading list", icon: BookOpen, x: 18, y: 19, dot: [229, 175], id: "reading" },
  { title: "Project ideas", icon: Lightbulb, x: 82, y: 24, dot: [447, 209], id: "studio" },
  { title: "Morning walks", icon: Sunrise, x: 16, y: 67, dot: [188, 375], id: "walks" },
  { title: "Travel notes", icon: MapPin, x: 77, y: 82, dot: [398, 466], id: "travel" },
  { title: "Reflections", icon: FileText, x: 95, y: 53, dot: [501, 314], id: "journal" },
];

function Constellation() {
  const { openNote } = usePonder();
  const [focused, setFocused] = useState("");
  const related = samples.find((n) => n.id === focused)?.links;
  return (
    <div className="constellation" role="group" aria-label="Explore connected notes">
      <Image src="/variants/with-design-skill/gpt-6.3-astra/images/sphere.webp" width={1260} height={1260} priority unoptimized alt="" />
      <svg viewBox="0 0 660 660" fill="none" aria-hidden="true">
        <g stroke="#afc4ff" strokeWidth=".8">
          <ellipse
            cx="330"
            cy="330"
            rx="311"
            ry="281"
            strokeOpacity=".29"
            strokeDasharray="2 5"
            transform="rotate(30 330 330)"
          />
          <ellipse
            cx="330"
            cy="330"
            rx="365"
            ry="207"
            transform="rotate(-34 330 330)"
            strokeOpacity=".29"
          />
          <ellipse
            cx="330"
            cy="330"
            rx="355"
            ry="182"
            transform="rotate(25 330 330)"
            strokeOpacity=".26"
          />
        </g>
        <g fill="#bedaff">
          <circle cx="129" cy="315" r="2.5" />
          <circle cx="87" cy="151" r="2.3" />
          <circle cx="483" cy="83" r="2.5" />
          <circle cx="77" cy="530" r="2" />
          <circle cx="623" cy="276" r="2.7" />
          <circle cx="537" cy="482" r="2" />
        </g>
        {nodes.map(({ id, x, y, dot: [a, b] }) => (
          <g key={id} opacity={focused && focused !== id && !related?.includes(id) ? 0.3 : 1}>
            <path d={`M${x * 6.6} ${y * 6.6}L${a} ${b}`} stroke="#dae4ff" strokeOpacity=".8" />
            <circle cx={a} cy={b} r="11" stroke="#ffffffaa" />
            <circle cx={a} cy={b} r="5" fill="white" className="star-dot" />
            {related?.includes(id) && (
              <path
                d={`M${nodes.find((n) => n.id === focused)?.dot.join(" ")}L${a} ${b}`}
                stroke="white"
                strokeDasharray="4 3"
              />
            )}
          </g>
        ))}
      </svg>
      {nodes.map(({ title, id, icon: Icon, x, y }) => (
        <button
          key={id}
          onClick={() => openNote(id)}
          onFocus={() => setFocused(id)}
          onBlur={() => setFocused("")}
          onMouseEnter={() => setFocused(id)}
          onMouseLeave={() => setFocused("")}
          className={focused && focused !== id && !related?.includes(id) ? "distant" : ""}
          style={{ left: x + "%", top: y + "%" }}
        >
          <Icon size={16} />
          {title}
        </button>
      ))}
    </div>
  );
}

const features = [
  { title: "Quick capture", desc: "Start writing the moment an idea hits.", icon: SquarePen },
  { title: "Two-way links", desc: "Follow a thought from note to note.", icon: Network },
  { title: "Instant search", desc: "Find a passage with just a few words.", icon: ScanSearch },
];

function Space() {
  const { open, openNote } = usePonder();
  return (
    <main className="space-main">
      <section className="space-hero">
        <div>
          <h1>
            Think in
            <br />
            connections.
          </h1>
          <p>
            A second brain for your notes. Capture ideas, link them together, and rediscover what you
            know.
          </p>
          <div className="space-actions">
            <button className="hero-button" onClick={() => openNote("new")}>
              Start for free
              <ArrowRight size={18} />
            </button>
            <button onClick={() => open("tour")}>
              <CirclePlay size={22} strokeWidth={1.5} />
              Take a tour
            </button>
          </div>
        </div>
        <Constellation />
      </section>
      <section id="tools" className="space-tools" aria-label="Tools">
        {features.map(({ title, desc, icon: Icon }, i) => (
          <button key={title} onClick={() => open("tour", i)}>
            <Icon strokeWidth={1.45} size={25} />
            <span>
              <strong>
                {title}
                <ArrowUpRight size={16} />
              </strong>
              {desc}
            </span>
          </button>
        ))}
      </section>
    </main>
  );
}

export default function Night() {
  return (
    <Showcase page={2}>
      <Header
        links={[
          ["Product", "#tools"],
          ["How it works", "tour"],
          ["Pricing", "pricing"],
          ["FAQ", "faq"],
        ]}
      />
      <Space />
      <Footer />
    </Showcase>
  );
}
