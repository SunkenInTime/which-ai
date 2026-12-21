import styles from "./scraps.module.css";

export type ScrapId =
  | "priya" | "receipt" | "chair" | "gap" | "voice" | "keeper"
  | "ticket" | "email" | "book" | "recipe" | "paint" | "postcard";

type Scrap = { w: number; h: number; view: () => React.ReactNode };

/** Heights of the voice memo's bars, out of 100. */
const WAVE = [20, 38, 64, 30, 82, 56, 96, 44, 70, 34, 58, 88, 48, 26, 62, 76, 40, 54, 22, 34, 16];

export const SCRAPS: Record<ScrapId, Scrap> = {
  priya: {
    w: 156,
    h: 156,
    view: () => (
      <div className={styles.sticky}>
        Priya: <br />
        NO walnuts!
      </div>
    ),
  },
  receipt: {
    w: 178,
    h: 236,
    view: () => (
      <div className={styles.receipt}>
        <p>Doca do Peixe, Lisboa</p>
        <dl>
          <div><dt>Encruzado</dt><dd>19.00</dd></div>
          <div><dt>Sardinhas x2</dt><dd>16.00</dd></div>
          <div><dt>Pão</dt><dd>3.00</dd></div>
          <div className={styles.total}><dt>Total EUR</dt><dd>38.00</dd></div>
        </dl>
        <p>2 August, 21:14</p>
      </div>
    ),
  },
  chair: {
    w: 184,
    h: 218,
    view: () => (
      <div className={styles.photo}>
        <svg viewBox="0 0 164 158" role="img" aria-label="Photo of a yellow chair">
          <rect width="164" height="158" fill="#7fb8d6" />
          <rect y="112" width="164" height="46" fill="#c98a5b" />
          <ellipse cx="84" cy="139" rx="50" ry="6" fill="#a86f45" />
          <path d="M52 92 47 139M112 92l5 47M63 96l-2 36M101 96l2 36" stroke="#5a3216" strokeWidth="6" strokeLinecap="round" />
          <rect x="48" y="28" width="68" height="54" rx="14" fill="#f4b81f" />
          <rect x="40" y="76" width="84" height="22" rx="9" fill="#e09c0a" />
        </svg>
        <p>74 cm wide!!</p>
      </div>
    ),
  },
  gap: {
    w: 206,
    h: 122,
    view: () => (
      <div className={styles.torn}>
        <p>gap by the front window</p>
        <svg viewBox="0 0 160 20" aria-hidden="true">
          <path d="M3 2v16M157 2v16M8 10h144M14 5l-7 5 7 5M146 5l7 5-7 5" />
        </svg>
        <p>80 cm</p>
      </div>
    ),
  },
  voice: {
    w: 252,
    h: 88,
    view: () => (
      <div className={styles.voice}>
        <span className={styles.play} aria-hidden="true" />
        <div>
          <p>Grandad on the foghorn</p>
          <div className={styles.wave} aria-hidden="true">
            {WAVE.map((h, i) => (
              <i key={i} style={{ height: `${h}%` }} />
            ))}
          </div>
        </div>
        <span>0:48</span>
      </div>
    ),
  },
  keeper: {
    w: 236,
    h: 134,
    view: () => (
      <div className={styles.index}>
        A lighthouse keeper who&rsquo;s afraid of the dark. Start there?
      </div>
    ),
  },
  ticket: {
    w: 214,
    h: 94,
    view: () => (
      <div className={styles.ticket}>
        <b>28</b>
        <p>
          Elétrico
          <br />
          Graça to Estrela
          <br />3 August
        </p>
      </div>
    ),
  },
  email: {
    w: 256,
    h: 136,
    view: () => (
      <div className={styles.email}>
        <p>
          <b>Priya</b> <span>Re: Friday</span>
        </p>
        <p>Seven is perfect. We&rsquo;ll bring something fizzy. Can we do anything for pudding?</p>
      </div>
    ),
  },
  book: {
    w: 138,
    h: 202,
    view: () => (
      <div className={styles.book}>
        <p>The Dispossessed</p>
        <span>Tom has had this for a YEAR</span>
      </div>
    ),
  },
  recipe: {
    w: 240,
    h: 140,
    view: () => (
      <div className={styles.recipe}>
        <b>Grandad&rsquo;s olive oil cake</b>
        <p>3 eggs, 200 g sugar, 250 g flour, one lemon. Ten minutes less than it says.</p>
      </div>
    ),
  },
  paint: {
    w: 126,
    h: 172,
    view: () => (
      <div className={styles.paint}>
        <p>
          <b>Thursday&rsquo;s Grey</b>
          No. 41
        </p>
      </div>
    ),
  },
  postcard: {
    w: 240,
    h: 160,
    view: () => (
      <div className={styles.postcard}>
        <svg viewBox="0 0 224 144" role="img" aria-label="Postcard of a lighthouse">
          <rect width="224" height="144" fill="#ffc9a3" />
          <circle cx="58" cy="60" r="20" fill="#ff7d4d" />
          <rect y="92" width="224" height="52" fill="#1c6f8c" />
          <path d="M120 144c8-26 26-40 48-40s42 14 56 40z" fill="#14394a" />
          <path d="M156 106l5-62h18l5 62z" fill="#fff" />
          <path d="M159 74h22l1 13h-24zM160.500 52h19l.8 10h-20.600z" fill="#d8342c" />
          <rect x="158" y="38" width="24" height="6" fill="#14394a" />
          <rect x="163" y="25" width="14" height="13" fill="#ffe26b" />
          <path d="M160 25l10-9 10 9z" fill="#14394a" />
          <path d="M20 110h34M70 122h28M12 130h22" stroke="#6fb3c8" strokeWidth="3" strokeLinecap="round" />
        </svg>
      </div>
    ),
  },
};

/** A scrap on its own, at its natural size. */
export function ScrapView({ id }: { id: ScrapId }) {
  const { w, h, view } = SCRAPS[id];
  return (
    <div className={styles.scrap} style={{ width: w, height: h }}>
      {view()}
    </div>
  );
}
