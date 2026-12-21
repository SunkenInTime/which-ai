import type { CSSProperties } from "react";
import styles from "./page.module.css";

const GROUND = 240;

type House = {
  x: number;
  w: number;
  /** Height of the walls, then of the roof above them. */
  wall: number;
  roof: number;
  shape: "gable" | "side" | "flat";
  chimney?: number;
  /** Columns and rows of windows; each entry is when that light goes out. */
  cols: number;
  lights: number[];
};

// Lights go out as the first screen scrolls away (0 to 1). 0 was never on;
// 9 is the one that stays lit all night.
const HOUSES: House[] = [
  { x: -20, w: 150, wall: 96, roof: 62, shape: "gable", chimney: 96, cols: 2, lights: [0.3, 0, 0, 0.55] },
  { x: 130, w: 210, wall: 84, roof: 46, shape: "side", chimney: 24, cols: 3, lights: [0, 0.72, 0, 0.4, 0, 0] },
  { x: 340, w: 118, wall: 128, roof: 54, shape: "gable", chimney: 78, cols: 2, lights: [0.2, 0.2, 0, 0] },
  { x: 458, w: 118, wall: 128, roof: 54, shape: "gable", cols: 2, lights: [0, 0.62, 0.85, 0] },
  { x: 576, w: 176, wall: 104, roof: 12, shape: "flat", chimney: 130, cols: 3, lights: [0, 0, 0.5, 0.35, 0, 0] },
  { x: 752, w: 240, wall: 78, roof: 52, shape: "side", chimney: 190, cols: 4, lights: [0, 0.45, 0, 0, 0.8, 0, 0, 0.25] },
  { x: 992, w: 132, wall: 118, roof: 66, shape: "gable", chimney: 16, cols: 2, lights: [9, 0, 0, 0.66] },
  { x: 1124, w: 190, wall: 90, roof: 48, shape: "side", chimney: 140, cols: 3, lights: [0, 0, 0.38, 0.7, 0, 0] },
  { x: 1314, w: 150, wall: 132, roof: 58, shape: "gable", chimney: 98, cols: 2, lights: [0.5, 0, 0, 0.28] },
];

function outline({ x, w, wall, roof, shape }: House) {
  const eaves = GROUND - wall;
  const top = eaves - roof;
  const right = x + w;
  if (shape === "gable") {
    return `M${x} ${GROUND}V${eaves}L${x + w / 2} ${top}L${right} ${eaves}V${GROUND}Z`;
  }
  if (shape === "side") {
    return `M${x} ${GROUND}V${eaves}L${x + 20} ${top}H${right - 20}L${right} ${eaves}V${GROUND}Z`;
  }
  return `M${x} ${GROUND}V${top}H${right}V${GROUND}Z`;
}

function chimneyTop(house: House, at: number) {
  const eaves = GROUND - house.wall;
  if (house.shape !== "gable") return eaves - house.roof - 24;
  const half = house.w / 2;
  const height = house.roof * (1 - Math.abs(at + 10 - half) / half);
  return eaves - height - 26;
}

export function Street({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox={`0 0 1440 ${GROUND}`}
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
    >
      {HOUSES.map((house) => {
        const { x, w, wall, cols, lights, chimney } = house;
        const step = w / cols;
        return (
          <g key={x}>
            {chimney !== undefined && (
              <rect
                className={styles.wall}
                x={x + chimney}
                y={chimneyTop(house, chimney)}
                width={20}
                height={70}
              />
            )}
            {/* The hairline overlap hides seams between neighbours. */}
            <path className={styles.wall} d={outline(house)} strokeWidth={0.75} />
            {lights.map((out, i) => {
              const wx = x + step * (i % cols) + step / 2 - 8;
              const wy = GROUND - wall + 14 + Math.floor(i / cols) * 44;
              return (
                <g key={i}>
                  <rect className={styles.pane} x={wx} y={wy} width={16} height={24} />
                  {out > 0 && (
                    <rect
                      className={styles.lit}
                      style={{ "--out": out } as CSSProperties}
                      x={wx}
                      y={wy}
                      width={16}
                      height={24}
                    />
                  )}
                  <path className={styles.bar} d={`M${wx + 8} ${wy}v24M${wx} ${wy + 11}h16`} />
                </g>
              );
            })}
          </g>
        );
      })}
    </svg>
  );
}
