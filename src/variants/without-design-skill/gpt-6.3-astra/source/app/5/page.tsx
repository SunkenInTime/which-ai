"use client";

import Image from "next/image";
import { ArrowRight, Check, ListTodo, MapPin, Quote, Star } from "../lucide-icons";
import { EndPage, Header, Site, ToolRow } from "../components/site";
import { useBook } from "../components/notebook";
import "@/generated/scoped-variant-css/without-design-skill/gpt-6.3-astra/source/app/5/daydream.css";

const cards = [
  {
    title: "Light & shadow",
    body: "A study in shapes and sunlight.\n\n#design #ideas",
    image: "architecture",
  },
  {
    title: "Weekend list",
    body: "✓ Buy flowers\n✓ Read outside\n☐ Take a long walk\n☐ Call Mom\n\n#journal",
  },
  {
    title: "The Swiss Alps",
    body: "A little cabin, a wildflower meadow, and the sound of cowbells from the next hill over.\n\n#travel #journal",
    image: "alps",
  },
  { title: "A reminder", body: "Leave room for an idea you haven’t had yet.\n\n#ideas" },
  { title: "Tiger lily", body: "A color for the studio wall.\n\n#design #ideas", image: "lily" },
];

function Fan() {
  const { edit } = useBook();
  return (
    <div className="fan" aria-label="Example notes">
      {cards.map((card, i) => (
        <button
          className={`memory memory-${i}`}
          key={card.title}
          onClick={() => edit({ ...card, id: "" })}
          aria-label={`Open ${card.title}`}
        >
          {card.image && (
            <Image
              src={`/variants/without-design-skill/gpt-6.3-astra/art/${card.image}.webp`}
              alt=""
              width={587}
              height={887}
              unoptimized
              loading="eager"
            />
          )}
          {i === 0 && <span>{card.title}</span>}
          {i === 1 && (
            <>
              <ListTodo />
              <strong>{card.title}</strong>
              {card.body
                .split("\n")
                .slice(0, 4)
                .map((task, index) => (
                  <span key={task}>
                    <i>{index < 2 && <Check />}</i>
                    {task.slice(2)}
                  </span>
                ))}
            </>
          )}
          {i === 2 && (
            <span>
              <MapPin />
              {card.title}
            </span>
          )}
          {i === 3 && (
            <>
              <Quote fill="currentColor" />
              <span>{card.body.split("\n")[0]}</span>
              <div className="flourish">〰</div>
            </>
          )}
          {i === 4 && (
            <span>
              <Star fill="white" />
            </span>
          )}
        </button>
      ))}
    </div>
  );
}

function Daydream() {
  const { edit } = useBook();
  return (
    <>
      <div className="sky">
        <Header theme="daydream" />
        <section className="dream-copy">
          <h1>
            Make room <em>to think.</em>
          </h1>
          <p>
            Let Mimo be your second brain. Gather notes, lists, and inspiration in a space that feels
            light.
          </p>
          <button className="primary" onClick={() => edit()}>
            Start for free <ArrowRight size={20} />
          </button>
        </section>
        <Fan />
      </div>
      <section id="features">
        <h2>
          Everything in <em>reach.</em>
        </h2>
        <ToolRow />
      </section>
      <EndPage theme="daydream" title="Ready for a clear head?" />
    </>
  );
}

export default function Page() {
  return (
    <Site theme="daydream">
      <Daydream />
    </Site>
  );
}
