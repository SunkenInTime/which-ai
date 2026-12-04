import Behavior from "./behavior";

export default function Page() {
  return (
    <>
      {/* HERO SHEET */}
      <section className="sheet sheet--hero">
        <header className="header">
          <div className="container header__inner">
            <a href="#" className="logo" aria-label="lin home">
              <svg width="16" height="20" viewBox="0 0 16 20" fill="none" aria-hidden="true">
                <path
                  d="M3 3V13C3 15.2091 4.79086 17 7 17H9"
                  stroke="#d9490f"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
                <path d="M13 4L7 16" stroke="#d9490f" strokeWidth="2.4" strokeLinecap="round" />
              </svg>
              {" "}
              <span className="logo__wordmark">lin</span>
            </a>
            {" "}
            <nav className="nav" aria-label="Primary">
              <a href="#" className="nav__link nav__link--active">Home</a>
              {" "}
              <a href="#discover" className="nav__link">About</a>
              {" "}
              <a href="#uniquely" className="nav__link">Community</a>
            </nav>
            {" "}
            <a href="#get-started" className="btn-download">Download</a>
          </div>
        </header>
        <div className="hero__card hero__card--left" aria-hidden="true">
          <div className="hero__card-title">Note</div>
          <div className="hero__card-date">September 14</div>
        </div>
        <div className="hero__card hero__card--right" aria-hidden="true">
          <div className="hero__card-title">Note</div>
          <div className="hero__card-date">September 14</div>
        </div>
        <div className="container hero__content">
          <h1 className="hero__title">
            <span className="hero__line-wrap">
              <span className="hero__line">Your mind is a powerful</span>
            </span>
            {" "}
            <span className="hero__line-wrap">
              <span className="hero__line hero__line--2">tool. Use it to its fullest</span>
            </span>
          </h1>
          <p className="hero__sub">Level up your productivity with Lin’s easy-to-use and powerful note-taking app</p>
          <div className="email-bar-wrap">
            <div className="hero__app-icon app-icon" aria-hidden="true">
              <svg
                width="26"
                height="30"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#ffffff"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
              </svg>
            </div>
            <form className="email-bar">
              <input
                type="email"
                className="email-bar__input"
                placeholder="Enter your email"
                aria-label="Enter your email"
              />
              {" "}
              <button type="submit" className="btn-download">Download</button>
            </form>
          </div>
        </div>
      </section>
      {/* DISCOVER SHEET */}
      <section id="discover" className="sheet sheet--discover">
        <div className="container">
          <div className="section-head section-head--left">
            <h2 className="section-title">Discover a new way</h2>
            <p className="section-sub">
              Lin helps you organize ideas and take notes in a more simple and intuitive way
            </p>
          </div>
          <div className="feature-list">
            <div className="feature-row" data-reveal="">
              <div className="feature-row__rule" />
              <div className="feature-row__col">Take notes in a simpler, more intuitive and faster way</div>
              <div className="feature-row__col">Quickly capture thoughts and ideas</div>
              {" "}
              <span className="feature-row__chevron" aria-hidden="true">›</span>
            </div>
            <div className="feature-row" data-reveal="">
              <div className="feature-row__rule" />
              <div className="feature-row__col">Enhance your note-taking with AI-powered suggestions</div>
              <div className="feature-row__col">Get suggestions for titles and tags as you write</div>
              {" "}
              <span className="feature-row__chevron" aria-hidden="true">›</span>
            </div>
            <div className="feature-row" data-reveal="">
              <div className="feature-row__rule" />
              <div className="feature-row__col">Stay organized with automatic note categorization</div>
              <div className="feature-row__col">Find your notes easily with tags and categories</div>
              {" "}
              <span className="feature-row__chevron" aria-hidden="true">›</span>
            </div>
          </div>
        </div>
      </section>
      {/* SECOND BRAIN SHEET */}
      <section className="sheet sheet--brain">
        <div className="container">
          <div className="section-head">
            <h2 className="section-title section-title--white">
              Turn your notes into a
              <br />
              Second Brain
            </h2>
            <p className="section-sub">
              Lin is designed to help you capture and connect your knowledge
              <br />
              in a way that’s meaningful and useful
            </p>
          </div>
          <div className="brain-stage" id="brainStage">
            <svg className="mindmap-svg" viewBox="0 0 650 650" aria-hidden="true">
              <circle className="mindmap-ring mindmap-ring--1" cx="325" cy="325" r="180" />
              <circle className="mindmap-ring mindmap-ring--2" cx="325" cy="325" r="225" />
              <circle className="mindmap-ring mindmap-ring--3" cx="325" cy="325" r="272.5" />
              <circle className="mindmap-ring mindmap-ring--outer" cx="325" cy="325" r="320" />
              <circle className="mindmap-node" cx="215" cy="185" r="5" style={{ transitionDelay: "800ms" }} />
              <circle className="mindmap-node" cx="465" cy="160" r="5" style={{ transitionDelay: "840ms" }} />
              <circle className="mindmap-node" cx="535" cy="285" r="5" style={{ transitionDelay: "880ms" }} />
              <circle className="mindmap-node" cx="490" cy="480" r="5" style={{ transitionDelay: "920ms" }} />
              <circle className="mindmap-node" cx="155" cy="450" r="5" style={{ transitionDelay: "960ms" }} />
              <circle className="mindmap-node" cx="105" cy="280" r="5" style={{ transitionDelay: "1000ms" }} />
              <circle className="mindmap-node" cx="325" cy="5" r="5" style={{ transitionDelay: "1040ms" }} />
            </svg>
            {" "}
            <span className="axis-label axis-label--today">Today</span>
            {" "}
            <span className="axis-label axis-label--tomorrow">Tomorrow</span>
            {" "}
            <span className="axis-label axis-label--ideas">Ideas</span>
            {" "}
            <span className="axis-label axis-label--journal">Journal</span>
            {" "}
            <span className="axis-label axis-label--archive">Archive</span>
            {" "}
            <span className="axis-label axis-label--inbox">Inbox</span>
            {" "}
            <span className="axis-label axis-label--tags">Tags</span>
            {" "}
            <span className="axis-label axis-label--search">Search</span>
            {" "}
            <span className="axis-label axis-label--trash">Trash</span>
            {" "}
            <div className="phone">
              <div className="phone__status">
                <span>9:41</span>
                {" "}
                <span>••• ▾</span>
              </div>
              <div className="phone__island" />
              <p className="phone__quote">“The mind is not a vessel to be filled, but a fire to be lit.”</p>
              {" "}
              <span className="phone__author">– Plutarch</span>
            </div>
            <div className="search-panel">
              <div className="search-panel__title">Search</div>
              <div className="search-field">
                <div className="search-field__left">
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <circle cx="11" cy="11" r="8" />
                    <line x1="21" y1="21" x2="16.65" y2="16.65" />
                  </svg>
                  {" "}
                  <span>climate change</span>
                </div>
                {" "}
                <span className="search-field__kbd">⌘ K</span>
              </div>
              <div className="search-panel__hint">Search your notes and files</div>
              <div className="search-results">
                <div>
                  <div className="search-result__title">Global Warming</div>
                  <div className="search-result__text">Rising global temperatures are causing...</div>
                </div>
                <div>
                  <div className="search-result__title">Carbon Footprint</div>
                  <div className="search-result__text">Reducing our carbon footprint is essential...</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* GET STARTED SHEET */}
      <section id="get-started" className="sheet sheet--get-started">
        <div className="container get-started__inner">
          <h2 className="section-title">Get Started</h2>
          <p className="section-sub">Download the app and start taking notes the Lin way</p>
          <div className="get-started__cta">
            <a href="#closing" className="btn-download">Download</a>
          </div>
        </div>
      </section>
      {/* MEET YOUR NEW HOME SHEET */}
      <section className="sheet sheet--new-home">
        <div className="container">
          <div className="section-head section-head--left">
            <h2 className="section-title section-title--36">Meet your new home</h2>
          </div>
          <div className="capability-list">
            <div className="capability-row" data-reveal="" style={{ transitionDelay: "0ms" }}>
              <svg
                className="capability-row__icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
              </svg>
              {" "}
              <p className="capability-row__text">
                <span className="capability-row__lead">Powerful and easy-to-use</span>
                {" — Lin is designed to make note-taking a breeze"}
              </p>
            </div>
            <div className="capability-row" data-reveal="" style={{ transitionDelay: "70ms" }}>
              <svg
                className="capability-row__icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="10" />
                <circle cx="12" cy="12" r="6" />
                <circle cx="12" cy="12" r="2" />
              </svg>
              {" "}
              <p className="capability-row__text">
                <span className="capability-row__lead">Stay focused and organized</span>
                {" — Keep your thoughts and ideas in one place"}
              </p>
            </div>
            <div className="capability-row" data-reveal="" style={{ transitionDelay: "140ms" }}>
              <svg
                className="capability-row__icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <line x1="8" y1="6" x2="21" y2="6" />
                <line x1="8" y1="12" x2="21" y2="12" />
                <line x1="8" y1="18" x2="21" y2="18" />
                <polyline points="3 6 4 7 6 5" />
                <polyline points="3 12 4 13 6 11" />
                <polyline points="3 18 4 19 6 17" />
              </svg>
              {" "}
              <p className="capability-row__text">
                <span className="capability-row__lead">Check off tasks</span>
                {" — Track your progress and stay on top of your to-do list"}
              </p>
            </div>
            <div className="capability-row" data-reveal="" style={{ transitionDelay: "210ms" }}>
              <svg
                className="capability-row__icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
                <line x1="11" y1="8" x2="11" y2="14" />
                <line x1="8" y1="11" x2="14" y2="11" />
              </svg>
              {" "}
              <p className="capability-row__text">
                <span className="capability-row__lead">Add attachments</span>
                {" — Attach files and images to your notes for easy reference"}
              </p>
            </div>
            <div className="capability-row" data-reveal="" style={{ transitionDelay: "280ms" }}>
              <svg
                className="capability-row__icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
                <circle cx="12" cy="14" r="3" />
                <polyline points="12 12.5 12 14 13 14.5" />
              </svg>
              {" "}
              <p className="capability-row__text">
                <span className="capability-row__lead">Set reminders</span>
                {" — Never forget an important note with Lin’s reminder feature"}
              </p>
            </div>
            <div className="capability-row" data-reveal="" style={{ transitionDelay: "350ms" }}>
              <svg
                className="capability-row__icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
              </svg>
              {" "}
              <p className="capability-row__text">
                <span className="capability-row__lead">Collaborate with others</span>
                {" — Share your notes with others and work together seamlessly"}
              </p>
            </div>
          </div>
        </div>
      </section>
      {/* CLEANED & ORGANIZED SHEET */}
      <section className="sheet sheet--cleaned">
        <div className="container">
          <div className="section-head section-head--left">
            <h2 className="section-title">{"Cleaned & organized"}</h2>
            <p className="section-sub">
              Lin helps you organize your thoughts and knowledge in a way that’s personal and meaningful
            </p>
          </div>
          <div className="cleaned-grid">
            <div className="list-panel">
              <div className="tabs">
                <span className="tab tab--active">
                  <span className="tab__dot" />
                  Today
                </span>
                {" "}
                <span className="tab">Tomorrow</span>
                {" "}
                <span className="tab">Ideas</span>
                {" "}
                <span className="tab">Journal</span>
              </div>
              <div className="note-cards">
                <div className="note-card" data-reveal="" style={{ transitionDelay: "0ms" }}>
                  <div className="note-card__title">Note</div>
                  <div className="note-card__body">This is a sample note. You can edit it or delete it.</div>
                  <div className="note-card__footer">
                    <span className="tag-pill">Tag</span>
                    {" "}
                    <span>8:20 AM</span>
                  </div>
                </div>
                <div className="note-card" data-reveal="" style={{ transitionDelay: "60ms" }}>
                  <div className="note-card__title">Buy groceries</div>
                  <div className="note-card__body">Don’t forget to buy milk, eggs, and bread on the way home.</div>
                  <div className="note-card__footer">
                    <span className="tag-pill">Tag</span>
                    {" "}
                    <span>8:20 AM</span>
                  </div>
                </div>
                <div className="note-card" data-reveal="" style={{ transitionDelay: "120ms" }}>
                  <div className="note-card__title">Meeting with the team</div>
                  <div className="note-card__body">Discuss the new project timeline and assign tasks.</div>
                  <div className="note-card__footer">
                    <span className="tag-pill">Work</span>
                    {" "}
                    <span>8:20 AM</span>
                  </div>
                </div>
                <div className="note-card" data-reveal="" style={{ transitionDelay: "180ms" }}>
                  <div className="note-card__title">Call the dentist</div>
                  <div className="note-card__body">Schedule a cleaning appointment for next week.</div>
                  <div className="note-card__footer">
                    <span className="tag-pill">Tag</span>
                    {" "}
                    <span>8:20 AM</span>
                  </div>
                </div>
                <div className="note-card" data-reveal="" style={{ transitionDelay: "240ms" }}>
                  <div className="note-card__title">Read a book</div>
                  <div className="note-card__body">Pick up that novel you’ve been meaning to read.</div>
                  <div className="note-card__footer">
                    <span className="tag-pill">Tag</span>
                    {" "}
                    <span>8:20 AM</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="bias-panel">
              <svg
                width="40"
                height="40"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#ffffff"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="3" y="3" width="12" height="14" rx="2" />
                <path d="M7 7h10a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H7" />
              </svg>
              {" "}
              <h3 className="bias-panel__title">Uncovering Cognitive Biases</h3>
              <p className="bias-panel__body">
                Cognitive biases are mental shortcuts that can lead to errors in judgment. By understanding these biases, you can make more informed decisions.
              </p>
              <p className="bias-panel__body">
                Lin can help you analyze your notes and uncover any cognitive biases that may be present.
              </p>
            </div>
          </div>
        </div>
      </section>
      {/* UNIQUELY YOURS SHEET */}
      <section id="uniquely" className="sheet sheet--uniquely">
        <div className="container">
          <div className="section-head">
            <h2 className="section-title">Uniquely Yours</h2>
            <p className="section-sub">Customize Lin to fit your personal style and preferences</p>
          </div>
          <div className="theme-switcher" id="themeSwitcher" role="group" aria-label="Theme color">
            <button
              type="button"
              className="swatch"
              style={{ backgroundColor: "#000000" }}
              aria-label="Black theme"
            />
            {" "}
            <button
              type="button"
              className="swatch"
              style={{ backgroundColor: "#b9a0d4" }}
              aria-label="Lavender theme"
            />
            {" "}
            <button
              type="button"
              className="swatch swatch--active"
              style={{ backgroundColor: "#ff4d00" }}
              aria-label="Orange theme"
            />
            {" "}
            <button
              type="button"
              className="swatch"
              style={{ backgroundColor: "#a8d8cf" }}
              aria-label="Mint theme"
            />
            {" "}
            <button
              type="button"
              className="swatch"
              style={{ backgroundColor: "#d9e69a" }}
              aria-label="Lime theme"
            />
          </div>
          <div className="share-card">
            <div>
              <h3 className="share-card__title">
                Share your
                <br />
                knowledge
              </h3>
              <p className="share-card__copy">
                Collaborate with others and share your notes with just a few clicks. Lin makes it easy to work together and stay on the same page.
              </p>
            </div>
            <div className="share-card__right">
              <div className="share-note">
                <div className="share-note__left">
                  <div className="share-note__icon" aria-hidden="true">
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#ffffff"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                      <polyline points="14 2 14 8 20 8" />
                    </svg>
                  </div>
                  <div>
                    <div className="share-note__title">Note</div>
                    <div className="share-note__date">September 14</div>
                  </div>
                </div>
                {" "}
                <span className="share-note__dots" aria-hidden="true">•••</span>
              </div>
              {" "}
              <span className="share-pill">Share</span>
            </div>
          </div>
        </div>
      </section>
      {/* CLOSING CTA SHEET */}
      <section id="closing" className="sheet sheet--closing">
        <div className="container">
          <div className="section-head">
            <h2 className="section-title">Take notes with Lin</h2>
            <p className="section-sub">Download the app and start taking notes the Lin way</p>
          </div>
          <div className="email-bar-wrap">
            <form className="email-bar">
              <input
                type="email"
                className="email-bar__input"
                placeholder="Enter your email"
                aria-label="Enter your email"
              />
              {" "}
              <button type="submit" className="btn-download">Download</button>
            </form>
          </div>
        </div>
      </section>
      {/* FOOTER SHEET */}
      <footer className="sheet sheet--footer">
        <div className="container">
          <div className="footer__top">
            <div>
              <div className="app-icon" aria-hidden="true">
                <svg
                  width="26"
                  height="30"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#ffffff"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                </svg>
              </div>
              <p className="footer__copy">
                {" © 2023 by lin. All rights reserved."}
                <br />
                {" Made with ♥ from Denmark "}
              </p>
            </div>
            <div className="footer__cols">
              <div>
                <div className="footer__col-title">Product</div>
                <ul className="footer__links">
                  <li>
                    <a href="#" className="footer__link">Home</a>
                  </li>
                  <li>
                    <a href="#discover" className="footer__link">About</a>
                  </li>
                  <li>
                    <a href="#uniquely" className="footer__link">Community</a>
                  </li>
                </ul>
              </div>
              <div>
                <div className="footer__col-title">Socials</div>
                <ul className="footer__links">
                  <li>
                    <a href="#" className="footer__link">Twitter</a>
                  </li>
                  <li>
                    <a href="#" className="footer__link">Instagram</a>
                  </li>
                  <li>
                    <a href="#" className="footer__link">LinkedIn</a>
                  </li>
                  <li>
                    <a href="#" className="footer__link">GitHub</a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <div className="legal-bar">
            <div className="legal-bar__links">
              <a href="#">Terms and Conditions</a>
              {" "}
              <a href="#">Privacy Policy</a>
            </div>
            <div className="legal-bar__socials">
              <a href="#" aria-label="Twitter">
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
                </svg>
              </a>
              {" "}
              <a href="#" aria-label="Instagram">
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>
              {" "}
              <a href="#" aria-label="LinkedIn">
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect x="2" y="9" width="4" height="12" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </footer>
      <Behavior />
    </>
  );
}
