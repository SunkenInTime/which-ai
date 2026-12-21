"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./constellation.module.css";

type Cluster = "mind" | "writing" | "work" | "life";

type Note = {
  title: string;
  cluster: Cluster;
  /** Home position as a fraction of the canvas. */
  x: number;
  y: number;
  snippet: string;
  links: string[];
};

const COLORS: Record<Cluster, string> = {
  mind: "94, 234, 212",
  writing: "167, 139, 250",
  work: "251, 191, 36",
  life: "244, 114, 182",
};

const CLUSTER_NAMES: Record<Cluster, string> = {
  mind: "Mind",
  writing: "Writing",
  work: "Work",
  life: "Life",
};

const NOTES: Note[] = [
  { title: "Spaced repetition", cluster: "mind", x: 0.55, y: 0.34, snippet: "Review just before you forget. Each successful recall earns a longer gap.", links: ["Sleep & recall", "Memory palace", "Onboarding redesign", "Learning Japanese"] },
  { title: "Sleep & recall", cluster: "mind", x: 0.72, y: 0.14, snippet: "Study, sleep, then test yourself. Not the other way round.", links: ["Morning pages"] },
  { title: "Memory palace", cluster: "mind", x: 0.84, y: 0.36, snippet: "Places are cheap to remember. Hang new ideas on rooms you already know.", links: ["Trip: Kyoto"] },
  { title: "Morning pages", cluster: "writing", x: 0.3, y: 0.16, snippet: "Three pages before the phone. Most of it is noise; keep the one good line.", links: ["Essay: attention", "Voice & rhythm"] },
  { title: "Essay: attention", cluster: "writing", x: 0.47, y: 0.08, snippet: "Draft 3. The argument finally turns on the gardening metaphor.", links: ["Attention is a garden"] },
  { title: "Voice & rhythm", cluster: "writing", x: 0.13, y: 0.34, snippet: "Read it aloud. Where you stumble, the reader will too.", links: ["Attention is a garden"] },
  { title: "Attention is a garden", cluster: "writing", x: 0.36, y: 0.46, snippet: "Whatever you water grows, weeds included.", links: ["Garden plan", "Spaced repetition"] },
  { title: "Onboarding redesign", cluster: "work", x: 0.68, y: 0.6, snippet: "New hires lose week one. What if we brought it back in week three?", links: ["Decision log", "Team rituals"] },
  { title: "Decision log", cluster: "work", x: 0.86, y: 0.7, snippet: "Write down why, not just what. Future you will ask.", links: ["Team rituals"] },
  { title: "Team rituals", cluster: "work", x: 0.7, y: 0.86, snippet: "Friday demos survived three reorgs. Find out why.", links: [] },
  { title: "Garden plan", cluster: "life", x: 0.2, y: 0.64, snippet: "Beans along the north fence. Tomatoes need the afternoon sun.", links: ["Sourdough"] },
  { title: "Sourdough", cluster: "life", x: 0.14, y: 0.85, snippet: "78% hydration. Cold proof overnight. Stop opening the oven.", links: [] },
  { title: "Trip: Kyoto", cluster: "life", x: 0.44, y: 0.86, snippet: "Moss garden needs a booking. Go early, walk home along the river.", links: ["Learning Japanese", "Garden plan"] },
  { title: "Learning Japanese", cluster: "life", x: 0.5, y: 0.66, snippet: "Twenty cards a day. Grammar from reading, not tables.", links: [] },
];

const INDEX = new Map(NOTES.map((n, i) => [n.title, i]));

const EDGES: [number, number][] = NOTES.flatMap((n, i) =>
  n.links.map((t) => [i, INDEX.get(t)!] as [number, number]),
);

const NEIGHBORS: number[][] = NOTES.map((_, i) =>
  EDGES.filter(([a, b]) => a === i || b === i).map(([a, b]) => (a === i ? b : a)),
);

