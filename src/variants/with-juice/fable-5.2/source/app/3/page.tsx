/* eslint-disable @next/next/no-img-element */
import Behavior from "./behavior";

export default function Page() {
  return (
    <>
      <div className="page">
        <header className="header">
          <a href="#" className="brand">
            <span className="logo-square" aria-hidden="true">
              <svg
                width="26"
                height="26"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#183f37"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M9.5 4.5a3.5 3.5 0 0 0-3.5 3.5c0 .7.2 1.3.5 1.9A3.5 3.5 0 0 0 4 13.2a3.5 3.5 0 0 0 2.5 3.3A3 3 0 0 0 9.5 19.5h1V4.5h-1z" />
                <path d="M14.5 4.5a3.5 3.5 0 0 1 3.5 3.5c0 .7-.2 1.3-.5 1.9A3.5 3.5 0 0 1 20 13.2a3.5 3.5 0 0 1-2.5 3.3 3 3 0 0 1-3 3h-1V4.5h1z" />
                <path d="M10.5 9.5c-1.2 0-2 .8-2 1.8" stroke="#ffffff" strokeWidth="1.4" />
              </svg>
            </span>
            {" "}
            <span className="brand-name">Daring Fireball</span>
          </a>
          {" "}
          <div className="header-actions">
            <a href="#login" className="nav-login">Log in</a>
            {" "}
            <a href="#download" className="pill-btn header-download">Download</a>
            {" "}
            <div className="header-badges">
              <a href="#app-store" className="store-badge" aria-label="Download on the App Store">
                <span className="badge-tile badge-tile--apple" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="#ffffff">
                    <path d="M16.5 12.6c0-2.1 1.7-3.1 1.8-3.2-1-1.4-2.5-1.6-3-1.7-1.3-.1-2.5.8-3.1.8-.7 0-1.7-.8-2.8-.7-1.4 0-2.7.8-3.5 2.1-1.5 2.6-.4 6.4 1.1 8.5.7 1 1.6 2.2 2.7 2.1 1.1 0 1.5-.7 2.8-.7s1.7.7 2.8.7c1.2 0 1.9-1 2.6-2.1.8-1.2 1.2-2.4 1.2-2.5-.1 0-2.6-1-2.6-3.7zM14.4 6.3c.6-.7 1-1.7.9-2.7-.9 0-1.9.6-2.5 1.3-.5.6-1 1.6-.9 2.6 1 .1 1.9-.5 2.5-1.2z" />
                  </svg>
                </span>
                {" "}
                <span className="badge-text">
                  <span className="badge-small">Download on the</span>
                  {" "}
                  <span className="badge-large">App Store</span>
                </span>
              </a>
              {" "}
              <a href="#google-play" className="store-badge" aria-label="Get it on Google Play">
                <span className="badge-tile badge-tile--play" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                    <path d="M4 3.5l10 8.5-10 8.5V3.5z" fill="#00c3ff" />
                    <path d="M4 3.5l12.5 7-2.5 1.5L4 3.5z" fill="#00e676" />
                    <path d="M14 12l2.5-1.5 3.5 2-3.5 2L14 12z" fill="#ffd500" />
                    <path d="M4 20.5l10-8.5 2.5 1.5-12.5 7z" fill="#ff3a5c" />
                  </svg>
                </span>
                {" "}
                <span className="badge-text">
                  <span className="badge-small badge-small--play">GET IT ON</span>
                  {" "}
                  <span className="badge-large badge-large--play">Google Play</span>
                </span>
              </a>
            </div>
          </div>
        </header>
        <section className="hero">
          <div className="hero-content">
            <h1 className="hero-title">
              <span className="hero-line-wrap">
                <span className="hero-line">Notes that work</span>
              </span>
              {" "}
              <span className="hero-line-wrap">
                <span className="hero-line hero-line--2">like your brain</span>
              </span>
            </h1>
            <p className="hero-subtitle">Daring Fireball is the note-taking app that feels completely effortless.</p>
            <div className="hero-badges">
              <a href="#app-store" className="store-badge" aria-label="Download on the App Store">
                <span className="badge-tile badge-tile--apple" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="#ffffff">
                    <path d="M16.5 12.6c0-2.1 1.7-3.1 1.8-3.2-1-1.4-2.5-1.6-3-1.7-1.3-.1-2.5.8-3.1.8-.7 0-1.7-.8-2.8-.7-1.4 0-2.7.8-3.5 2.1-1.5 2.6-.4 6.4 1.1 8.5.7 1 1.6 2.2 2.7 2.1 1.1 0 1.5-.7 2.8-.7s1.7.7 2.8.7c1.2 0 1.9-1 2.6-2.1.8-1.2 1.2-2.4 1.2-2.5-.1 0-2.6-1-2.6-3.7zM14.4 6.3c.6-.7 1-1.7.9-2.7-.9 0-1.9.6-2.5 1.3-.5.6-1 1.6-.9 2.6 1 .1 1.9-.5 2.5-1.2z" />
                  </svg>
                </span>
                {" "}
                <span className="badge-text">
                  <span className="badge-small">Download on the</span>
                  {" "}
                  <span className="badge-large">App Store</span>
                </span>
              </a>
              {" "}
              <a href="#google-play" className="store-badge" aria-label="Get it on Google Play">
                <span className="badge-tile badge-tile--play" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                    <path d="M4 3.5l10 8.5-10 8.5V3.5z" fill="#00c3ff" />
                    <path d="M4 3.5l12.5 7-2.5 1.5L4 3.5z" fill="#00e676" />
                    <path d="M14 12l2.5-1.5 3.5 2-3.5 2L14 12z" fill="#ffd500" />
                    <path d="M4 20.5l10-8.5 2.5 1.5-12.5 7z" fill="#ff3a5c" />
                  </svg>
                </span>
                {" "}
                <span className="badge-text">
                  <span className="badge-small badge-small--play">GET IT ON</span>
                  {" "}
                  <span className="badge-large badge-large--play">Google Play</span>
                </span>
              </a>
            </div>
          </div>
          <div className="hero-scene">
            <img
              src="/variants/with-juice/fable-5.2/3/0.jpg"
              data-img="0"
              alt="illustration: a huge blue brain floating in a light blue sky with a thin dark green ground line, surrounded by a four-point sparkle, bow tie, yellow smiley cloud, green alien head with visor, blue magnet, yellow lightning bolt, and blue hourglass in flat wobbly hand-drawn lines"
            />
          </div>
        </section>
        <section className="customers">
          <h2 className="section-heading">
            We make note-taking fun for
            <br />
            millions of customers
          </h2>
          <div className="portraits-row">
            <div className="portrait-card" data-stagger="2">
              <img
                src="/variants/with-juice/fable-5.2/3/1.jpg"
                data-img="2"
                alt="Young man in a pale cap and light jacket before a building in natural daylight"
              />
            </div>
            <div className="portrait-card" data-stagger="1">
              <img
                src="/variants/with-juice/fable-5.2/3/2.jpg"
                data-img="2"
                alt="Smiling long-haired woman against blue sky and greenery in natural daylight"
              />
            </div>
            <div className="portrait-card" data-stagger="0">
              <img
                src="/variants/with-juice/fable-5.2/3/3.jpg"
                data-img="2"
                alt="Dark-haired woman in a pale jacket holding a takeaway cup in natural daylight"
              />
            </div>
            <div className="portrait-card" data-stagger="1">
              <img
                src="/variants/with-juice/fable-5.2/3/4.jpg"
                data-img="2"
                alt="Smiling man in a dark shirt before a warm wall in natural daylight"
              />
            </div>
            <div className="portrait-card" data-stagger="2">
              <img
                src="/variants/with-juice/fable-5.2/3/5.jpg"
                data-img="2"
                alt="Smiling woman in a pale coat and dark scarf against a light background in natural daylight"
              />
            </div>
          </div>
        </section>
        <section className="bento">
          <article className="bento-card">
            <div className="sticker-wrap" data-reveal="">
              <img
                src="/variants/with-juice/fable-5.2/3/6.webp"
                data-img="1"
                alt="illustration: cutout of a yellow five-point star with a dark green outline and small round face tucked behind a tilted pale mint sticky note with a sketched thought bubble, lightbulb and coiled filament"
              />
            </div>
            <div className="card-copy">
              <h3 className="card-title">For big ideas</h3>
              <p className="card-body">
                Notes are where ideas go to gestate and become fully formed. Daring Fireball is where you keep them.
              </p>
            </div>
          </article>
          <div className="bento-col-mid">
            <article className="bento-card">
              <div className="sticker-wrap" data-reveal="">
                <img
                  src="/variants/with-juice/fable-5.2/3/7.webp"
                  data-img="3"
                  alt="illustration: cutout of a tilted peach-pink speech bubble with a dark green outline holding a wobbly green alien head with a dark visor, three dots and a small curl"
                />
              </div>
              <div className="card-copy">
                <h3 className="card-title">For random thoughts</h3>
                <p className="card-body">
                  Thoughts are fleeting. They come and go without warning. Daring Fireball makes it easy to capture them before they disappear.
                </p>
              </div>
            </article>
            <article className="bento-card">
              <div className="sticker-wrap sticker-wrap--245" data-reveal="">
                <img
                  src="/variants/with-juice/fable-5.2/3/8.jpg"
                  data-img="4"
                  alt="illustration: cutout of a tilted pale mint speech bubble with a dark green outline holding a yellow smiling star"
                />
              </div>
              <div className="card-copy">
                <h3 className="card-title card-title--24">For sensitive info</h3>
                <p className="card-body">
                  Your notes are encrypted on your device and end-to-end encrypted when syncing. No one else can read them. Not even us.
                </p>
              </div>
            </article>
          </div>
          <article className="bento-card bento-card--tall">
            <div className="shapes-stage">
              <div className="face-shape ice-cream-face" data-reveal="" aria-hidden="true">
                <div className="ice-cream-ring">☺</div>
              </div>
              <div className="face-shape shield-face" data-reveal="" aria-hidden="true">
                <span className="shield-glyph">⊖</span>
              </div>
            </div>
            <div className="card-copy">
              <h3 className="card-title">For everything else</h3>
              <p className="card-body">
                {"Whether it's a to-do list, a parked cart, a recipe, or a life goal, Daring Fireball is the place to keep it."}
              </p>
            </div>
          </article>
        </section>
        <section className="features-panel" id="features">
          <div className="features-left">
            <h2 className="features-heading">Features</h2>
            <div className="feature-list" role="tablist" aria-label="App features">
              <button className="feature-row is-active" role="tab" aria-selected="true" type="button">
                <span className="feature-check" aria-hidden="true">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </span>
                {" "}
                <span>Note editor</span>
              </button>
              {" "}
              <button className="feature-row" role="tab" aria-selected="false" type="button">
                <span className="feature-check" aria-hidden="true">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </span>
                {" "}
                <span>Note history</span>
              </button>
              {" "}
              <button className="feature-row" role="tab" aria-selected="false" type="button">
                <span className="feature-check" aria-hidden="true">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </span>
                {" "}
                <span>Encryption</span>
              </button>
              {" "}
              <button className="feature-row" role="tab" aria-selected="false" type="button">
                <span className="feature-check" aria-hidden="true">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </span>
                {" "}
                <span>Widgets</span>
              </button>
            </div>
          </div>
          <div className="features-middle">
            <div className="features-stage" data-reveal="">
              <img
                src="/variants/with-juice/fable-5.2/3/9.jpg"
                data-img="5"
                alt="illustration: on a lavender background, a large yellow smiling star inside a tilted lavender rounded square, a tilted orange circle with a surprised face, a white note with highlighted lines, and a dark green rounded four-poster bed with a pale mint pillow and green duvet marked Z z z"
              />
            </div>
          </div>
          <div className="features-right">
            <div className="radial-btn-wrap" data-reveal="">
              <div className="radial-rays" id="radial-rays" aria-hidden="true" />
              {" "}
              <button className="radial-btn" type="button">
                <span className="radial-btn-main">Get started</span>
                {" "}
                <span className="radial-btn-sub">Click!</span>
              </button>
            </div>
            {" "}
            <img
              className="grinning-brain"
              src="/variants/with-juice/fable-5.2/3/10.jpg"
              data-img="6"
              alt="cutout: wavy blue line-art drawing of a grinning brain with white highlights and a wide toothy grin"
            />
          </div>
        </section>
        <section className="faq">
          <div>
            <h2 className="section-heading">
              Frequently
              <br />
              asked questions
            </h2>
          </div>
          <div className="faq-list">
            <div className="faq-item">
              <button className="faq-trigger" type="button" aria-expanded="false">
                <span>What is Daring Fireball?</span>
                {" "}
                <span className="faq-icon" aria-hidden="true">+</span>
              </button>
              {" "}
              <div className="faq-answer-wrap">
                <div className="faq-answer-inner">
                  <p className="faq-answer">
                    Daring Fireball is a fast, playful note-taking app built to capture thoughts as they come without getting in your way.
                  </p>
                </div>
              </div>
            </div>
            <div className="faq-item is-open">
              <button className="faq-trigger" type="button" aria-expanded="true">
                <span>Is my data secure?</span>
                {" "}
                <span className="faq-icon" aria-hidden="true">−</span>
              </button>
              {" "}
              <div className="faq-answer-wrap">
                <div className="faq-answer-inner">
                  <p className="faq-answer">
                    Absolutely. Your notes are encrypted on your device and end-to-end encrypted when syncing. No one else can read them. Not even us.
                  </p>
                </div>
              </div>
            </div>
            <div className="faq-item">
              <button className="faq-trigger" type="button" aria-expanded="false">
                <span>How much does it cost?</span>
                {" "}
                <span className="faq-icon" aria-hidden="true">+</span>
              </button>
              {" "}
              <div className="faq-answer-wrap">
                <div className="faq-answer-inner">
                  <p className="faq-answer">
                    You can try Daring Fireball for free on iOS and Android, with optional sync plans for power users.
                  </p>
                </div>
              </div>
            </div>
            <div className="faq-item">
              <button className="faq-trigger" type="button" aria-expanded="false">
                <span>Can I use my notes offline?</span>
                {" "}
                <span className="faq-icon" aria-hidden="true">+</span>
              </button>
              {" "}
              <div className="faq-answer-wrap">
                <div className="faq-answer-inner">
                  <p className="faq-answer">
                    Yes. Everything lives locally on your device first, so you can write, search, and edit even without a connection.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
        <footer className="footer">
          <div className="footer-wordmark" id="footer-wordmark" aria-hidden="true">Daring Fireball</div>
          <div className="footer-inner">
            <a href="#" className="brand">
              <span className="logo-square" aria-hidden="true">
                <svg
                  width="26"
                  height="26"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#183f37"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M9.5 4.5a3.5 3.5 0 0 0-3.5 3.5c0 .7.2 1.3.5 1.9A3.5 3.5 0 0 0 4 13.2a3.5 3.5 0 0 0 2.5 3.3A3 3 0 0 0 9.5 19.5h1V4.5h-1z" />
                  <path d="M14.5 4.5a3.5 3.5 0 0 1 3.5 3.5c0 .7-.2 1.3-.5 1.9A3.5 3.5 0 0 1 20 13.2a3.5 3.5 0 0 1-2.5 3.3 3 3 0 0 1-3 3h-1V4.5h1z" />
                  <path d="M10.5 9.5c-1.2 0-2 .8-2 1.8" stroke="#ffffff" strokeWidth="1.4" />
                </svg>
              </span>
              {" "}
              <span className="brand-name">Daring Fireball</span>
            </a>
            {" "}
            <hr className="footer-rule" />
            <p className="footer-tagline">Notes that work like your brain</p>
            <div className="footer-links">
              <a href="#features">Features</a>
              {" "}
              <a href="#security">Security</a>
              {" "}
              <a href="#terms">Terms of Use</a>
            </div>
            <p className="footer-copy">Copyright © 2024. All rights reserved.</p>
          </div>
          <div className="footer-brain-wrap">
            <img
              src="/variants/with-juice/fable-5.2/3/11.webp"
              data-img="8"
              alt="illustration: wide blue brain with lighter blue highlights in a dark green wavy outline, with pale mint cloud-like puffs rising from its top and a small dark green hat with a mint band above it"
            />
            {" "}
            <span className="footer-made">Made with 🧠 in Canada</span>
          </div>
        </footer>
      </div>
      <Behavior />
    </>
  );
}
