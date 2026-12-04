/* eslint-disable @next/next/no-img-element */
import Behavior from "./behavior";

export default function Page() {
  return (
    <>
      {/* Header */}
      <header className="site-header">
        <div className="container header-inner">
          <div className="header-left">
            <a href="#" className="brand-mark" aria-label="Notes Home">
              <svg width="30" height="30" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="10" fill="currentColor" />
                <circle cx="10" cy="10" r="3" fill="#faf9f4" />
                <line
                  x1="12.5"
                  y1="12.5"
                  x2="17"
                  y2="17"
                  stroke="#faf9f4"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
              </svg>
            </a>
            {" "}
            <nav className="main-nav" aria-label="Primary">
              <a href="#capture" className="nav-link">
                {" Features "}
                <svg
                  className="chevron"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </a>
              {" "}
              <a href="#pricing" className="nav-link">
                {" Pricing "}
                <svg
                  className="chevron"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </a>
              {" "}
              <a href="#about" className="nav-link">
                {" About "}
                <svg
                  className="chevron"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </a>
              {" "}
              <a href="#blog" className="nav-link">Blog</a>
            </nav>
          </div>
          <div className="header-actions">
            <a href="#try" className="btn btn-header btn-light">Try for free</a>
            {" "}
            <a href="#download" className="btn btn-header btn-dark">Download</a>
          </div>
        </div>
      </header>
      <main>
        {/* Hero */}
        <section className="hero container">
          <h1 className="hero-headline">
            <span className="reveal-line">
              <span>Your second brain,</span>
            </span>
            {" "}
            <span className="reveal-line delay-1">
              <span>made real.</span>
            </span>
          </h1>
          <p className="hero-subline">
            {" An intelligent note-taking app that captures, organizes, and recalls"}
            <br />
            {" everything you need - so you can focus on what matters most. "}
          </p>
          <div className="hero-cta-wrap">
            <a href="#try" className="btn btn-hero btn-dark">Try for free</a>
          </div>
        </section>
        {/* Capture Stage */}
        <section className="capture-stage-wrap" aria-label="Capture preview">
          <div className="capture-stage">
            <div className="capture-stage-inner">
              <div className="stage-arc" aria-hidden="true" />
              <div className="stage-composition">
                {/* News Card */}
                <article className="news-card">
                  <div className="news-photo-wrap">
                    <img
                      src="/variants/with-juice/fable-5.2/2/0.jpg"
                      alt="Two space-suited astronauts standing on the grey cratered lunar surface with curved blue-and-white Earth above"
                      data-img="0"
                    />
                  </div>
                  <h2 className="news-headline">
                    {" NASA's Artemis III Mission:"}
                    <br />
                    {" Lunar South Pole Exploration "}
                  </h2>
                  <div className="news-byline">
                    <img
                      src="/variants/with-juice/fable-5.2/2/13.jpg"
                      alt="Circular headshot of a short-haired man in a dark shirt"
                      data-img="1"
                    />
                    {" "}
                    <span>Jessica · 2h ago</span>
                  </div>
                </article>
                {/* Phone Interface */}
                <div className="phone-frame" id="stagePhone" aria-label="Notes mobile app">
                  <div className="phone-screen">
                    <div className="phone-status">
                      <span>9:41</span>
                      {" "}
                      <div className="phone-island" />
                      {" "}
                      <span>5G</span>
                    </div>
                    <div className="phone-search">
                      <svg
                        width="13"
                        height="13"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.75"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <circle cx="11" cy="11" r="8" />
                        <line x1="21" y1="21" x2="16.65" y2="16.65" />
                      </svg>
                      {" "}
                      <span>Search</span>
                    </div>
                    <div className="phone-section-title">Today</div>
                    <div className="phone-list">
                      <div className="phone-row">
                        <div className="phone-row-title">Quick note</div>
                        <div className="phone-row-sub">Jot down a quick note</div>
                      </div>
                      <div className="phone-row">
                        <div className="phone-row-title">Voice note</div>
                        <div className="phone-row-sub">Record a voice note</div>
                      </div>
                    </div>
                    <div className="phone-section-title">Favorites</div>
                    <div className="phone-list">
                      <div className="phone-row">
                        <div className="phone-row-title">Daily standup</div>
                        <div className="phone-row-sub">Review notes before daily standup meeting</div>
                      </div>
                      <div className="phone-row">
                        <div className="phone-row-title">Product roadmap</div>
                        <div className="phone-row-sub">Open product roadmap</div>
                      </div>
                    </div>
                    <div className="phone-section-title">Recent</div>
                    <div className="phone-list">
                      <div className="phone-row">
                        <div className="phone-row-title">Daily standup</div>
                      </div>
                      <div className="phone-row">
                        <div className="phone-row-title">Meeting notes</div>
                      </div>
                    </div>
                    <div className="phone-tabbar">
                      <div className="phone-tab">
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
                          <circle cx="11" cy="11" r="8" />
                          <line x1="21" y1="21" x2="16.65" y2="16.65" />
                        </svg>
                        {" "}
                        <span>Search</span>
                      </div>
                      <div className="phone-tab">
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
                          <line x1="12" y1="5" x2="12" y2="19" />
                          <line x1="5" y1="12" x2="19" y2="12" />
                        </svg>
                        {" "}
                        <span>Add</span>
                      </div>
                      <div className="phone-tab">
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
                          <rect x="3" y="3" width="7" height="7" />
                          <rect x="14" y="3" width="7" height="7" />
                          <rect x="14" y="14" width="7" height="7" />
                          <rect x="3" y="14" width="7" height="7" />
                        </svg>
                        {" "}
                        <span>Browse</span>
                      </div>
                    </div>
                    <div className="phone-home-bar" />
                  </div>
                </div>
              </div>
              <div className="stage-footer">
                <div className="stage-footer-left">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <line x1="12" y1="5" x2="12" y2="19" />
                    <line x1="5" y1="12" x2="19" y2="12" />
                  </svg>
                  {" "}
                  <span>Add a note, recording, file, webpage, and more...</span>
                </div>
                <div className="stage-footer-right">
                  <span className="kbd-pill">⌘ K</span>
                  {" "}
                  <span>Quick actions</span>
                </div>
              </div>
            </div>
          </div>
          <div className="stage-bottom-circle" aria-hidden="true" />
        </section>
        {/* Press Quote */}
        <section className="press-section container">
          <blockquote className="press-quote">
            {" “I use Notes daily to help stay on top of"}
            <br />
            {" all the news and research in AI.” "}
          </blockquote>
          <div className="press-logos" aria-label="Featured in">
            <span>bonzo</span>
            {" "}
            <span>TechCrunch</span>
            {" "}
            <span>PYMNTS</span>
            {" "}
            <span>StartupNews</span>
            {" "}
            <span>9to5Mac</span>
          </div>
          <p className="press-credit">
            {" AI startup founders and"}
            <br />
            {" tech journalists "}
          </p>
        </section>
        {/* Chapter 1: Capture */}
        <section id="capture" className="chapter-intro container">
          <div className="chapter-headline-row">
            <h2 className="chapter-headline">Capture anything</h2>
            {" "}
            <span className="ai-badge">AI</span>
          </div>
          <p className="chapter-subline">
            {" Start notes however they come to mind —"}
            <br />
            {" type, talk, or just open your browser. "}
          </p>
          <div className="feature-rows">
            {/* Copy Row */}
            <div className="feature-row">
              <div>
                <h3 className="feature-heading">
                  {" Copy anywhere. "}
                  <span className="muted">Paste everywhere.</span>
                </h3>
                <p className="feature-para">
                  {" Select any text or image and instantly save it to a note — no apps to switch between, no context to lose. "}
                </p>
              </div>
              <div className="feature-visual">
                <div className="copy-panel">
                  <div className="copy-ghost-text">
                    <span className="selected">Copy anywhere.</span>
                    <br />
                    {" Paste everywhere. "}
                  </div>
                  <div className="copy-menu">
                    <div className="copy-menu-item">
                      <span className="copy-menu-left">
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
                          <line x1="12" y1="5" x2="12" y2="19" />
                          <line x1="5" y1="12" x2="19" y2="12" />
                        </svg>
                        {" Add to note "}
                      </span>
                    </div>
                    <div className="copy-menu-item">
                      <span className="copy-menu-left">New note</span>
                      {" "}
                      <span className="copy-shortcut">N</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* Browser Bar Row */}
            <div className="feature-row">
              <div>
                <h3 className="feature-heading">
                  {" Capture from your browser. "}
                  <span className="muted">{"Save while you're browsing."}</span>
                </h3>
                <p className="feature-para">
                  {" Install the Notes browser extension to save tabs, highlights, and articles directly — even if you're not using Notes. "}
                </p>
              </div>
              <div className="feature-visual">
                <div className="browser-bar">
                  <div className="window-dots">
                    <span className="window-dot" />
                    {" "}
                    <span className="window-dot" />
                    {" "}
                    <span className="window-dot" />
                  </div>
                  <div className="browser-url">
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
                      <line x1="19" y1="12" x2="5" y2="12" />
                      <polyline points="12 19 5 12 12 5" />
                    </svg>
                    {" "}
                    <span>notes.app</span>
                  </div>
                  <div className="browser-tools">
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <line x1="12" y1="5" x2="12" y2="19" />
                      <line x1="5" y1="12" x2="19" y2="12" />
                    </svg>
                    {" "}
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <line x1="12" y1="19" x2="12" y2="5" />
                      <polyline points="5 12 12 5 19 12" />
                    </svg>
                    {" "}
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
                    </svg>
                    {" "}
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
                      <polyline points="16 6 12 2 8 6" />
                      <line x1="12" y1="2" x2="12" y2="15" />
                    </svg>
                    {" "}
                    <span className="browser-dl-btn">
                      <svg
                        width="15"
                        height="15"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.75"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                        <polyline points="7 10 12 15 17 10" />
                        <line x1="12" y1="15" x2="12" y2="3" />
                      </svg>
                    </span>
                  </div>
                </div>
              </div>
            </div>
            {/* Voice Row */}
            <div className="feature-row">
              <div>
                <h3 className="feature-heading">
                  {" Talk it down. "}
                  <span className="muted">Let Notes write it down.</span>
                </h3>
                <p className="feature-para">
                  {" Start a voice note from anywhere — your mic, your keyboard, or just by saying \"Hey Notes\". "}
                </p>
              </div>
              <div className="feature-visual">
                <div className="voice-stage" data-observe="">
                  <div className="voice-ring r1" />
                  <div className="voice-ring r2" />
                  <div className="voice-ring r3" />
                  <div className="voice-core">
                    <svg
                      width="32"
                      height="32"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <line x1="4" y1="10" x2="4" y2="14" />
                      <line x1="8" y1="7" x2="8" y2="17" />
                      <line x1="12" y1="4" x2="12" y2="20" />
                      <line x1="16" y1="7" x2="16" y2="17" />
                      <line x1="20" y1="10" x2="20" y2="14" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
            {/* Quick Add Row */}
            <div className="feature-row">
              <div>
                <h3 className="feature-heading">
                  {" Quick add. "}
                  <span className="muted">Anything, from anywhere.</span>
                </h3>
                <p className="feature-para">
                  {" Hit ⌃ Space to open Notes from any app — add a note, recording, file, or link without breaking your flow. "}
                </p>
              </div>
              <div className="feature-visual">
                <div className="keycap-card">
                  <span className="keycap-top">ctrl</span>
                  {" "}
                  <span className="keycap-bottom">space</span>
                </div>
              </div>
            </div>
            {/* Instantly Findable Row */}
            <div className="feature-row">
              <div>
                <h3 className="feature-heading">
                  {" Instantly findable. "}
                  <span className="muted">Even before you finish typing.</span>
                </h3>
                <p className="feature-para">
                  {" Every note is indexed as you write, so you can find what you need before you've finished typing the query. "}
                </p>
              </div>
              <div className="feature-visual">
                <div className="findable-panel">
                  <div className="findable-label">
                    {" Search "}
                    <span className="findable-caret" />
                  </div>
                  <div className="findable-input">
                    <span>Product…</span>
                    {" "}
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
                      <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
                      <line x1="12" y1="19" x2="12" y2="23" />
                      <line x1="8" y1="23" x2="16" y2="23" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* Chapter 2: Organize (Burgundy) */}
        <section id="organize" className="organize-band">
          <div className="container">
            <h2 className="chapter-headline">Organize everything</h2>
            <p className="chapter-subline">
              {" Notes structure themselves. You stay focused."}
              <br />
              {" Notes organizes what you capture automatically — so you can focus on creating, not cleaning up. "}
            </p>
            {/* Signature 2px Arc */}
            <div className="organize-arc-wrap" data-observe="" aria-hidden="true">
              <div className="arc-lit" />
              <div className="arc-dark" />
            </div>
            {/* Six-tile File Grid */}
            <div className="file-grid" data-observe="">
              <div className="file-tile pdf">
                <span className="tile-word-lg">PDF</span>
              </div>
              <div className="file-tile">
                <span className="tile-word-ai">AI</span>
                {" "}
                <div className="ai-pill-overlay">
                  <span>＋ New...</span>
                  {" "}
                  <span className="return-key">↵ Return</span>
                </div>
              </div>
              <div className="file-tile audio">
                <span className="tile-word-audio">Audio</span>
              </div>
              <div className="file-tile">
                <span className="tile-word-video">Video</span>
              </div>
              <div className="file-tile webpage">
                <span className="tile-word-web">Webpage</span>
              </div>
              <div className="file-tile">
                <span className="tile-word-doc">Document</span>
              </div>
            </div>
            {/* Organize Feature Rows */}
            <div className="organize-rows">
              {/* Smart Folders */}
              <div className="feature-row">
                <div>
                  <h3 className="feature-heading">
                    {" Smart folders. "}
                    <span className="muted">That organize themselves.</span>
                  </h3>
                  <p className="feature-para">
                    {" Create folders with rules — like \"Due this week\" or \"From Audrey\" — and Notes sorts what goes in them, automatically. "}
                  </p>
                </div>
                <div className="feature-visual">
                  <div className="folder-stack">
                    <div className="folder-chip">
                      <span>Daily standup</span>
                    </div>
                    <div className="folder-chip">
                      <span>Product sync</span>
                    </div>
                    <div className="folder-chip">
                      <span>Productivity meeting</span>
                    </div>
                    <div className="folder-chip">
                      <span>Quick thoughts</span>
                    </div>
                  </div>
                </div>
              </div>
              {/* Your Library */}
              <div className="feature-row">
                <div>
                  <h3 className="feature-heading">
                    {" Your library. "}
                    <span className="muted">Finally, in order.</span>
                  </h3>
                  <p className="feature-para">
                    {" Everything you capture lives in one searchable library — notes, clippings, files, and more, all tagged and ready when you need them. "}
                  </p>
                </div>
                <div className="feature-visual">
                  <div className="mini-library-grid">
                    <div className="lib-card photo-card">
                      <img
                        src="/variants/with-juice/fable-5.2/2/1.jpg"
                        alt="Wide desert landscape of rust-red sand and a low dark rocky outcrop"
                        data-img="2"
                      />
                      {" "}
                      <div className="frosted-overlay">
                        <span className="lib-title">Ideas</span>
                        {" "}
                        <span className="lib-sub">Exploring Ideas</span>
                      </div>
                    </div>
                    <div className="lib-card pdf-mini">PDF</div>
                    <div className="lib-card portrait-card">
                      <img
                        className="portrait-overlap"
                        src="/variants/with-juice/fable-5.2/2/14.jpg"
                        alt="Circular portrait of David in soft natural light"
                        data-img="3"
                      />
                      {" "}
                      <div>
                        <div className="lib-title">Daily Reading List</div>
                        <div className="lib-sub">Add your daily reading list here</div>
                      </div>
                      <div className="tag-row">
                        <span className="tag-pill">add</span>
                        {" "}
                        <span className="tag-pill">reading</span>
                        {" "}
                        <span className="tag-pill">list</span>
                      </div>
                    </div>
                    <div className="lib-card audio-mini">Audio</div>
                    <div className="lib-card portrait-card">
                      <img
                        className="portrait-overlap"
                        src="/variants/with-juice/fable-5.2/2/15.jpg"
                        alt="Circular portrait of smiling red-haired woman Audrey"
                        data-img="4"
                      />
                      {" "}
                      <div>
                        <div className="lib-title">Productivity Meeting</div>
                        <div className="lib-sub">Take notes here</div>
                      </div>
                      <div className="tag-row">
                        <span className="tag-pill">productivity</span>
                        {" "}
                        <span className="tag-pill">meeting</span>
                        {" "}
                        <span className="tag-pill">notes</span>
                      </div>
                    </div>
                    <div className="lib-card web-mini">Webpage</div>
                  </div>
                </div>
              </div>
              {/* Tags */}
              <div className="feature-row">
                <div>
                  <h3 className="feature-heading">
                    {" Tags. "}
                    <span className="muted">Applied automatically.</span>
                  </h3>
                  <p className="feature-para">
                    {" Notes reads every note as you write and suggests tags, people, and projects — so related things stay connected without you doing a thing. "}
                  </p>
                </div>
                <div className="feature-visual">
                  <div className="white-note-card">
                    <div className="white-note-title">Daily standup</div>
                    <div className="staggered-tags">
                      <span className="tag-pill">productivity</span>
                      {" "}
                      <span className="tag-pill">meeting</span>
                      {" "}
                      <span className="tag-pill">notes</span>
                    </div>
                  </div>
                </div>
              </div>
              {/* Connected */}
              <div className="feature-row">
                <div>
                  <h3 className="feature-heading">
                    {" Connected. "}
                    <span className="muted">Even when you forget to.</span>
                  </h3>
                  <p className="feature-para">
                    {" Mentions, links, and references pull related notes together — your knowledge graph builds itself in the background. "}
                  </p>
                </div>
                <div className="feature-visual">
                  <div className="connected-stack">
                    <div className="white-note-card">
                      <div className="white-note-title">Daily standup</div>
                      <div className="note-add-line">
                        <span>Add a note...</span>
                        {" "}
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.75"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
                          <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
                        </svg>
                      </div>
                    </div>
                    <div className="white-note-card connected-faint">
                      <div className="white-note-title">Product sync</div>
                      <div className="lib-sub" style={{ marginTop: "12px", fontSize: "13px" }}>
                        {" Nothing here yet. Start a note or bring in an idea. "}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* Chapter 3: Recall */}
        <section id="recall" className="chapter-intro container">
          <h2 className="chapter-headline">Recall everything</h2>
          <p className="chapter-subline">
            {" Find what you need in seconds."}
            <br />
            {" Notes knows what you're looking for — even if you can't quite put it into words. "}
          </p>
          <div className="recall-rows">
            {/* Search Row */}
            <div className="feature-row">
              <div>
                <h3 className="feature-heading">
                  {" Search. "}
                  <span className="muted">That actually understands you.</span>
                </h3>
                <p className="feature-para">
                  {" Type a phrase, a feeling, or half a thought — Notes finds the note you meant, not just the one with the right words. "}
                </p>
              </div>
              <div className="feature-visual">
                <div className="search-window" data-observe="">
                  <div className="search-win-header">
                    <span>Search</span>
                    {" "}
                    <span>⌘ K</span>
                  </div>
                  <div className="search-input-box">
                    <span>Meeting notes</span>
                    {" "}
                    <svg
                      width="15"
                      height="15"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <circle cx="11" cy="11" r="8" />
                      <line x1="21" y1="21" x2="16.65" y2="16.65" />
                    </svg>
                  </div>
                  <div className="search-toolbar">
                    <span className="search-tab active">Notes</span>
                    {" "}
                    <span className="search-tab">Recordings</span>
                    {" "}
                    <span className="search-tab">Files</span>
                    {" "}
                    <span className="search-tab">Webpages</span>
                    {" "}
                    <span className="search-tab ask-ai">Ask AI</span>
                  </div>
                  <div className="search-results-panel">
                    <div className="search-results-count">All notes 6</div>
                    <div className="search-result-row is-selected">
                      <span className="result-left">
                        <span className="result-dot" style={{ background: "var(--mark-blue)" }} />
                        Meeting notes for Product sync
                      </span>
                      {" "}
                      <span className="result-meta">Today · Quick notes</span>
                    </div>
                    <div className="search-result-row">
                      <span className="result-left">
                        <span className="result-dot" style={{ background: "var(--mark-green)" }} />
                        Product meeting notes
                      </span>
                      {" "}
                      <span className="result-meta">Today · Quick notes</span>
                    </div>
                    <div className="search-result-row">
                      <span className="result-left">
                        <span className="result-dot" style={{ background: "var(--mark-olive)" }} />
                        Productivity tips
                      </span>
                      {" "}
                      <span className="result-meta">Today · Quick notes</span>
                    </div>
                    <div className="search-result-row">
                      <span className="result-left">
                        <span className="result-dot" style={{ background: "var(--mark-pink)" }} />
                        Product launch plan
                      </span>
                      {" "}
                      <span className="result-meta">Today · Quick notes</span>
                    </div>
                    <div className="search-result-row">
                      <span className="result-left">
                        <span className="result-dot" style={{ background: "var(--mark-ochre)" }} />
                        Product roadmap
                      </span>
                      {" "}
                      <span className="result-meta">Today · Quick notes</span>
                    </div>
                    <div className="search-result-row">
                      <span className="result-left">
                        <span className="result-dot" style={{ background: "var(--mark-blue)" }} />
                        Product design principles
                      </span>
                      {" "}
                      <span className="result-meta">Today · Quick notes</span>
                    </div>
                  </div>
                  <div className="search-footer">
                    <span>
                      <span className="key-cap">Space</span>
                      Open
                    </span>
                    {" "}
                    <span>
                      <span className="key-cap">⌘B</span>
                      Sidebar
                    </span>
                    {" "}
                    <span>
                      <span className="key-cap">Esc</span>
                      Close
                    </span>
                  </div>
                </div>
              </div>
            </div>
            {/* Ask AI Row */}
            <div className="feature-row">
              <div>
                <h3 className="feature-heading">
                  {" Ask AI. "}
                  <span className="muted">{"About anything you've written."}</span>
                </h3>
                <p className="feature-para">
                  {" Chat with your entire library — ask a question, summarize a project, or pull together a doc from everything you've captured. "}
                </p>
              </div>
              <div className="feature-visual">
                <div className="search-window">
                  <div className="search-win-header">
                    <span>Ask AI</span>
                    {" "}
                    <span>⌘ K</span>
                  </div>
                  <div className="search-input-box">
                    <span>What did Audrey say about the new feature?</span>
                  </div>
                  <div className="ai-chat-body">
                    <p>Audrey mentioned the new feature in a couple of places:</p>
                    <p>
                      {"In today's standup, she said the new feature is on track for next week and that the biggest risk is the design handoff."}
                    </p>
                    <p>
                      {"She also flagged that the copy still needs a pass before it's ready to show anyone outside the team."}
                    </p>
                    <p>Would you like me to pull the full thread or draft an update for the group?</p>
                    <div className="ai-followup">Ask a follow-up</div>
                  </div>
                </div>
              </div>
            </div>
            {/* Reminders Row */}
            <div className="feature-row">
              <div>
                <h3 className="feature-heading">
                  {" Reminders. "}
                  <span className="muted">That know what matters.</span>
                </h3>
                <p className="feature-para">
                  {" Notes learns what's urgent, what's coming up, and what you keep meaning to get back to — then surfaces it at the right time. "}
                </p>
              </div>
              <div className="feature-visual">
                <div className="reminders-panel">
                  <div className="reminder-group-label">Today</div>
                  <div className="reminder-item">
                    <div className="reminder-title">Product launch plan</div>
                    <div className="reminder-sub">Review before standup</div>
                  </div>
                  <div className="reminder-item">
                    <div className="reminder-title">Call with Audrey</div>
                    <div className="reminder-sub">Follow up on design feedback</div>
                  </div>
                  <div className="reminder-group-label">Tomorrow</div>
                  <div className="reminder-item">
                    <div className="reminder-title">Product sync</div>
                    <div className="reminder-sub">Share updated roadmap</div>
                  </div>
                </div>
              </div>
            </div>
            {/* Books Row */}
            <div className="feature-row">
              <div>
                <h3 className="feature-heading">
                  {" Books. "}
                  <span className="muted">Read like you mean it.</span>
                </h3>
                <p className="feature-para">
                  {" Highlight as you read, capture thoughts in the margin, and let Notes connect what you're reading to everything else you know. "}
                </p>
              </div>
              <div className="feature-visual">
                <div className="photo-showcase">
                  <div className="photo-backdrop-box">
                    <img
                      src="/variants/with-juice/fable-5.2/2/2.jpg"
                      alt="Sunlit interior of a timber-lined cabin with tall windows onto wooded hills"
                      data-img="5"
                    />
                    {" "}
                    <div className="photo-frosted-bar">Travel</div>
                  </div>
                  <div className="mini-cards-overlap">
                    <div className="mini-book-card">
                      <div className="mini-book-head">
                        <img
                          className="mini-book-cover"
                          src="/variants/with-juice/fable-5.2/2/3.jpg"
                          alt="Green and cream book cover The Art of Living"
                          data-img="6"
                        />
                        {" "}
                        <div className="mini-book-title">The Art of Living</div>
                      </div>
                      <div className="mini-book-copy">
                        Morning pages, single-mindedness, and doing one thing at a time.
                      </div>
                    </div>
                    <div className="mini-book-card">
                      <div className="mini-book-head">
                        <img
                          className="mini-book-cover"
                          src="/variants/with-juice/fable-5.2/2/4.jpg"
                          alt="Deep-blue book cover Creative Thinking"
                          data-img="7"
                        />
                        {" "}
                        <div className="mini-book-title">Creative Thinking</div>
                      </div>
                      <div className="mini-book-copy">
                        {"Ideas come from connecting unrelated things you've seen before."}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* Moon Row */}
            <div className="feature-row">
              <div>
                <h3 className="feature-heading">
                  {" Moon missions. "}
                  <span className="muted">And grocery lists.</span>
                </h3>
                <p className="feature-para">
                  {" Capture anything — an article, a tab, a half-formed thought — and Notes keeps it all together, quietly, until you need it. "}
                </p>
              </div>
              <div className="feature-visual">
                <div className="photo-showcase">
                  <div className="photo-backdrop-box">
                    <img
                      src="/variants/with-juice/fable-5.2/2/5.jpg"
                      alt="Monochrome archival photograph of the Moon's cratered surface"
                      data-img="11"
                    />
                    {" "}
                    <div className="photo-frosted-bar">Moon Landing</div>
                  </div>
                  <div className="single-overlap-card">
                    <div className="lib-title" style={{ fontSize: "16px" }}>Apollo 11 Mission Profile</div>
                    <div className="apollo-grid">
                      <div>
                        <ul className="apollo-list">
                          <li>Launch</li>
                          <li>Command module Columbia</li>
                          <li>Lunar module Eagle</li>
                        </ul>
                        <div className="tag-row">
                          <span className="tag-pill">apollo-11</span>
                          {" "}
                          <span className="tag-pill">mission-profile</span>
                          {" "}
                          <span className="tag-pill">nasa</span>
                        </div>
                      </div>
                      {" "}
                      <img
                        className="apollo-strip"
                        src="/variants/with-juice/fable-5.2/2/6.jpg"
                        alt="Black-and-white portrait strip of Apollo astronauts in their suits"
                        data-img="12"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* Fashion Row */}
            <div className="feature-row">
              <div>
                <h3 className="feature-heading">
                  {" Fashion weeks. "}
                  <span className="muted">And standup meetings.</span>
                </h3>
                <p className="feature-para">
                  {" Whether you're clipping runway looks or scribbling quick thoughts in a meeting, Notes keeps everything close at hand — and out of your head. "}
                </p>
              </div>
              <div className="feature-visual">
                <div className="photo-showcase">
                  <div className="photo-backdrop-box">
                    <img
                      src="/variants/with-juice/fable-5.2/2/7.jpg"
                      alt="Studio fashion photograph of a model in a bright yellow outfit against a pink backdrop"
                      data-img="13"
                    />
                    {" "}
                    <div className="photo-frosted-bar">Fashion</div>
                  </div>
                  <div className="single-overlap-card">
                    <div className="lib-title" style={{ fontSize: "16px" }}>Fashion Notes</div>
                    <div className="fashion-card-flex">
                      <div>
                        <p className="mini-book-copy" style={{ fontSize: "13px", marginBottom: "10px" }}>
                          {" Yellow is back — bright, confident, a little unexpected. "}
                        </p>
                        <div className="tag-row">
                          <span className="tag-pill">color</span>
                          {" "}
                          <span className="tag-pill">yellow</span>
                          {" "}
                          <span className="tag-pill">style</span>
                        </div>
                      </div>
                      {" "}
                      <img
                        className="fashion-thumb"
                        src="/variants/with-juice/fable-5.2/2/8.jpg"
                        alt="Colour fashion photograph of a model in a yellow top and dark skirt"
                        data-img="14"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* Design Row */}
            <div className="feature-row">
              <div>
                <h3 className="feature-heading">
                  {" Design docs. "}
                  <span className="muted">And dinner plans.</span>
                </h3>
                <p className="feature-para">
                  {" The big stuff and the small stuff belong together. Notes holds both — and helps you find either one the moment it matters. "}
                </p>
              </div>
              <div className="feature-visual">
                <div className="photo-showcase">
                  <div className="photo-backdrop-box">
                    <img
                      src="/variants/with-juice/fable-5.2/2/9.jpg"
                      alt="Editorial portrait of a dark-haired woman in a light shirt against a warm beige backdrop"
                      data-img="15"
                    />
                    {" "}
                    <div className="photo-frosted-bar">Design</div>
                  </div>
                  <div className="single-overlap-card">
                    <div className="meeting-head">
                      <img
                        src="/variants/with-juice/fable-5.2/2/16.jpg"
                        alt="Small circular headshot of Jessica in a light top"
                        data-img="16"
                      />
                      {" "}
                      <div>
                        <div className="lib-title">Meeting Notes</div>
                        <div className="lib-sub" style={{ marginTop: "0" }}>Today · Quick notes</div>
                      </div>
                    </div>
                    <p className="mini-book-copy" style={{ fontSize: "13px", marginBottom: "10px" }}>
                      {" Review open design questions and next steps before the afternoon sync. "}
                    </p>
                    <div className="tag-row">
                      <span className="tag-pill">design</span>
                      {" "}
                      <span className="tag-pill">meeting</span>
                      {" "}
                      <span className="tag-pill">notes</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* Closing Cards */}
        <section id="download" className="closing-section container">
          {/* Card 1: Stone */}
          <article className="closing-card stone" data-observe="">
            <div className="closing-content">
              <div>
                <h2 className="closing-headline">
                  {" All your notes."}
                  <br />
                  {" Finally connected. "}
                </h2>
              </div>
              <div className="closing-actions">
                <a href="#try" className="btn btn-hero btn-dark">Sign up</a>
                {" "}
                <a href="#try" className="closing-link">
                  {"Try Notes now "}
                  <span className="arrow">→</span>
                </a>
              </div>
            </div>
            <div className="closing-photo-wrap">
              <img
                src="/variants/with-juice/fable-5.2/2/10.jpg"
                alt="Sunlit interior of a timber-lined cabin"
                data-img="5"
              />
            </div>
          </article>
          {/* Card 2: Charcoal */}
          <article className="closing-card charcoal" data-observe="">
            <div className="closing-content">
              <div>
                <h2 className="closing-headline">
                  {" Everything you read,"}
                  <br />
                  {" remember, and share. "}
                </h2>
                <p className="closing-copy">{" Download for iOS or Android, or install the browser extension. "}</p>
              </div>
              <div className="closing-actions">
                <a href="#download" className="btn btn-hero btn-light">Download the app</a>
                {" "}
                <a href="#download" className="closing-link">
                  {"Get Notes now "}
                  <span className="arrow">→</span>
                </a>
              </div>
            </div>
            <div className="closing-photo-wrap">
              <img
                src="/variants/with-juice/fable-5.2/2/11.jpg"
                alt="Warm close-up of an open paper book's pages in lamplight"
                data-img="8"
              />
            </div>
          </article>
          {/* Card 3: Clay */}
          <article className="closing-card clay" data-observe="">
            <div className="closing-content">
              <div>
                <h2 className="closing-headline">
                  {" Your notes are waiting."}
                  <br />
                  {" So are you. "}
                </h2>
                <p className="closing-copy">
                  {" Install the desktop app and start capturing — your second brain is one download away. "}
                </p>
              </div>
              <div className="closing-actions">
                <a href="#download" className="btn btn-hero btn-dark">Download for Mac or Windows</a>
                {" "}
                <a href="#download" className="closing-link">
                  {"Open Notes now "}
                  <span className="arrow">→</span>
                </a>
              </div>
            </div>
            <div className="closing-photo-wrap">
              <img
                src="/variants/with-juice/fable-5.2/2/12.jpg"
                alt="Monochrome archival photograph of the Moon's cratered surface"
                data-img="11"
              />
            </div>
          </article>
        </section>
      </main>
      {/* Footer */}
      <footer className="site-footer container">
        <div className="footer-grid">
          <div>
            <h3 className="footer-col-title">Features</h3>
            <ul className="footer-links">
              <li>
                <a href="#">AI Notes</a>
              </li>
              <li>
                <a href="#">Smart Search</a>
              </li>
              <li>
                <a href="#">Voice Capture</a>
              </li>
              <li>
                <a href="#">Web Clipper</a>
              </li>
              <li>
                <a href="#">Instant Recall</a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="footer-col-title">Product</h3>
            <ul className="footer-links">
              <li>
                <a href="#">Pricing</a>
              </li>
              <li>
                <a href="#">Download</a>
              </li>
              <li>
                <a href="#">Changelog</a>
              </li>
              <li>
                <a href="#">Roadmap</a>
              </li>
              <li>
                <a href="#">Status</a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="footer-col-title">Resources</h3>
            <ul className="footer-links">
              <li>
                <a href="#">Blog</a>
              </li>
              <li>
                <a href="#">Help Center</a>
              </li>
              <li>
                <a href="#">API Docs</a>
              </li>
              <li>
                <a href="#">Guides</a>
              </li>
              <li>
                <a href="#">Templates</a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="footer-col-title">Company</h3>
            <ul className="footer-links">
              <li>
                <a href="#">About</a>
              </li>
              <li>
                <a href="#">Careers</a>
              </li>
              <li>
                <a href="#">Press</a>
              </li>
              <li>
                <a href="#">Contact</a>
              </li>
              <li>
                <a href="#">Legal</a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="footer-col-title">Follow</h3>
            <ul className="footer-links">
              <li>
                <a href="#">X / Twitter</a>
              </li>
              <li>
                <a href="#">LinkedIn</a>
              </li>
              <li>
                <a href="#">Instagram</a>
              </li>
              <li>
                <a href="#">YouTube</a>
              </li>
              <li>
                <a href="#">TikTok</a>
              </li>
            </ul>
          </div>
          <div className="footer-brand-col">
            <svg
              width="35"
              height="35"
              viewBox="0 0 24 24"
              fill="none"
              style={{ color: "var(--ink-primary)" }}
            >
              <circle cx="12" cy="12" r="10" fill="currentColor" />
              <circle cx="10" cy="10" r="3" fill="#faf9f4" />
              <line
                x1="12.5"
                y1="12.5"
                x2="17"
                y2="17"
                stroke="#faf9f4"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </svg>
            {" "}
            <span>Crafted with care</span>
          </div>
        </div>
        <div className="footer-legal">
          <span>© 2025 Notes. All rights reserved.</span>
          {" "}
          <div className="footer-legal-links">
            <a href="#">Privacy Policy</a>
            {" "}
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </footer>
      {/* Fixed Chat Button */}
      <button className="chat-fab" type="button" aria-label="Open support chat">
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
        </svg>
      </button>
      <Behavior />
    </>
  );
}
