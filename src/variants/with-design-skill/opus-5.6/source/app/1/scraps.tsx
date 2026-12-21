import type { ReactNode } from "react";
import s from "./scraps.module.css";

export function Napkin() {
  return (
    <div className={s.napkin}>
      <p>
        the red Ana opened
        <br />
        <u>Frappato</u>??
        <br />
        light, like cherries
      </p>
    </div>
  );
}

export function Receipt() {
  return (
    <div className={s.receipt}>
      <p className={s.receiptName}>BAR LUPO</p>
      <p>14/06 21:48 TABLE 6</p>
      <dl>
        <dt>2 FRAPPATO 2021</dt>
        <dd>19.00</dd>
        <dt>1 OLIVES</dt>
        <dd>5.00</dd>
        <dt>TOTAL EUR</dt>
        <dd>24.00</dd>
      </dl>
      <p>GRAZIE</p>
    </div>
  );
}

export function Photo() {
  return (
    <div className={s.photo}>
      <svg viewBox="0 0 180 170" aria-hidden="true">
        <rect width="180" height="170" fill="#e98b5b" />
        <rect y="122" width="180" height="48" fill="#7b3a2c" />
        <circle cx="38" cy="42" r="20" fill="#ffd98a" />
        <path
          d="M78 12h22v32c0 12 16 14 16 34v66H62V78c0-20 16-22 16-34z"
          fill="#23351f"
        />
        <path d="M78 12h22v14H78z" fill="#a81f2d" />
        <path d="M66 84h46v42H66z" fill="#fbf6e6" />
        <path
          d="M72 94h34M72 101h24M72 116h34"
          stroke="#23351f"
          strokeWidth="2.5"
        />
        <circle cx="101" cy="108" r="4" fill="#a81f2d" />
        <path
          d="M132 88h32c2 22-6 30-14 31v20h10v5h-24v-5h10v-20c-8-1-16-9-14-31z"
          fill="#fff"
          opacity=".55"
        />
        <path d="M133 98h30c0 12-6 18-15 18s-15-6-15-18z" fill="#a81f2d" />
      </svg>
      <p>Ana’s, May</p>
    </div>
  );
}

export function PaintChip() {
  return (
    <div className={s.chip}>
      <div />
      <p>
        <strong>Quiet Harbour</strong>
        Exterior eggshell
      </p>
      <span>front door! 4 litres</span>
    </div>
  );
}

export function Envelope() {
  return (
    <div className={s.envelope}>
      <p>
        Theo: 110 cm!!
        <br />
        shoes 28 (Sept)
      </p>
    </div>
  );
}

export function Ticket() {
  return (
    <div className={s.ticket}>
      <div>
        <p className={s.ticketRoute}>Lisboa Oriente to Porto Campanhã</p>
        <p>Departs 09:39</p>
        <p>Coach 4, seat 23</p>
      </div>
      <p className={s.ticketStub}>23</p>
    </div>
  );
}

export function Sticky({
  color = "#ffe169",
  children,
}: {
  color?: string;
  children: ReactNode;
}) {
  return (
    <div className={s.sticky} style={{ background: color }}>
      <p>{children}</p>
    </div>
  );
}

export function Tape() {
  return (
    <svg
      className={s.tape}
      viewBox="0 0 250 158"
      role="img"
      aria-label="Micro-cassette labelled: walk home, Tuesday"
    >
      <rect width="250" height="158" rx="10" fill="#2a2c3a" />
      <rect x="14" y="12" width="222" height="96" rx="5" fill="#f4f1fb" />
      <rect x="14" y="12" width="222" height="12" fill="#e5432d" />
      <text x="26" y="49" className={s.tapeText}>
        walk home, Tues
      </text>
      <rect x="62" y="60" width="126" height="36" rx="18" fill="#2a2c3a" />
      <g fill="#f4f1fb">
        <circle cx="82" cy="78" r="12" />
        <circle cx="168" cy="78" r="12" />
      </g>
      <g stroke="#2a2c3a" strokeWidth="4">
        <path d="M82 68v20M73 73l18 10M73 83l18-10M168 68v20M159 73l18 10M159 83l18-10" />
      </g>
      <path d="M62 158l10-34h106l10 34z" fill="#1c1e29" />
      <g fill="#f4f1fb">
        <circle cx="92" cy="142" r="4" />
        <circle cx="158" cy="142" r="4" />
      </g>
    </svg>
  );
}

export function NotebookPage() {
  return (
    <div className={s.notebook}>
      <p>
        planning, 6 March
        <br />
        Jo: three tiers is
        <br />
        one too many
        <br />
        &nbsp;- ask Priya re: annual
        <br />
        &nbsp;- who is “Pro” for??
        <br />
        <br />
        biscuits next time
      </p>
    </div>
  );
}

export function IndexCard() {
  return (
    <div className={s.card}>
      <p>
        two prices.
        <br />
        one is free.
        <br />
        that’s the whole page.
      </p>
    </div>
  );
}

export function Clipping() {
  return (
    <div className={s.clipping}>
      <p className={s.clippingTitle}>When to repot a monstera</p>
      <svg viewBox="0 0 200 84" aria-hidden="true">
        <rect width="200" height="84" fill="#dfe9d4" />
        <path d="M84 84V62h34v22z" fill="#c2663f" />
        <path
          d="M101 62C98 40 74 40 58 22c30-8 42 8 43 24 2-22 18-38 48-32-8 24-34 24-46 48z"
          fill="#2f6b45"
        />
      </svg>
      <p>
        Every two years, in spring, before new growth starts. Go up one pot
        size. Roots circling the base are the giveaway.
      </p>
    </div>
  );
}

export function BookPage() {
  return (
    <div className={s.book}>
      <p>
        …all improvement of the memory lies in the line of elaborating the
        associates.{" "}
        <mark>The art of remembering is the art of thinking</mark>; and our
        conscious effort should not be so much to impress and retain as to
        connect.
      </p>
      <p className={s.bookSource}>William James, 1899</p>
    </div>
  );
}

export function BusinessCard() {
  return (
    <div className={s.business}>
      <strong>Ines Moura</strong>
      <p>Upholstery and repairs</p>
      <span>did Mum’s chair</span>
    </div>
  );
}

export function PlantTag() {
  return (
    <div className={s.plant}>
      <p>basil, sown 3 April</p>
    </div>
  );
}
