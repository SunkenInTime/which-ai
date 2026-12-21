"use client";

import { useState, type CSSProperties, type ReactNode } from "react";
import {
  BusinessCard,
  Envelope,
  IndexCard,
  Napkin,
  NotebookPage,
  PaintChip,
  Photo,
  Receipt,
  Sticky,
  Tape,
} from "./scraps";
import styles from "./pile.module.css";

const bundles: { name: string; why: string; scraps: ReactNode[] }[] = [
  {
    name: "Wine you liked",
    why: "A few weeks apart, same grape.",
    scraps: [
      <Receipt key="receipt" />,
      <Photo key="photo" />,
      <Napkin key="napkin" />,
    ],
  },
  {
    name: "The new house",
    why: "None of these mention the word “house”.",
    scraps: [
      <Tape key="tape" />,
      <BusinessCard key="business" />,
      <PaintChip key="chip" />,
    ],
  },
  {
    name: "Pricing page",
    why: "The index card answers the notebook.",
    scraps: [
      <NotebookPage key="notebook" />,
      <Sticky key="sticky" color="#9fd0f2">
        what would I pay??
      </Sticky>,
      <IndexCard key="card" />,
    ],
  },
  {
    name: "Theo",
    why: "Sizes, dates and a growth chart you didn’t know you kept.",
    scraps: [
      <Envelope key="envelope" />,
      <Sticky key="tooth">first tooth OUT 11 Feb</Sticky>,
      <Sticky key="party" color="#f59ab0">
        Theo’s party Sat 2pm. new shoes!
      </Sticky>,
    ],
  },
];

export function Bundles() {
  const [open, setOpen] = useState(0);
  return (
    <ul className={styles.bundles}>
      {bundles.map((bundle, i) => (
        <li key={bundle.name} data-open={open === i || undefined}>
          <button
            type="button"
            className={styles.bundle}
            aria-expanded={open === i}
            onClick={() => setOpen(open === i ? -1 : i)}
          >
            <span className={styles.stack} aria-hidden="true">
              {bundle.scraps.map((scrap, n) => (
                <span
                  key={n}
                  className={styles.sheaf}
                  style={{ "--n": n - 1 } as CSSProperties}
                >
                  {scrap}
                </span>
              ))}
              <span className={styles.clip} />
            </span>
            <span className={styles.bundleName}>{bundle.name}</span>
          </button>
          <p className={styles.why}>{bundle.why}</p>
        </li>
      ))}
    </ul>
  );
}
