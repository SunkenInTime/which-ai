import Behavior from "./behavior";

export default function Page() {
  return (
    <>
      {/* Header */}
      <header className="site-header">
        <a href="#" className="brand" aria-label="RemNote home">
          <svg className="brand-mark" viewBox="0 0 28 28" aria-hidden="true">
            <rect x="0" y="0" width="28" height="28" rx="6" fill="#000000" />
            <path
              d="M9.5 20.5V8.5h5.2c2.5 0 4.1 1.4 4.1 3.6 0 2-1.4 3.4-3.6 3.6l4 4.8"
              fill="none"
              stroke="#ffffff"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          {" "}
          <span className="brand-wordmark">remnote</span>
        </a>
        {" "}
        <nav className="main-nav" aria-label="Primary">
          <a href="#features" className="nav-link">Features</a>
          {" "}
          <a href="#offline" className="nav-link">Pricing</a>
          {" "}
          <a href="#templates" className="nav-link">Templates</a>
          {" "}
          <a href="#footer" className="nav-link">About</a>
        </nav>
        <div className="header-actions">
          <a href="#download" className="pill-outline">Get started</a>
          {" "}
          <button
            type="button"
            className="menu-toggle"
            id="menuToggle"
            aria-expanded="false"
            aria-controls="mobileMenu"
          >
            Menu
          </button>
        </div>
        <div className="mobile-menu-panel" id="mobileMenu" role="navigation" aria-label="Mobile menu">
          <a href="#features" className="nav-link">Features</a>
          {" "}
          <a href="#offline" className="nav-link">Pricing</a>
          {" "}
          <a href="#templates" className="nav-link">Templates</a>
          {" "}
          <a href="#footer" className="nav-link">About</a>
        </div>
      </header>
      <main>
        {/* Hero */}
        <section className="hero">
          <div className="hero-inner">
            <div className="hero-copy">
              <h1 className="hero-headline">
                <span className="hero-line-mask">
                  <span className="hero-line hero-line-1">Notes that build</span>
                </span>
                {" "}
                <span className="hero-line-mask">
                  <span className="hero-line hero-line-2">your mind</span>
                </span>
              </h1>
              <p className="hero-lead">
                RemNote is a free, local-first note-taking app that helps you capture ideas, connect them visually, and turn them into lasting knowledge.
              </p>
              <div className="hero-cta">
                <a href="#download" className="pill-dark">Get started for free</a>
                {" "}
                <a href="#offline" className="pill-outline">Download for desktop</a>
              </div>
            </div>
            {/* Hero Editor Window */}
            <div className="editor-window hero-editor" role="region" aria-label="RemNote editor preview">
              <aside className="editor-sidebar" aria-label="Document sidebar">
                <div className="sb-row">
                  <svg
                    className="icon"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M4 6h16" />
                    <path d="M4 12h16" />
                    <path d="M4 18h10" />
                  </svg>
                  {" "}
                  <span>Notes</span>
                </div>
                <div className="sb-row">
                  <svg
                    className="icon"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="11" cy="11" r="7" />
                    <line x1="21" y1="21" x2="16.65" y2="16.65" />
                  </svg>
                  {" "}
                  <span>Search</span>
                </div>
                <div className="sb-row">
                  <svg
                    className="icon"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" />
                    <circle cx="7" cy="7" r="1" />
                  </svg>
                  {" "}
                  <span>Tags</span>
                </div>
                <div className="sb-row">
                  <svg
                    className="icon"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                  </svg>
                  {" "}
                  <span>Starred</span>
                </div>
                <div className="sb-row">
                  <svg
                    className="icon"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="3 6 5 6 21 6" />
                    <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                    <path d="M10 11v6" />
                    <path d="M14 11v6" />
                  </svg>
                  {" "}
                  <span>Trash</span>
                </div>
                <div className="sb-label">Today</div>
                <div className="sb-row is-active">Welcome to RemNote</div>
                <div className="sb-row">Product Hunt Launch</div>
                <div className="sb-row">Ultimate Guide to Note Taking</div>
                <div className="sb-row">Bible Study</div>
                <div className="sb-row">Meeting Notes</div>
                <div className="sb-row">Course Study Notes</div>
                <div className="sb-row">Daily Journal</div>
                <div className="sb-row">Product Spec</div>
                <div className="sb-label">Yesterday</div>
                <div className="sb-row">Product Hunt Launch</div>
                <div className="sb-row">Reviews and Roadmap</div>
              </aside>
              <div className="editor-main">
                <div className="editor-toolbar">
                  <span className="toolbar-left">
                    <span>Today</span>
                    {" "}
                    <svg
                      className="icon"
                      style={{ width: "12px", height: "12px" }}
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </span>
                  {" "}
                  <span className="toolbar-right" aria-hidden="true">
                    <span className="tb-b">B</span>
                    {" "}
                    <span className="tb-i">I</span>
                    {" "}
                    <span className="tb-s">S</span>
                    {" "}
                    <span className="tb-a">A</span>
                    {" "}
                    <svg
                      className="icon"
                      style={{ width: "14px", height: "14px" }}
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <line x1="8" y1="6" x2="21" y2="6" />
                      <line x1="8" y1="12" x2="21" y2="12" />
                      <line x1="8" y1="18" x2="21" y2="18" />
                      <line x1="3" y1="6" x2="3.01" y2="6" />
                      <line x1="3" y1="12" x2="3.01" y2="12" />
                      <line x1="3" y1="18" x2="3.01" y2="18" />
                    </svg>
                    {" "}
                    <svg
                      className="icon"
                      style={{ width: "14px", height: "14px" }}
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <rect x="3" y="3" width="18" height="18" rx="2" />
                      <line x1="3" y1="9" x2="21" y2="9" />
                      <line x1="9" y1="21" x2="9" y2="9" />
                    </svg>
                    {" "}
                    <svg
                      className="icon"
                      style={{ width: "14px", height: "14px" }}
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
                    {" "}
                    <svg
                      className="icon"
                      style={{ width: "14px", height: "14px" }}
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M18 3a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3H6a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3V6a3 3 0 0 0-3-3 3 3 0 0 0-3 3 3 3 0 0 0 3 3h12a3 3 0 0 0 3-3 3 3 0 0 0-3-3z" />
                    </svg>
                  </span>
                </div>
                <div className="editor-doc">
                  <div className="editor-h1">Welcome to RemNote</div>
                  <p className="editor-p">
                    RemNote is more than a note-taking app. It’s a tool to help you think, learn, and create.
                  </p>
                  <div className="slash-menu hero-slash">
                    <div className="slash-input">/to</div>
                    <div className="slash-item">
                      <div>
                        <div className="slash-name">To-do</div>
                        <div className="slash-desc">Turns text into a to-do</div>
                      </div>
                    </div>
                    <div className="slash-item">
                      <div>
                        <div className="slash-name">Task</div>
                        <div className="slash-desc">Turns text into a task</div>
                      </div>
                      {" "}
                      <svg
                        className="icon"
                        style={{ width: "14px", height: "14px", color: "#bbbbbb" }}
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.75"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <polyline points="9 18 15 12 9 6" />
                      </svg>
                    </div>
                    <div className="slash-item">
                      <div>
                        <div className="slash-name">Table</div>
                        <div className="slash-desc">Insert a table</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* Partner Strip */}
          <div className="partner-strip" aria-label="Trusted by teams at">
            <span className="partner-mark">Google</span>
            {" "}
            <span className="partner-mark">
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#555555"
                strokeWidth="1.8"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="3" y="3" width="18" height="18" rx="3" />
                <path d="M8.5 16.5v-9l7 9v-9" />
              </svg>
              {" "}
              <span>Notion</span>
            </span>
            {" "}
            <span className="partner-toast">TOAST</span>
            {" "}
            <span className="partner-mark partner-superhuman">
              <span>Superhuman</span>
              {" "}
              <svg
                width="11"
                height="11"
                viewBox="0 0 12 12"
                fill="none"
                stroke="#555555"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <line x1="2" y1="10" x2="10" y2="2" />
                <polyline points="4 2 10 2 10 8" />
              </svg>
            </span>
            {" "}
            <span className="partner-mark">
              <svg
                width="22"
                height="20"
                viewBox="0 0 24 22"
                fill="none"
                stroke="#555555"
                strokeWidth="1.6"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <polygon points="7 2 2 6 7 10 12 6" />
                <polygon points="17 2 12 6 17 10 22 6" />
                <polygon points="2 14 7 18 12 14 7 10" />
                <polygon points="12 14 17 18 22 14 17 10" />
              </svg>
              {" "}
              <span>Dropbox</span>
            </span>
          </div>
        </section>
        <div className="content-column">
          {/* Feature Grid */}
          <section className="feature-grid-section" id="features">
            <h2 className="section-heading">A new way to take notes</h2>
            <div className="feature-grid">
              {/* Card 1 */}
              <article className="feature-card">
                <h3 className="feature-title">A beautiful writing experience</h3>
                <p className="feature-desc">
                  A focused, distraction-free environment with smart formatting and instant capture.
                </p>
                <div className="feature-demo">
                  <div className="mini-writing-demo">
                    <h4>Welcome to RemNote</h4>
                    <p>Start by typing / to open the command menu and try slash commands like /h1, /todo, or /table.</p>
                    <hr />
                    <h4>Everything you need in one place</h4>
                    <p>
                      Create beautiful documents with headings, lists, tables, and more. All your notes live in one place, organized your way.
                    </p>
                    <div className="mini-slash-row">
                      <span style={{ color: "#999999" }}>/tab</span>
                      {" "}
                      <span className="save-chip">Save</span>
                    </div>
                  </div>
                </div>
              </article>
              {/* Card 2 */}
              <article className="feature-card" data-reveal="">
                <h3 className="feature-title">Instant flashcards</h3>
                <p className="feature-desc">
                  Turn any note into a flashcard. Study anywhere with instant, one-tap flashcards.
                </p>
                <div className="feature-demo">
                  <div className="flashcards-stage">
                    <div className="flashcard flashcard-back">
                      <div className="fc-q">Rich Extended Markdown</div>
                      {" "}
                      <span className="fc-tag">Definition</span>
                    </div>
                    <div className="flashcard flashcard-front">
                      <div className="fc-q">What does REM stand for in RemNote?</div>
                      {" "}
                      <span className="fc-tag">Technology</span>
                    </div>
                  </div>
                </div>
              </article>
              {/* Card 3 */}
              <article className="feature-card" data-reveal="">
                <h3 className="feature-title">Mind maps</h3>
                <p className="feature-desc">Visualize your ideas with interactive mind maps that connect your notes.</p>
                <div className="feature-demo">
                  <div
                    className="mindmap-stage"
                    role="img"
                    aria-label="Mind map branching from Project Ideas to Research, Brainstorm, Timeline, and Connections"
                  >
                    <svg
                      className="mindmap-svg"
                      viewBox="0 0 400 210"
                      preserveAspectRatio="none"
                      aria-hidden="true"
                    >
                      <line className="mm-line mm-line-1" x1="200" y1="105" x2="76" y2="46" />
                      <line className="mm-line mm-line-2" x1="200" y1="105" x2="324" y2="46" />
                      <line className="mm-line mm-line-3" x1="200" y1="105" x2="80" y2="166" />
                      <line className="mm-line mm-line-4" x1="200" y1="105" x2="320" y2="166" />
                    </svg>
                    {" "}
                    <span className="mm-node mm-center">Project Ideas</span>
                    {" "}
                    <span className="mm-node mm-mint mm-branch-node mm-node-1">Research</span>
                    {" "}
                    <span className="mm-node mm-yellow mm-branch-node mm-node-2">Brainstorm</span>
                    {" "}
                    <span className="mm-node mm-coral mm-branch-node mm-node-3">Timeline</span>
                    {" "}
                    <span className="mm-node mm-blue mm-branch-node mm-node-4">Connections</span>
                  </div>
                </div>
              </article>
              {/* Card 4 */}
              <article className="feature-card">
                <h3 className="feature-title">{"Markdown & WYSIWYG"}</h3>
                <p className="feature-desc">
                  Type in plain Markdown or use rich formatting. RemNote handles both seamlessly.
                </p>
                <div className="feature-demo">
                  <div className="code-tile">
                    <div># Project Ideas</div>
                    <div>- Research</div>
                    <div>- Brainstorm</div>
                    <div>- Timeline</div>
                    <div>- Connections</div>
                  </div>
                </div>
              </article>
            </div>
          </section>
          {/* Offline Section */}
          <section className="offline-section" id="offline">
            <div className="offline-copy">
              <h2 className="section-heading">Works offline. Always.</h2>
              <p className="offline-lead">
                RemNote works offline and doesn’t require sign up. Your notes are stored locally on your device, and encrypted end-to-end when syncing. No servers, no tracking, no compromising your privacy.
              </p>
              <div className="offline-cta">
                <a href="#download" className="pill-outline">Download for desktop</a>
              </div>
            </div>
            <div className="offline-editor" data-reveal="">
              <aside className="offline-sidebar">
                <div className="sb-row">Notes</div>
                <div className="sb-row">Search</div>
                <div className="sb-label" style={{ padding: "6px 6px 2px" }}>Today</div>
                <div className="sb-row is-active">Welcome to RemNote</div>
                <div className="sb-row">Product Hunt Launch</div>
              </aside>
              <div className="offline-doc">
                <span className="sync-badge">
                  <svg
                    className="icon"
                    style={{ width: "13px", height: "13px" }}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z" />
                  </svg>
                  {" Local sync "}
                </span>
                {" "}
                <div className="editor-h1" style={{ fontSize: "21px", lineHeight: "27px" }}>Welcome to RemNote</div>
                <p className="editor-p" style={{ marginTop: "12px", fontSize: "14px", lineHeight: "22px" }}>
                  RemNote is more than a note-taking app. It’s a tool to help you think, learn, and create.
                </p>
                <p
                  className="editor-p"
                  style={{ marginTop: "12px", fontSize: "13px", lineHeight: "20px", color: "#999999" }}
                >
                  Type /table to insert a table.
                </p>
              </div>
            </div>
          </section>
          {/* Feature List */}
          <section className="feature-list-section">
            <h2 className="section-heading">And lots more features</h2>
            <ul className="feature-list">
              <li>
                <svg
                  className="icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="16 18 22 12 16 6" />
                  <polyline points="8 6 2 12 8 18" />
                </svg>
                {" "}
                <span>{"Markdown, Wikilinks, & LaTeX"}</span>
              </li>
              <li>
                <svg
                  className="icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="18" cy="5" r="3" />
                  <circle cx="6" cy="12" r="3" />
                  <circle cx="18" cy="19" r="3" />
                  <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
                  <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
                </svg>
                {" "}
                <span>{"Backlinks, Hierarchical Outlines, & Dataview"}</span>
              </li>
              <li>
                <svg
                  className="icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 3v18" />
                  <path d="M12 8h6" />
                </svg>
                {" "}
                <span>{"Custom CSS Themes & Fonts"}</span>
              </li>
              <li>
                <svg
                  className="icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polygon points="12 2 14.5 9.5 22 12 14.5 14.5 12 22 9.5 14.5 2 12 9.5 9.5 12 2" />
                </svg>
                {" "}
                <span>{"AI Commands, AI Writing, & AI Flashcard Generation"}</span>
              </li>
              <li>
                <svg
                  className="icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                  <line x1="8" y1="13" x2="16" y2="13" />
                  <line x1="8" y1="17" x2="13" y2="17" />
                </svg>
                {" "}
                <span>{"PDF Annotation & Highlighting"}</span>
              </li>
            </ul>
          </section>
          {/* Knowledge Section */}
          <section className="knowledge-section">
            <h2 className="section-heading">Knowledge at your fingertips</h2>
            <p className="section-lead">
              RemNote keeps everything you learn in one place — organized, connected, and easy to find again.
            </p>
            <div className="knowledge-tabs" role="tablist" aria-label="Knowledge views">
              <button
                type="button"
                className="k-tab is-active"
                role="tab"
                aria-selected="true"
                data-ktab="organize"
              >
                Organize
              </button>
              {" "}
              <button type="button" className="k-tab" role="tab" aria-selected="false" data-ktab="find">Find</button>
              {" "}
              <button type="button" className="k-tab" role="tab" aria-selected="false" data-ktab="review">
                Review
              </button>
            </div>
            <div className="knowledge-preview" id="knowledgePreview">
              <div>
                <div className="kp-date" id="kpDate">Tuesday, July 22</div>
                <div className="kp-title" id="kpTitle">Weekly Review</div>
                <div className="kp-bullet" id="kpBullet">Review this week’s notes and flashcards</div>
                <div className="kp-calendar">
                  <div className="kp-cal-month">July 2026</div>
                  <div className="kp-cal-days">
                    <span className="kp-day">Mon 20</span>
                    {" "}
                    <span className="kp-day">Tue 21</span>
                    {" "}
                    <span className="kp-day is-selected">Wed 22</span>
                    {" "}
                    <span className="kp-day">Thu 23</span>
                  </div>
                </div>
              </div>
              <div className="kp-footer">
                <div className="kp-action-label">Action Items</div>
                {" "}
                <span className="connect-chip">＋ Connect to web</span>
              </div>
            </div>
          </section>
          {/* Workflow Section */}
          <section className="workflow-section">
            <h2 className="section-heading">Set up your workflow</h2>
            <p className="section-lead">
              Whether you’re a student, researcher, or writer, RemNote adapts to the way you think and work.
            </p>
            <div className="workflow-grid" data-reveal="">
              <article className="workflow-card wf-order-1">
                <div className="wf-preview">
                  <div className="wf-tabs">
                    <span className="wf-tab-active">Daily Journal</span>
                    {" "}
                    <span className="wf-tab-muted">Quick capture</span>
                  </div>
                  <div className="wf-body-title">Daily thought journaling prompt</div>
                  <div className="wf-dotted-line" />
                  <div className="wf-dotted-line" />
                  <div className="wf-dotted-line" />
                  <div className="wf-dotted-line" />
                  <div className="wf-dotted-line" />
                </div>
                <h3 className="workflow-title">Daily Journal</h3>
                <p className="workflow-desc">A quick place to capture thoughts, tasks, and reflections each day.</p>
              </article>
              <article className="workflow-card is-dropped wf-order-3">
                <div className="wf-preview">
                  <div className="wf-tabs">
                    <span className="wf-tab-active">Course Study Notes</span>
                    {" "}
                    <span className="wf-tab-muted">Deep learning</span>
                  </div>
                  <div className="wf-body-title">Learning Objectives</div>
                  <div className="wf-bullet">Understand core concepts and apply them to real-world examples.</div>
                  <div className="wf-bullet">Complete weekly problem sets and review key terminology.</div>
                </div>
                <h3 className="workflow-title">Course Study Notes</h3>
                <p className="workflow-desc">Organize lectures, readings, and flashcards for focused revision.</p>
              </article>
              <article className="workflow-card wf-order-2">
                <div className="wf-preview">
                  <div className="wf-tabs">
                    <span className="wf-tab-active">Meeting Notes</span>
                    {" "}
                    <span className="wf-tab-muted">Team collaboration</span>
                  </div>
                  <div className="wf-meeting-row">Attendees</div>
                  <div className="wf-meeting-row">Agenda</div>
                  <div className="wf-meeting-row">Action Items</div>
                </div>
                <h3 className="workflow-title">Meeting Notes</h3>
                <p className="workflow-desc">Keep structured notes with decisions, action items, and follow-ups.</p>
              </article>
            </div>
          </section>
          {/* Integrations Orbit */}
          <section className="integrations-section">
            <h2 className="section-heading">Connects with your favorite tools</h2>
            <p className="section-lead">
              RemNote integrates with the tools you already use — from cloud storage to AI assistants.
            </p>
            <div className="integrations-cta">
              <a href="#templates" className="pill-outline">Browse all integrations</a>
            </div>
            <div
              className="orbit-stage"
              data-reveal=""
              role="img"
              aria-label="RemNote connected to GitLab, Google Drive, Google Sheets, Notion, PDF, and Sync"
            >
              <svg className="orbit-svg" viewBox="0 0 350 350" aria-hidden="true">
                <circle className="orbit-ring orbit-ring-anim" cx="175" cy="175" r="145" />
              </svg>
              {" "}
              <div className="orbit-center">Rem</div>
              {/* Top: GitLab */}
              <div className="orbit-node orbit-pos-0" title="GitLab">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#2da44e"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M22 13L12 21 2 13l3-9 3 6h8l3-6 3 9z" />
                </svg>
              </div>
              {/* Upper right: Google Drive */}
              <div className="orbit-node orbit-pos-1" title="Google Drive">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#2da44e"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <polygon points="12 3 21 19 3 19" />
                  <line x1="7.5" y1="11" x2="16.5" y2="11" />
                </svg>
              </div>
              {/* Lower right: Google Sheets */}
              <div className="orbit-node orbit-pos-2" title="Google Sheets">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#2da44e"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="4" y="3" width="16" height="18" rx="2" />
                  <line x1="4" y1="9" x2="20" y2="9" />
                  <line x1="4" y1="15" x2="20" y2="15" />
                  <line x1="10" y1="9" x2="10" y2="21" />
                </svg>
              </div>
              {/* Bottom: Notion */}
              <div className="orbit-node orbit-pos-3" title="Notion">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#333333"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="3" y="3" width="18" height="18" rx="3" />
                  <path d="M8.5 16.5v-9l7 9v-9" />
                </svg>
              </div>
              {/* Lower left: PDF */}
              <div className="orbit-node orbit-pos-4" title="PDF">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#23476b"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                  <line x1="8" y1="14" x2="16" y2="14" />
                </svg>
              </div>
              {/* Upper left: Sync */}
              <div className="orbit-node orbit-pos-5" title="Sync">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#555555"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <polyline points="23 4 23 10 17 10" />
                  <polyline points="1 20 1 14 7 14" />
                  <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" />
                </svg>
              </div>
            </div>
          </section>
          {/* Template Gallery */}
          <section className="templates-section" id="templates">
            <h2 className="section-heading">Get started with a template</h2>
            <p className="section-lead">Start with a template built for studying, journaling, meetings, and more.</p>
            <div className="template-search-wrap">
              <label htmlFor="templateSearch" className="template-search-label">Search templates</label>
              {" "}
              <input
                type="search"
                id="templateSearch"
                className="template-search-input"
                placeholder="Try “Meeting”..."
              />
            </div>
            <div className="template-grid" id="templateGrid">
              {/* 1 */}
              <a
                href="#download"
                className="template-card"
                data-template="ultimate guide to note taking productivity writing"
              >
                <div className="template-preview">
                  <div className="tp-title tp-serif">Ultimate Guide to Note Taking</div>
                  <div className="tp-line" />
                  <div className="tp-line short" />
                  <div className="tp-table">
                    <div className="tp-table-row">
                      <strong>Benefits</strong>
                      <span>Impact</span>
                    </div>
                    <div className="tp-table-row">
                      <span>Active recall</span>
                      <span>High</span>
                    </div>
                    <div className="tp-table-row">
                      <span>Linked ideas</span>
                      <span>Lasting</span>
                    </div>
                  </div>
                </div>
                <h3 className="template-title">Ultimate Guide to Note Taking</h3>
                <div className="template-tags">Productivity · Writing</div>
              </a>
              {" "}
              {/* 2 */}
              {" "}
              <a href="#download" className="template-card" data-template="bible study reflection">
                <div className="template-preview">
                  <div className="tp-title tp-serif">Bible Study</div>
                  <div className="tp-verse">{"Passage & key verse notes"}</div>
                  <div className="tp-verse">{"Historical context & observations"}</div>
                  <div className="tp-verse">{"Personal reflection & prayer"}</div>
                  <div className="tp-line short" style={{ marginTop: "8px" }} />
                </div>
                <h3 className="template-title">Bible Study</h3>
                <div className="template-tags">Study · Reflection</div>
              </a>
              {" "}
              {/* 3 */}
              {" "}
              <a href="#download" className="template-card" data-template="meeting notes work collaboration">
                <div className="template-preview">
                  <div className="tp-title">Meeting Notes</div>
                  <div className="tp-sub">Attendees</div>
                  <div className="tp-line short" />
                  <div className="tp-sub">Agenda</div>
                  <div className="tp-line mid" />
                  <div className="tp-sub">Action Items</div>
                  <div className="tp-line" />
                </div>
                <h3 className="template-title">Meeting Notes</h3>
                <div className="template-tags">Work · Collaboration</div>
              </a>
              {" "}
              {/* 4 */}
              {" "}
              <a href="#download" className="template-card" data-template="course study notes study exam prep">
                <div className="template-preview">
                  <div className="tp-title">Course Study Notes</div>
                  <div className="tp-sub">Learning Objectives</div>
                  <div className="tp-line" />
                  <div className="tp-line mid" />
                  <div className="tp-line short" />
                  <div className="tp-line mid" style={{ marginTop: "10px" }} />
                </div>
                <h3 className="template-title">Course Study Notes</h3>
                <div className="template-tags">Study · Exam Prep</div>
              </a>
              {" "}
              {/* 5 */}
              {" "}
              <a href="#download" className="template-card" data-template="daily journal personal reflection">
                <div className="template-preview">
                  <div className="tp-title tp-serif">Daily Journal</div>
                  <div className="tp-ruled" />
                  <div className="tp-ruled" />
                  <div className="tp-ruled" />
                  <div className="tp-ruled" />
                  <div className="tp-ruled" />
                </div>
                <h3 className="template-title">Daily Journal</h3>
                <div className="template-tags">Personal · Reflection</div>
              </a>
              {" "}
              {/* 6 */}
              {" "}
              <a href="#download" className="template-card" data-template="product spec work planning">
                <div className="template-preview">
                  <div className="tp-title">Product Spec</div>
                  <div className="tp-meta-box">
                    <div>
                      <strong>Meta</strong>
                      {" · Status: Draft"}
                    </div>
                    <div>Owner · Target: Q3</div>
                  </div>
                  <div className="tp-line" style={{ marginTop: "10px" }} />
                  <div className="tp-line short" />
                </div>
                <h3 className="template-title">Product Spec</h3>
                <div className="template-tags">Work · Planning</div>
              </a>
              {" "}
              {/* 7 */}
              {" "}
              <a
                href="#download"
                className="template-card"
                data-template="habit tracker personal productivity"
              >
                <div className="template-preview">
                  <div className="tp-title">Habit Tracker</div>
                  <div className="tp-line short" />
                  <div className="tp-habit-grid">
                    <span className="tp-habit-cell is-done" />
                    {" "}
                    <span className="tp-habit-cell is-done" />
                    {" "}
                    <span className="tp-habit-cell is-done" />
                    {" "}
                    <span className="tp-habit-cell" />
                    {" "}
                    <span className="tp-habit-cell is-done" />
                    {" "}
                    <span className="tp-habit-cell" />
                    {" "}
                    <span className="tp-habit-cell" />
                  </div>
                  <div className="tp-habit-grid">
                    <span className="tp-habit-cell is-done" />
                    {" "}
                    <span className="tp-habit-cell" />
                    {" "}
                    <span className="tp-habit-cell is-done" />
                    {" "}
                    <span className="tp-habit-cell is-done" />
                    {" "}
                    <span className="tp-habit-cell is-done" />
                    {" "}
                    <span className="tp-habit-cell is-done" />
                    {" "}
                    <span className="tp-habit-cell" />
                  </div>
                </div>
                <h3 className="template-title">Habit Tracker</h3>
                <div className="template-tags">Personal · Productivity</div>
              </a>
              {" "}
              {/* 8 */}
              {" "}
              <a href="#download" className="template-card" data-template="recipe book personal collection">
                <div className="template-preview">
                  <div className="tp-title tp-serif">Recipe Book</div>
                  <div className="tp-sub">Servings</div>
                  <div className="tp-line short" />
                  <div className="tp-sub">Ingredients</div>
                  <div className="tp-line mid" />
                  <div className="tp-line" />
                  <div className="tp-line short" />
                </div>
                <h3 className="template-title">Recipe Book</h3>
                <div className="template-tags">Personal · Collection</div>
              </a>
            </div>
            <div className="templates-more">
              <span className="templates-or">or</span>
              {" "}
              <a href="#download" className="templates-browse">Browse all templates</a>
            </div>
          </section>
          {/* Closing Call to Action */}
          <section className="closing-cta" id="download">
            <h2 className="closing-heading">Download the app.</h2>
            <p className="closing-sub">Try RemNote for free. No credit card required.</p>
            {" "}
            <a href="#" className="closing-pill">Get started for free</a>
          </section>
        </div>
      </main>
      {/* Footer */}
      <footer className="site-footer" id="footer">
        <div className="footer-top">
          <div className="footer-brand-col">
            <a href="#" className="brand" aria-label="RemNote home">
              <svg className="brand-mark" viewBox="0 0 28 28" aria-hidden="true">
                <rect x="0" y="0" width="28" height="28" rx="6" fill="#000000" />
                <path
                  d="M9.5 20.5V8.5h5.2c2.5 0 4.1 1.4 4.1 3.6 0 2-1.4 3.4-3.6 3.6l4 4.8"
                  fill="none"
                  stroke="#ffffff"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              {" "}
              <span className="brand-wordmark">remnote</span>
            </a>
            {" "}
            <div className="social-row" aria-label="Social links">
              <a href="#" className="social-link" aria-label="YouTube">
                <svg width="18" height="14" viewBox="0 0 24 18" aria-hidden="true">
                  <rect width="24" height="18" rx="4" fill="#e62117" />
                  <polygon points="10 5 16 9 10 13" fill="#ffffff" />
                </svg>
              </a>
              {" "}
              <a href="#" className="social-link" aria-label="X">
                <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M4 4l16 16M20 4L4 20" stroke="#000000" strokeWidth="2.5" strokeLinecap="round" />
                </svg>
              </a>
              {" "}
              <a href="#" className="social-link" aria-label="Facebook">
                <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
                  <circle cx="12" cy="12" r="11" fill="#1877f2" />
                  <path
                    d="M13.5 19v-6.5h2.2l.3-2.5h-2.5V8.5c0-.7.2-1.2 1.2-1.2h1.3V5h-2.1c-2.2 0-3.4 1.3-3.4 3.4V10H8.5v2.5h2V19h3z"
                    fill="#ffffff"
                  />
                </svg>
              </a>
              {" "}
              <a href="#" className="social-link" aria-label="Instagram">
                <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
                  <rect x="2" y="2" width="20" height="20" rx="5" fill="#e1306c" />
                  <circle cx="12" cy="12" r="4.5" fill="none" stroke="#ffffff" strokeWidth="2" />
                  <circle cx="17.5" cy="6.5" r="1.2" fill="#ffffff" />
                </svg>
              </a>
              {" "}
              <a href="#" className="social-link" aria-label="LinkedIn">
                <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
                  <rect x="2" y="2" width="20" height="20" rx="3" fill="#0a66c2" />
                  <rect x="6" y="10" width="2.5" height="8" fill="#ffffff" />
                  <circle cx="7.25" cy="7.25" r="1.4" fill="#ffffff" />
                  <path
                    d="M11 10h2.3v1.2c.5-.8 1.4-1.4 2.6-1.4 2 0 3.1 1.3 3.1 3.6V18h-2.5v-4.1c0-1.1-.5-1.8-1.5-1.8s-1.5.7-1.5 1.8V18H11v-8z"
                    fill="#ffffff"
                  />
                </svg>
              </a>
            </div>
            <p className="footer-copy">© 2026 RemNote, Inc.</p>
          </div>
          <div className="footer-right">
            <div className="footer-columns">
              <div className="footer-col">
                <h3>Features</h3>
                <ul>
                  <li>
                    <a href="#features">Features</a>
                  </li>
                  <li>
                    <a href="#download">Download</a>
                  </li>
                  <li>
                    <a href="#offline">Pricing</a>
                  </li>
                </ul>
              </div>
              <div className="footer-col">
                <h3>Resources</h3>
                <ul>
                  <li>
                    <a href="#">Support</a>
                  </li>
                  <li>
                    <a href="#">Blog</a>
                  </li>
                  <li>
                    <a href="#">FAQ</a>
                  </li>
                  <li>
                    <a href="#">Careers</a>
                  </li>
                  <li>
                    <a href="#">Roadmap</a>
                  </li>
                </ul>
              </div>
              <div className="footer-col">
                <h3>Tools</h3>
                <ul>
                  <li>
                    <a href="#">Integrations</a>
                  </li>
                  <li>
                    <a href="#">Themes</a>
                  </li>
                  <li>
                    <a href="#templates">Templates</a>
                  </li>
                  <li>
                    <a href="#">Backup</a>
                  </li>
                  <li>
                    <a href="#">Status</a>
                  </li>
                </ul>
              </div>
              <div className="footer-col">
                <h3>Compare</h3>
                <ul>
                  <li>
                    <a href="#">Notion</a>
                  </li>
                  <li>
                    <a href="#">Obsidian</a>
                  </li>
                  <li>
                    <a href="#">OneNote</a>
                  </li>
                  <li>
                    <a href="#">Apple Notes</a>
                  </li>
                  <li>
                    <a href="#">Google Keep</a>
                  </li>
                  <li>
                    <a href="#">Logseq</a>
                  </li>
                  <li>
                    <a href="#">Evernote</a>
                  </li>
                  <li>
                    <a href="#">Bear</a>
                  </li>
                  <li>
                    <a href="#">Microsoft Excel</a>
                  </li>
                  <li>
                    <a href="#">Microsoft Word</a>
                  </li>
                </ul>
              </div>
            </div>
            <div className="newsletter-box">
              <div className="newsletter-label">Subscribe to our newsletter</div>
              <form className="newsletter-form" id="newsletterForm">
                <input
                  type="email"
                  className="newsletter-input"
                  placeholder="Enter your email"
                  aria-label="Email address"
                  required
                />
                {" "}
                <button type="submit" className="newsletter-btn">Subscribe</button>
              </form>
            </div>
          </div>
        </div>
        <div className="legal-bar">
          <div className="legal-links">
            <a href="#">Terms</a>
            {" "}
            <a href="#">Privacy</a>
            {" "}
            <a href="#">Security</a>
            {" "}
            <a href="#">Trust</a>
            {" "}
            <a href="#">Legal</a>
          </div>
          <div className="lang-badge">
            <svg width="16" height="12" viewBox="0 0 16 12" aria-hidden="true">
              <rect width="16" height="12" rx="2" fill="#23476b" />
              <rect y="5" width="16" height="2" fill="#ffffff" />
              <rect x="7" width="2" height="12" fill="#ffffff" />
              <rect y="5.5" width="16" height="1" fill="#d94f4f" />
              <rect x="7.5" width="1" height="12" fill="#d94f4f" />
            </svg>
            {" "}
            <span>English</span>
          </div>
        </div>
      </footer>
      <Behavior />
    </>
  );
}
