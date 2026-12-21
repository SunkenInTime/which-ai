"use client";

import { useRef, useState, type PointerEvent } from "react";
import type { Note, Topic } from "../_shared/notes";
import s from "./page.module.css";

export type Point = [number, number];
export type Edge = [string, string];

export const COLOURS: Record<Topic, string> = {
  Writing: "#ffb648",
  Memory: "#6fd3bf",
  Work: "#f28a6b",
  Home: "#c5d66b",
};

export const edgeKey = (a: string, b: string) => [a, b].sort().join("|");

export const neighbours = (id: string, edges: Edge[]) =>
  edges.flatMap(([a, b]) => (a === id ? [b] : b === id ? [a] : []));

type Props = {
  label: string;
  notes: Note[];
  edges: Edge[];
  positions: Record<string, Point>;
  selected?: string;
  /** Notes to light up. Defaults to the selected note and its neighbours. */
  lit?: string[];
  litEdges?: string[];
  visible?: Set<string>;
  onSelect?: (id: string) => void;
  className?: string;
};

export function Graph({
  label,
  notes,
  edges,
  positions,
  selected,
  lit,
  litEdges,
  visible,
  onSelect,
  className,
}: Props) {
  const svg = useRef<SVGSVGElement>(null);
  const [moved, setMoved] = useState<Record<string, Point>>({});
  const drag = useRef<{
    id: string;
    start: Point;
    from: Record<string, Point>;
    far: boolean;
  } | null>(null);

  const at = (id: string): Point => moved[id] ?? positions[id] ?? [500, 345];
  const focus = lit ?? (selected ? [selected, ...neighbours(selected, edges)] : []);
  const focused = new Set(focus);
  const shown = (id: string) => !visible || visible.has(id);

  const toSvg = (e: PointerEvent): Point => {
    const m = svg.current!.getScreenCTM()!.inverse();
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(m);
    return [p.x, p.y];
  };

  const down = (id: string) => (e: PointerEvent<SVGGElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    const ids = [id, ...neighbours(id, edges)];
    drag.current = {
      id,
      start: toSvg(e),
      from: Object.fromEntries(ids.map((n) => [n, at(n)])),
      far: false,
    };
  };

  const move = (e: PointerEvent) => {
    const d = drag.current;
    if (!d) return;
    const [x, y] = toSvg(e);
    const dx = x - d.start[0];
    const dy = y - d.start[1];
    if (Math.hypot(dx, dy) > 6) d.far = true;
    if (!d.far) return;
    setMoved((m) => {
      const next = { ...m };
      for (const [id, [fx, fy]] of Object.entries(d.from)) {
        // Neighbours come along, but only part of the way.
        const pull = id === d.id ? 1 : 0.22;
        next[id] = [fx + dx * pull, fy + dy * pull];
      }
      return next;
    });
  };

  const up = () => {
    if (drag.current && !drag.current.far) onSelect?.(drag.current.id);
    drag.current = null;
  };

  return (
    <svg
      ref={svg}
      className={`${s.graph} ${className ?? ""}`}
      viewBox="0 0 1000 690"
      role={onSelect ? "group" : "img"}
      aria-label={label}
    >
      <g>
        {edges.map(([a, b]) => {
          if (!shown(a) || !shown(b)) return null;
          const [x1, y1] = at(a);
          const [x2, y2] = at(b);
          const on = litEdges
            ? litEdges.includes(edgeKey(a, b))
            : focused.has(a) && focused.has(b);
          return (
            <line
              key={edgeKey(a, b)}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              className={s.edge}
              data-on={on}
              data-dim={focused.size > 0 && !on}
            />
          );
        })}
      </g>
      {notes.map((note) => {
        if (!shown(note.id)) return null;
        const [x, y] = at(note.id);
        const r = 9 + neighbours(note.id, edges).length * 2.5;
        return (
          <g
            key={note.id}
            transform={`translate(${x} ${y})`}
            className={s.node}
            data-focus={focused.has(note.id)}
            data-dim={focused.size > 0 && !focused.has(note.id)}
            data-selected={selected === note.id}
            {...(onSelect && {
              role: "button",
              tabIndex: 0,
              "aria-label": note.title,
              "aria-pressed": selected === note.id,
              onPointerDown: down(note.id),
              onPointerMove: move,
              onPointerUp: up,
              onPointerCancel: () => (drag.current = null),
              onKeyDown: (e) => {
                if (e.key !== "Enter" && e.key !== " ") return;
                e.preventDefault();
                onSelect(note.id);
              },
            })}
          >
            <circle className={s.hit} r={Math.max(r + 8, 30)} />
            <circle className={s.halo} r={r + 9} />
            <circle r={r} fill={COLOURS[note.topic]} />
            <text y={r + 22}>{note.title}</text>
          </g>
        );
      })}
    </svg>
  );
}