/** Small deterministic PRNG so the sky looks the same on every visit. */
function seeded(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Unlabelled fragments orbiting each note. */
const DUST = (() => {
  const rand = seeded(7);
  return NOTES.flatMap((_, parent) =>
    Array.from({ length: 6 }, () => ({
      parent,
      angle: rand() * Math.PI * 2,
      radius: 22 + rand() * 58,
      size: 0.8 + rand() * 1.4,
      speed: 0.03 + rand() * 0.09,
    })),
  );
})();

export default function Graph() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [selected, setSelected] = useState(0);
  const [hovered, setHovered] = useState<number | null>(null);
  const activeRef = useRef(0);

  const active = hovered ?? selected;
  const note = NOTES[active];

  useEffect(() => {
    activeRef.current = active;
  }, [active]);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const font = getComputedStyle(canvas).fontFamily;

    let width = 0;
    let height = 0;
    let frame = 0;
    let visible = true;
    let drag: { index: number; moved: boolean; startX: number; startY: number } | null = null;

    const pos = NOTES.map(() => ({ x: 0, y: 0 }));

    // Keep labels inside the canvas on narrow screens.
    const home = (i: number) => {
      const pad = Math.min(56, width * 0.13);
      return {
        x: pad + NOTES[i].x * (width - pad * 2),
        y: 24 + NOTES[i].y * (height - 64),
      };
    };

    function resize() {
      const rect = canvas.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      width = rect.width;
      height = rect.height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      pos.forEach((p, i) => Object.assign(p, home(i)));
    }

    function draw(time: number) {
      const t = still ? 0 : time / 1000;
      const current = activeRef.current;
      const near = new Set([current, ...NEIGHBORS[current]]);

      pos.forEach((p, i) => {
        if (drag?.index === i) return;
        const h = home(i);
        const tx = h.x + (still ? 0 : Math.sin(t * 0.45 + i * 1.7) * 7);
        const ty = h.y + (still ? 0 : Math.cos(t * 0.38 + i * 2.3) * 7);
        p.x += (tx - p.x) * 0.06;
        p.y += (ty - p.y) * 0.06;
      });

      ctx.clearRect(0, 0, width, height);

      for (const d of DUST) {
        const p = pos[d.parent];
        const a = d.angle + t * d.speed;
        const x = p.x + Math.cos(a) * d.radius;
        const y = p.y + Math.sin(a) * d.radius;
        const lit = d.parent === current;
        const color = COLORS[NOTES[d.parent].cluster];
        ctx.strokeStyle = `rgba(${color}, ${lit ? 0.3 : 0.07})`;
        ctx.lineWidth = 0.6;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(x, y);
        ctx.stroke();
        ctx.fillStyle = `rgba(${color}, ${lit ? 0.9 : 0.4})`;
        ctx.beginPath();
        ctx.arc(x, y, d.size, 0, Math.PI * 2);
        ctx.fill();
      }

      for (const [a, b] of EDGES) {
        const lit = a === current || b === current;
        const from = pos[a === current || !lit ? a : b];
        const to = pos[a === current || !lit ? b : a];
        ctx.strokeStyle = lit ? `rgba(${COLORS[NOTES[current].cluster]}, 0.75)` : "rgba(160, 170, 230, 0.16)";
        ctx.lineWidth = lit ? 1.5 : 1;
        ctx.beginPath();
        ctx.moveTo(from.x, from.y);
        ctx.lineTo(to.x, to.y);
        ctx.stroke();

        if (lit && !still) {
          // A pulse travelling outward along each live connection.
          const k = (t * 0.55 + (a + b) * 0.13) % 1;
          ctx.fillStyle = "rgba(255, 255, 255, 0.9)";
          ctx.beginPath();
          ctx.arc(from.x + (to.x - from.x) * k, from.y + (to.y - from.y) * k, 2, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.textAlign = "center";
      NOTES.forEach((n, i) => {
        const p = pos[i];
        const color = COLORS[n.cluster];
        const isCurrent = i === current;
        const lit = near.has(i);
        const glow = isCurrent ? 34 : lit ? 22 : 15;

        const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, glow);
        gradient.addColorStop(0, `rgba(${color}, ${isCurrent ? 0.65 : 0.38})`);
        gradient.addColorStop(1, `rgba(${color}, 0)`);
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(p.x, p.y, glow, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = `rgb(${color})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, isCurrent ? 7 : 4.5, 0, Math.PI * 2);
        ctx.fill();

        const small = width < 460;
        if (small && !lit) return;
        ctx.font = `${isCurrent ? 600 : 400} ${small ? 11 : 12}px ${font}`;
        ctx.fillStyle = `rgba(232, 234, 255, ${isCurrent ? 1 : lit ? 0.9 : 0.45})`;
        const half = ctx.measureText(n.title).width / 2;
        const x = Math.min(width - half - 2, Math.max(half + 2, p.x));
        ctx.fillText(n.title, x, p.y + (isCurrent ? 26 : 20));
      });
    }

    function loop(time: number) {
      if (visible) draw(time);
      frame = requestAnimationFrame(loop);
    }

    function locate(event: PointerEvent) {
      const rect = canvas.getBoundingClientRect();
      return { x: event.clientX - rect.left, y: event.clientY - rect.top };
    }

    function hit({ x, y }: { x: number; y: number }) {
      let best = -1;
      let bestDistance = 28;
      pos.forEach((p, i) => {
        const d = Math.hypot(p.x - x, p.y - y);
        if (d < bestDistance) {
          best = i;
          bestDistance = d;
        }
      });
      return best;
    }

    function onDown(event: PointerEvent) {
      const at = locate(event);
      const index = hit(at);
      if (index < 0) return;
      drag = { index, moved: false, startX: at.x, startY: at.y };
      canvas.setPointerCapture(event.pointerId);
    }

    function onMove(event: PointerEvent) {
      const at = locate(event);
      if (drag) {
        if (Math.hypot(at.x - drag.startX, at.y - drag.startY) > 4) drag.moved = true;
        pos[drag.index].x = at.x;
        pos[drag.index].y = at.y;
        return;
      }
      const index = hit(at);
      canvas.style.cursor = index < 0 ? "default" : "grab";
      setHovered(index < 0 ? null : index);
    }

    function onUp() {
      if (drag && !drag.moved) setSelected(drag.index);
      drag = null;
    }

    function onLeave() {
      setHovered(null);
    }

    const resizer = new ResizeObserver(resize);
    resizer.observe(canvas);
    const watcher = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    watcher.observe(canvas);
    resize();
    frame = requestAnimationFrame(loop);

    canvas.addEventListener("pointerdown", onDown);
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerup", onUp);
    canvas.addEventListener("pointercancel", onUp);
    canvas.addEventListener("pointerleave", onLeave);

    return () => {
      cancelAnimationFrame(frame);
      resizer.disconnect();
      watcher.disconnect();
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerup", onUp);
      canvas.removeEventListener("pointercancel", onUp);
      canvas.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div className={styles.graph}>
      <canvas
        ref={canvasRef}
        className={styles.canvas}
        role="img"
        aria-label="A map of linked notes. Select a note to see what it connects to."
      />
      <div className={styles.noteCard} style={{ "--tint": COLORS[note.cluster] } as React.CSSProperties}>
        <div className={styles.noteMeta}>
          <span className={styles.noteCluster}>{CLUSTER_NAMES[note.cluster]}</span>
          <button type="button" onClick={() => setSelected((selected + 1) % NOTES.length)}>
            Next note →
          </button>
        </div>
        <h3>{note.title}</h3>
        <p>{note.snippet}</p>
        <div className={styles.noteLinks}>
          {NEIGHBORS[active].map((i) => (
            <button type="button" key={i} onClick={() => setSelected(i)}>
              ↔ {NOTES[i].title}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
