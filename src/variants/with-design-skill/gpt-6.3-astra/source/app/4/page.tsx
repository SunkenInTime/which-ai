"use client";

import Image from "next/image";
import { ArrowDownRight, ArrowUpRight, Plus } from "../lucide-icons";
import Showcase, { Header, Footer, Mark, usePonder } from "../ui/showcase";
import "@/generated/scoped-variant-css/with-design-skill/gpt-6.3-astra/source/app/4/poster.css";

const examples = [
  ["Big ideas", "studio"],
  ["Reading lists", "reading"],
  ["Journal entries", "journal"],
  ["Field notes", "walks"],
  ["Travel plans", "travel"],
  ["Observations", "notice"],
];

function Poster() {
  const { openNote, open } = usePonder();
  return (
    <main>
      <section className="poster-intro">
        <div className="poster-copy">
          <h1>
            Keep that
            <br />
            thought.
          </h1>
          <p>
            Ponder is a second brain for creative minds. Save your notes, collect inspiration, and
            connect the dots.
          </p>
          <div className="poster-cta">
            <button className="hero-button" onClick={() => openNote("new")}>
              Try Ponder free <ArrowUpRight size={24} />
            </button>
            <button onClick={() => open("tour")}>How it works</button>
          </div>
        </div>
        <Image
          src="/variants/with-design-skill/gpt-6.3-astra/images/collage.webp"
          width={1060}
          height={1272}
          priority
          unoptimized
          alt="A marble head filled with a flower, Saturn, mountains and a brilliant blue butterfly"
        />
      </section>
      <nav className="poster-strip" aria-label="Examples">
        {examples.map(([title, id]) => (
          <button key={id} onClick={() => openNote(id)}>
            <Mark style={4} />
            {title}
          </button>
        ))}
      </nav>
      <section className="poster-more" id="inside">
        <h2>
          Inside Ponder <ArrowDownRight />
        </h2>
        <div>
          {[
            [
              "A blank page",
              "Start with a single line, a list of books, or an idea for your next project. Everything saves as you type.",
            ],
            [
              "A trail of ideas",
              "Pair a paragraph from your journal with an idea from last year. A link in either note takes you back to the other.",
            ],
            [
              "A searchable archive",
              "Find a line you remember, even if you’ve forgotten the title. Star your favorite notes to keep them within reach.",
            ],
          ].map(([title, body], i) => (
            <details key={title}>
              <summary>
                {title}
                <Plus size={32} />
              </summary>
              <p>{body}</p>
              <button onClick={() => openNote(["new", "walks", "reading"][i])}>
                {i === 0 ? "Start a note" : "See an example"} <ArrowUpRight size={19} />
              </button>
            </details>
          ))}
        </div>
      </section>
    </main>
  );
}

export default function CutAndPaste() {
  return (
    <Showcase page={4}>
      <Header
        links={[
          ["What’s inside", "#inside"],
          ["How it works", "tour"],
          ["Pricing", "pricing"],
          ["FAQ", "faq"],
        ]}
      />
      <Poster />
      <Footer />
    </Showcase>
  );
}
