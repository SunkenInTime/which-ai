"use client";

import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import { Signup } from "../_shared/signup";
import { House } from "./house";
import {
  frames,
  tour,
  wholeHouse,
  type Rect,
  type RoomId,
} from "./rooms";
import styles from "./house.module.css";

const useIsoLayoutEffect =
  typeof window === "undefined" ? useEffect : useLayoutEffect;

type Stop = "outside" | RoomId;

const stopOrder: Stop[] = ["outside", ...tour.map((r) => r.id), "bedroom"];

const everyLitRoom: RoomId[] = ["hall", "kitchen", "study", "attic", "cellar"];

function frameFor(stop: Stop): Rect {
  return stop === "outside" ? wholeHouse : frames[stop];
}

export function Walk() {
  const stage = useRef<HTMLDivElement>(null);
  const walk = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState<{ w: number; h: number } | null>(null);
  const [stop, setStop] = useState<Stop>("outside");
  const [walking, setWalking] = useState(false);

  useIsoLayoutEffect(() => {
    const el = stage.current!;
    const measure = () => setSize({ w: el.clientWidth, h: el.clientHeight });
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const next = (entry.target as HTMLElement).dataset.stop as Stop;
          setStop(next);
          if (next !== "outside") setWalking(true);
        }
      },
      { rootMargin: "-55% 0px -45% 0px" },
    );
    walk.current!
      .querySelectorAll("section[data-stop]")
      .forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  function goTo(id: Stop) {
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    walk
      .current!.querySelector(`section[data-stop="${id}"]`)
      ?.scrollIntoView({ behavior: calm ? "auto" : "smooth" });
  }

  let camera: CSSProperties | undefined;
  if (size) {
    const frame = frameFor(stop);
    const fit = Math.min(size.w / frame.w, size.h / frame.h);
    // Rooms get a sliver of their neighbours round the edge.
    const k = stop === "outside" ? fit : fit * 0.97;
    const x = size.w / 2 - (frame.x + frame.w / 2) * k;
    const y = size.h / 2 - (frame.y + frame.h / 2) * k;
    camera = { transform: `translate(${x}px, ${y}px) scale(${k})` };
  }

  // Every lamp is on from the street. Inside, only the room you're in.
  const lit = new Set<RoomId>(stop === "outside" ? everyLitRoom : [stop]);

  return (
    <div ref={walk} className={styles.walk} data-stop={stop}>
      <div ref={stage} className={styles.stage} aria-hidden="true">
        <svg
          viewBox={
            size
              ? `0 0 ${size.w} ${size.h}`
              : `0 0 ${wholeHouse.w} ${wholeHouse.h}`
          }
        >
          <g
            className={styles.camera}
            data-walking={walking || undefined}
            style={camera}
          >
            <House
              lit={lit}
              active={stop === "outside" ? null : stop}
              onPick={goTo}
            />
          </g>
        </svg>
      </div>

      <div className={styles.text}>
        <section
          data-stop="outside"
          className={styles.outside}
        >
          <h1 className={styles.h1}>Give every thought a room.</h1>
          <p>
            Roman orators learned long speeches by walking through an imagined
            house and leaving one idea in each room. Mull is a note-taking app
            that builds the house for you, and remembers where everything is.
          </p>
          <nav aria-label="Rooms">
            <ul className={styles.rooms}>
              {tour.map((room) => (
                <li key={room.id}>
                  <a
                    href={`#${room.id}`}
                    onClick={(event) => {
                      event.preventDefault();
                      goTo(room.id);
                    }}
                  >
                    {room.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </section>

        {tour.map((room) => (
          <section
            key={room.id}
            id={room.id}
            data-stop={room.id}
          >
            <h2 className={styles.h2}>{room.title}</h2>
            <p>{room.text}</p>
          </section>
        ))}

        <section id="start" data-stop="bedroom">
          <h2 className={styles.h2}>Go to sleep. The house remembers.</h2>
          <p>
            Your first 500 notes are free. After that it’s $6 a month, on
            iPhone, Android, Mac, Windows and the web.
          </p>
          <Signup
            className={styles.form}
            fieldClassName={styles.field}
            buttonClassName={styles.submit}
            messageClassName={styles.message}
          />
        </section>
      </div>

      <p className={styles.srOnly} aria-live="polite">
        {stop !== "outside" &&
          `Room ${stopOrder.indexOf(stop)} of ${stopOrder.length - 1}`}
      </p>
    </div>
  );
}
