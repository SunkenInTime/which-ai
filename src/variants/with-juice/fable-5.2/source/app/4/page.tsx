import Behavior from "./behavior";

export default function Page() {
  return (
    <>
      <div className="column">
        {/* Header */}
        <header className="site-header">
          <a href="#" className="brand" aria-label="Logseq home">
            <svg width="24" height="22" viewBox="0 0 24 22" fill="none" aria-hidden="true">
              <rect x="1" y="2" width="16" height="4" rx="2" fill="#111111" />
              <rect x="7" y="9" width="11" height="4" rx="2" fill="#111111" />
              <rect x="2" y="16" width="18" height="4" rx="2" fill="#111111" />
            </svg>
            {" "}
            <span className="brand-wordmark">logseq</span>
          </a>
          {" "}
          <nav className="main-nav" aria-label="Primary">
            <a href="#what-is-logseq" className="nav-link">
              {" Overview "}
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </a>
            {" "}
            <a href="#download" className="nav-link">
              {" Download "}
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </a>
            {" "}
            <a href="#made-for-you" className="nav-link">
              {" Community "}
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </a>
            {" "}
            <a href="#why-use-logseq" className="nav-link">
              {" Blog "}
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </a>
          </nav>
          <div className="header-right">
            <span className="open-source-label">Open Source</span>
            {" "}
            <a href="#download" className="pill-btn pill-header">Get the app</a>
          </div>
        </header>
        <main>
          {/* Hero */}
          <section className="hero">
            <div className="hero-title-wrap">
              <h1 className="hero-title">The ultimate second brain</h1>
            </div>
            <p className="hero-subline">
              A local-first, open-source, outliner-based note-taking app, built for effortless organization.
            </p>
            <div className="hero-cta-wrap">
              <a href="#download" className="pill-btn pill-hero">Get the app</a>
            </div>
            {/* Workspace Montage */}
            <div className="montage-outer" aria-label="Logseq workspace montage">
              <div className="montage-stage">
                {/* Soft charcoal pencil-and-grain wave illustration */}
                <div
                  className="pencil-wave"
                  role="img"
                  aria-label="Soft charcoal pencil-and-grain wave texture on cream paper"
                >
                  <svg viewBox="0 0 960 620" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                      <filter id="pencil-grain" x="-10%" y="-10%" width="120%" height="120%">
                        <feTurbulence
                          type="fractalNoise"
                          baseFrequency="0.65"
                          numOctaves="4"
                          seed="7"
                          result="noise"
                        />
                        <feDisplacementMap
                          in="SourceGraphic"
                          in2="noise"
                          scale="18"
                          xChannelSelector="R"
                          yChannelSelector="G"
                          result="displaced"
                        />
                        <feGaussianBlur in="displaced" stdDeviation="10" result="blurred" />
                        <feComposite
                          in="blurred"
                          in2="noise"
                          operator="arithmetic"
                          k1="0.35"
                          k2="0.85"
                          k3="0"
                          k4="0"
                        />
                      </filter>
                      <linearGradient id="wave-fade-x" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#fffcf5" stopOpacity="0" />
                        <stop offset="18%" stopColor="#8d8d8a" stopOpacity="0.34" />
                        <stop offset="50%" stopColor="#8d8d8a" stopOpacity="0.22" />
                        <stop offset="82%" stopColor="#8d8d8a" stopOpacity="0.36" />
                        <stop offset="100%" stopColor="#fffcf5" stopOpacity="0" />
                      </linearGradient>
                      <radialGradient id="wave-soft-mask" cx="50%" cy="50%" r="52%">
                        <stop offset="0%" stopColor="white" stopOpacity="1" />
                        <stop offset="72%" stopColor="white" stopOpacity="0.7" />
                        <stop offset="100%" stopColor="white" stopOpacity="0" />
                      </radialGradient>
                      <mask id="wave-edge-mask">
                        <rect width="960" height="620" fill="url(#wave-soft-mask)" />
                      </mask>
                    </defs>
                    <g mask="url(#wave-edge-mask)" filter="url(#pencil-grain)">
                      <path
                        d="M-20,380 C80,180 210,160 360,290 C500,410 660,120 980,210 L980,470 C740,380 560,540 360,440 C190,355 90,480 -20,460 Z"
                        fill="url(#wave-fade-x)"
                      />
                      <path
                        d="M10,320 C120,210 260,240 410,330 C560,420 710,190 950,270"
                        fill="none"
                        stroke="#8d8d8a"
                        strokeOpacity="0.28"
                        strokeWidth="58"
                        strokeLinecap="round"
                      />
                    </g>
                  </svg>
                </div>
                {/* Editor */}
                <div className="m-editor" data-speed="0">
                  <div className="editor-toolbar">
                    <div className="editor-toolbar-left">
                      <span className="avatar-16">JD</span>
                      {" "}
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#777774"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <circle cx="12" cy="12" r="10" />
                        <circle cx="12" cy="9" r="3" />
                        <path d="M7 18.5c1.2-2 3-3 5-3s3.8 1 5 3" />
                      </svg>
                    </div>
                    {" "}
                    <span className="editor-dots" aria-hidden="true">···</span>
                  </div>
                  <div className="editor-content">
                    <h4>The best ideas come from connecting the dots between existing knowledge.</h4>
                    <p>This is possible when information is atomic, linked and connected.</p>
                    <h4>What does this mean in practice?</h4>
                    <ul className="editor-bullets">
                      <li>
                        <span className="open-bullet" />
                        <span>Take notes on a freeform canvas</span>
                      </li>
                      <li>
                        <span className="open-bullet" />
                        <span>Connect ideas via bidirectional links</span>
                      </li>
                      <li>
                        <span className="open-bullet" />
                        <span>Build a knowledge graph over time</span>
                      </li>
                    </ul>
                    <h4>Search for Meaning with AI</h4>
                    <p>
                      The future of search is AI-powered. Logseq leverages OpenAI’s GPT-3 to help you find what you’re looking for by the meaning of what you search for.
                    </p>
                    <p>
                      The more you use Logseq, the more Logseq learns about your data and the better it gets at helping you find what you need.
                    </p>
                    <h4>Only in Logseq</h4>
                    <ol className="editor-numbered">
                      <li>1. Notes go where you want them to</li>
                      <li>2. Find what you’ve written by meaning, not keyword</li>
                    </ol>
                  </div>
                </div>
                {/* Meeting Chip */}
                <div className="m-meeting m-card" data-speed="-16">
                  <div className="meeting-top">
                    <svg
                      width="13"
                      height="13"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#30302e"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <rect x="9" y="2" width="6" height="11" rx="3" />
                      <path d="M5 10v2a7 7 0 0 0 14 0v-2" />
                      <line x1="12" y1="19" x2="12" y2="22" />
                    </svg>
                    {" "}
                    <span className="screen-tile" aria-hidden="true" />
                    {" "}
                    <div className="meeting-text">
                      <span>Share screen</span>
                      {" "}
                      <span className="meeting-stop">Stop</span>
                    </div>
                  </div>
                  <div className="record-pill">
                    <span className="record-dot" aria-hidden="true" />
                    {" "}
                    <span>Record</span>
                    {" "}
                    <span>1:24</span>
                  </div>
                </div>
                {/* File Tree */}
                <div className="m-tree m-card" data-speed="-10">
                  <div className="tree-row">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                      <polyline points="14 2 14 8 20 8" />
                    </svg>
                    {" "}
                    <span>Untitled</span>
                  </div>
                  <div className="tree-row">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
                    </svg>
                    {" "}
                    <span>Projects</span>
                  </div>
                  <div className="tree-row">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
                    </svg>
                    {" "}
                    <span>Ideas</span>
                  </div>
                  <div className="tree-row">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <line x1="4" y1="9" x2="20" y2="9" />
                      <line x1="4" y1="15" x2="20" y2="15" />
                      <line x1="10" y1="3" x2="8" y2="21" />
                      <line x1="16" y1="3" x2="14" y2="21" />
                    </svg>
                    {" "}
                    <span># roadmap</span>
                  </div>
                </div>
                {/* Tags Cluster */}
                <div className="m-tags m-card" data-speed="-20">
                  <span className="tag-pill tag-designer"># designer</span>
                  {" "}
                  <span className="tag-pill tag-productivity"># productivity</span>
                  {" "}
                  <span className="tag-pill tag-thinking"># thinking</span>
                  {" "}
                  <span className="tag-pill tag-personal"># personal</span>
                </div>
                {/* Concept Graph */}
                <div className="m-graph m-card" data-speed="-14">
                  <svg
                    viewBox="0 0 375 405"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-label="Concept graph"
                  >
                    <g stroke="#c6c3bb" strokeWidth="1">
                      <line x1="78" y1="74" x2="168" y2="108" />
                      <line x1="168" y1="108" x2="275" y2="82" />
                      <line x1="168" y1="108" x2="124" y2="188" />
                      <line x1="168" y1="108" x2="248" y2="178" />
                      <line x1="275" y1="82" x2="318" y2="152" />
                      <line x1="248" y1="178" x2="318" y2="152" />
                      <line x1="124" y1="188" x2="72" y2="262" />
                      <line x1="124" y1="188" x2="204" y2="256" />
                      <line x1="248" y1="178" x2="204" y2="256" />
                      <line x1="248" y1="178" x2="310" y2="268" />
                      <line x1="204" y1="256" x2="152" y2="334" />
                      <line x1="204" y1="256" x2="274" y2="342" />
                    </g>
                    <g fill="#b5b2aa">
                      <circle cx="78" cy="74" r="3" />
                      <circle cx="168" cy="108" r="3.5" />
                      <circle cx="275" cy="82" r="3" />
                      <circle cx="124" cy="188" r="3" />
                      <circle cx="248" cy="178" r="3.5" />
                      <circle cx="318" cy="152" r="3" />
                      <circle cx="72" cy="262" r="3" />
                      <circle cx="204" cy="256" r="3.5" />
                      <circle cx="310" cy="268" r="3" />
                      <circle cx="152" cy="334" r="3" />
                      <circle cx="274" cy="342" r="3" />
                    </g>
                    <g fill="#aaaaaa" fontFamily="'Fable Juice 4 Roboto', sans-serif" fontSize="8">
                      <text x="64" y="64">Insight</text>
                      <text x="160" y="98">Idea</text>
                      <text x="260" y="72">Concept</text>
                      <text x="98" y="178">Opportunity</text>
                      <text x="228" y="168">Hypothesis</text>
                      <text x="294" y="142">Assumption</text>
                      <text x="58" y="252">Insight</text>
                      <text x="188" y="246">Solution</text>
                      <text x="292" y="258">Prototype</text>
                      <text x="132" y="324">Experiment</text>
                      <text x="256" y="332">Feedback</text>
                    </g>
                  </svg>
                  {" "}
                  <div className="graph-plus" aria-hidden="true">
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#ffffff"
                      strokeWidth="2"
                      strokeLinecap="round"
                    >
                      <line x1="12" y1="5" x2="12" y2="19" />
                      <line x1="5" y1="12" x2="19" y2="12" />
                    </svg>
                  </div>
                </div>
                {/* Property Card */}
                <div className="m-property m-card" data-speed="-18">
                  <div className="prop-group">
                    <div className="prop-label">Name</div>
                    <div className="prop-val">Last Name</div>
                  </div>
                  <div className="prop-group">
                    <div className="prop-label">Properties</div>
                    <div className="prop-val">Relation</div>
                    <div className="prop-val">Trait</div>
                    <div className="prop-val">Type</div>
                  </div>
                </div>
                {/* Search Bar */}
                <div className="m-search m-card" data-speed="-12">
                  <div className="search-left">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <circle cx="11" cy="11" r="7" />
                      <line x1="20" y1="20" x2="16.65" y2="16.65" />
                    </svg>
                    {" "}
                    <div>
                      <div className="search-label-text">Search</div>
                      <div className="search-placeholder">Filter by…</div>
                    </div>
                  </div>
                  {" "}
                  <span className="avatar-30">AL</span>
                </div>
                {/* AI Chip */}
                <div className="m-ai m-card" data-speed="-22">
                  <div className="ai-left">
                    <span className="ai-badge">AI</span>
                    {" "}
                    <div>
                      <div className="ai-name">Jane Doe</div>
                      <div className="ai-email">jane@acme.co</div>
                    </div>
                  </div>
                  <div className="ai-avatars">
                    <span className="avatar-28">JD</span>
                    {" "}
                    <span className="avatar-28">MK</span>
                  </div>
                </div>
                {/* Skeleton Card */}
                <div className="m-skeleton m-card" data-speed="-24">
                  <div className="skel-block" />
                  <div className="skel-bar skel-bar-1" />
                  <div className="skel-bar skel-bar-2" />
                  <div className="skel-bar skel-bar-3" />
                  <div className="skel-bar skel-bar-4" />
                </div>
              </div>
              <div className="montage-fade" aria-hidden="true" />
            </div>
          </section>
          {/* What is Logseq? */}
          <section id="what-is-logseq" className="chapter what-section">
            <div className="hairline" />
            <div className="chapter-head">
              <h2 className="section-heading">What is Logseq?</h2>
              <p className="section-subline">
                Logseq is a powerful tool for capturing and connecting knowledge. It is built on three core principles: (1) a non-linear, freeform canvas; (2) an outliner-based workflow; (3) a database underneath to power queries.
              </p>
            </div>
          </section>
          {/* Why use Logseq? */}
          <section id="why-use-logseq" className="chapter why-section">
            <div className="hairline" />
            <div className="chapter-head">
              <h2 className="section-heading">Why use Logseq?</h2>
              <p className="section-subline">
                Here are a few of the many benefits of using Logseq as your second brain.
              </p>
            </div>
            <div className="benefit-list">
              <article className="benefit-row">
                <div className="benefit-row-rule" />
                <h3 className="benefit-title">Local-first and private</h3>
                <p className="benefit-copy">
                  Logseq stores your data locally on your device and gives you full ownership and control. Your thoughts are your own.
                </p>
              </article>
              <article className="benefit-row">
                <div className="benefit-row-rule" />
                <h3 className="benefit-title">Effortless organization</h3>
                <p className="benefit-copy">
                  Logseq makes it easy to organize your thoughts and ideas, without the need for folders or tags. Just start typing, and Logseq will do the rest.
                </p>
              </article>
              <article className="benefit-row">
                <div className="benefit-row-rule" />
                <h3 className="benefit-title">Build a knowledge graph</h3>
                <p className="benefit-copy">
                  Logseq’s graph view lets you see how your notes are connected, and discover new insights and connections you may not have seen before.
                </p>
              </article>
              <article className="benefit-row">
                <div className="benefit-row-rule" />
                <h3 className="benefit-title">Search for meaning with AI</h3>
                <p className="benefit-copy">
                  Logseq uses AI to help you find what you’re looking for, even if you don’t know the exact keywords. Just describe what you’re looking for, and Logseq will do the rest.
                </p>
              </article>
              <article className="benefit-row">
                <div className="benefit-row-rule" />
                <h3 className="benefit-title">Your data, your way</h3>
                <p className="benefit-copy">
                  Logseq is open source, and your data is stored in plain text files. You can use any editor to access your data, and you can export it to any format.
                </p>
              </article>
              <article className="benefit-row">
                <div className="benefit-row-rule" />
                <h3 className="benefit-title">Works on all platforms</h3>
                <p className="benefit-copy">
                  Logseq is available on Windows, macOS, and Linux. You can also use it on your phone, tablet, or any other device with a web browser.
                </p>
              </article>
            </div>
          </section>
          {/* Made for you */}
          <section id="made-for-you" className="chapter made-section">
            <div className="hairline" />
            <div className="chapter-head">
              <h2 className="section-heading">Made for you</h2>
              <p className="section-subline">Logseq can be used for a variety of purposes.</p>
            </div>
            <div className="audience-list">
              {/* For researchers */}
              <div className="audience-row">
                <div className="audience-copy">
                  <h3 className="audience-title">For researchers</h3>
                  <p className="audience-text">Organize your research, take notes, and collaborate with others.</p>
                </div>
                <div className="sketch-panel" aria-label="Research workspace sketch">
                  <div className="res-top-card">
                    <div className="res-card-title">Research paper</div>
                    <div className="res-card-body">
                      The best ideas come from connecting the dots between existing knowledge.
                    </div>
                  </div>
                  <div className="res-middle">
                    <div className="doc-sheet doc-sheet-1" aria-hidden="true">
                      <div className="sheet-line" />
                      <div className="sheet-line short" />
                      <div className="sheet-line" />
                    </div>
                    <div className="doc-sheet doc-sheet-2" aria-hidden="true">
                      <div className="sheet-line" />
                      <div className="sheet-line" />
                      <div className="sheet-line short" />
                    </div>
                    <div className="doc-sheet doc-sheet-3" aria-hidden="true">
                      <div className="sheet-line short" />
                      <div className="sheet-line" />
                      <div className="sheet-line" />
                    </div>
                    <div className="res-mini-card">
                      <div className="mini-title">Property</div>
                      <div className="mini-row">
                        <strong>Name</strong>
                      </div>
                      <div className="mini-row">Last Name</div>
                    </div>
                  </div>
                  <div className="res-foot">
                    <div className="share-pill">
                      <span>Share link</span>
                      {" "}
                      <span className="share-pill-sep" />
                      {" "}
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
                        <circle cx="12" cy="12" r="10" />
                        <polyline points="16 12 12 8 8 12" />
                        <line x1="12" y1="16" x2="12" y2="8" />
                      </svg>
                      {" "}
                      <span>Publish</span>
                    </div>
                  </div>
                </div>
              </div>
              {/* For writers */}
              <div className="audience-row">
                <div className="audience-copy">
                  <h3 className="audience-title">For writers</h3>
                  <p className="audience-text">
                    Capture your ideas, outline your stories, and write your next big thing.
                  </p>
                </div>
                <div className="sketch-panel" aria-label="Writers workspace sketch">
                  <div className="wri-top-card">
                    <div className="wri-card-title">Book idea</div>
                    <div className="wri-card-body">Brainstorming a list of ideas for my next book.</div>
                  </div>
                  <div className="wri-tasks">
                    <div className="task-card">
                      <div>
                        <div className="today-pill">
                          <span className="today-dot" />
                          <span>Today</span>
                        </div>
                        <div className="task-item">Write the first draft of the introduction</div>
                        <div className="task-item">Research the topic of the book</div>
                      </div>
                    </div>
                    <div className="task-card">
                      <div>
                        <div className="task-item">Review feedback from beta readers</div>
                        <div className="task-item">Revise the manuscript</div>
                        <div className="task-item">Proofread the final draft</div>
                      </div>
                      {" "}
                      <span className="date-chip">Jul 20</span>
                    </div>
                  </div>
                </div>
              </div>
              {/* For teams */}
              <div className="audience-row">
                <div className="audience-copy">
                  <h3 className="audience-title">For teams</h3>
                  <p className="audience-text">
                    Brainstorm together, assign tasks, and keep everyone on the same page.
                  </p>
                </div>
                <div className="sketch-panel" aria-label="Teams workspace sketch">
                  <div className="team-top-card">
                    <span className="avatar-38">SR</span>
                    {" "}
                    <div>
                      <div className="wri-card-title">Feedback</div>
                      <div className="wri-card-body">
                        What did you like about the new feature? How can we improve it?
                      </div>
                    </div>
                  </div>
                  <div className="team-bottom">
                    <div className="team-avatars">
                      <span className="avatar-38">AK</span>
                      {" "}
                      <span className="avatar-38">JL</span>
                    </div>
                    <div className="team-meeting-pill">
                      <span className="camera-dot" aria-hidden="true">
                        <svg
                          width="13"
                          height="13"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <polygon points="23 7 16 12 23 17 23 7" />
                          <rect x="1" y="5" width="15" height="14" rx="2" />
                        </svg>
                      </span>
                      {" "}
                      <div>
                        <div className="meeting-pill-title">Team meeting</div>
                        <div className="meeting-pill-time">10:00 AM</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
          {/* Download */}
          <section id="download" className="chapter download-section">
            <div className="hairline" />
            <div className="chapter-head download-head">
              <h2 className="section-heading">Download</h2>
              <p className="section-subline">Available on Windows, macOS, and Linux.</p>
            </div>
            <div className="platform-row">
              {/* Windows */}
              <a href="#download" className="platform-icon" aria-label="Download for Windows">
                <svg viewBox="0 0 48 48" fill="currentColor" aria-hidden="true">
                  <path d="M6 10.5L22.5 8.2V23H6V10.5ZM24.8 7.9L42 5.5V23H24.8V7.9ZM6 25.2H22.5V39.8L6 37.5V25.2ZM24.8 25.2H42V42.5L24.8 40.1V25.2Z" />
                </svg>
              </a>
              {" "}
              {/* macOS */}
              {" "}
              <a href="#download" className="platform-icon" aria-label="Download for macOS">
                <svg viewBox="0 0 48 48" fill="currentColor" aria-hidden="true">
                  <path d="M35.5 25.4c0-5 4.1-7.4 4.3-7.5-2.3-3.4-6-3.9-7.3-4-3.1-.3-6.1 1.8-7.7 1.8-1.6 0-4.1-1.8-6.7-1.7-3.4.1-6.6 2-8.4 5.1-3.6 6.2-.9 15.4 2.5 20.4 1.7 2.5 3.7 5.2 6.4 5.1 2.5-.1 3.5-1.6 6.6-1.6 3.1 0 3.9 1.6 6.6 1.6 2.8-.1 4.5-2.5 6.2-5 2-2.9 2.8-5.7 2.8-5.8-.1 0-5.3-2-5.3-8.4zM30.4 10.6c1.4-1.7 2.4-4.1 2.1-6.5-2 .1-4.5 1.3-5.9 3-1.3 1.5-2.4 3.9-2.1 6.2 2.3.2 4.5-1.1 5.9-2.7z" />
                </svg>
              </a>
              {" "}
              {/* Linux */}
              {" "}
              <a href="#download" className="platform-icon" aria-label="Download for Linux">
                <svg viewBox="0 0 48 48" fill="currentColor" aria-hidden="true">
                  <path d="M24 6c-4.5 0-7.5 3.4-7.5 8.5 0 2.5.4 4.5-.8 6.8-1.5 2.8-4.7 6.8-4.7 12.2 0 4.2 2.4 7.5 6.5 8.2 1.2.2 2.5-.6 3.5-1.2 1 .6 2 1 3 1s2-.4 3-1c1 .6 2.3 1.4 3.5 1.2 4.1-.7 6.5-4 6.5-8.2 0-5.4-3.2-9.4-4.7-12.2-1.2-2.3-.8-4.3-.8-6.8C31.5 9.4 28.5 6 24 6zm-3 9.5a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm6 0a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm-3 21.5c-4.4 0-7.2-3.1-7.2-7.8 0-4.2 2.8-8.2 7.2-8.2s7.2 4 7.2 8.2c0 4.7-2.8 7.8-7.2 7.8z" />
                </svg>
              </a>
              {" "}
              {/* Debian */}
              {" "}
              <a href="#download" className="platform-icon" aria-label="Download for Debian">
                <svg
                  viewBox="0 0 48 48"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <path d="M25 22c-2.5 0-4 1.8-4 4 0 3.2 2.8 5.2 6 5.2 4.8 0 8-4 8-8.8 0-6.8-5.4-11.8-12.2-11.8-8.8 0-15.2 7-15.2 15.8 0 9.8 6.8 16.8 15.8 17.6" />
                </svg>
              </a>
              {" "}
              {/* Fedora */}
              {" "}
              <a href="#download" className="platform-icon" aria-label="Download for Fedora">
                <svg
                  viewBox="0 0 48 48"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="24" cy="24" r="18" />
                  <path d="M29 14a4.5 4.5 0 0 0-4.5 4.5V29a4.5 4.5 0 0 1-4.5 4.5" />
                  <line x1="18" y1="24" x2="29" y2="24" />
                </svg>
              </a>
              {" "}
              {/* Arch Linux */}
              {" "}
              <a href="#download" className="platform-icon" aria-label="Download for Arch Linux">
                <svg viewBox="0 0 48 48" fill="currentColor" aria-hidden="true">
                  <path d="M24 6C21.8 11.4 20.5 14.9 18 19.8c1.5 1.6 3.3 3.4 6.2 5.4-3.1-1.3-5.2-2.6-6.8-3.9C14.4 27.6 10.6 34.1 6 42c6.1-3.5 10.8-5.7 15.2-6.5-.2-.9-.3-1.8-.3-2.8 0-3.8 1.6-6.8 3.6-6.8 2 0 3.5 3 3.5 6.8 0 1-.1 1.9-.3 2.8 4.4.8 9.1 3 15.3 6.5-1.1-2-2.1-3.8-3.1-5.6-1.5-1.2-3.1-2.7-6.3-4.3 2.2.6 3.8 1.3 5 2C32.2 22.8 30.8 19.6 24 6z" />
                </svg>
              </a>
              {" "}
              {/* Gentoo */}
              {" "}
              <a href="#download" className="platform-icon" aria-label="Download for Gentoo">
                <svg viewBox="0 0 48 48" fill="currentColor" aria-hidden="true">
                  <path d="M10 35.5c0-3.2 4.2-7.8 9.5-11.2-4.8-3.2-7.5-6.8-7.5-10.2C12 8.8 18.2 6 24.8 6c8.6 0 15.2 5.4 15.2 12.2 0 8.2-10.2 18.6-20.4 22.8-5.4 2.2-9.6-.8-9.6-5.5zm14.8-20.5c-2.6 0-4.8 1.4-4.8 3.2 0 1.8 2.2 3.2 4.8 3.2s4.8-1.4 4.8-3.2c0-1.8-2.2-3.2-4.8-3.2z" />
                </svg>
              </a>
              {" "}
              {/* Slack */}
              {" "}
              <a href="#download" className="platform-icon" aria-label="Join on Slack">
                <svg
                  viewBox="0 0 48 48"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="4"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <line x1="18" y1="8" x2="14" y2="40" />
                  <line x1="34" y1="8" x2="30" y2="40" />
                  <line x1="8" y1="18" x2="40" y2="18" />
                  <line x1="8" y1="30" x2="40" y2="30" />
                </svg>
              </a>
            </div>
          </section>
          {/* Closing Call */}
          <section className="chapter closing-band">
            <div className="hairline" />
            <div className="closing-inner">
              <a href="#download" className="pill-btn pill-closing">Start a new page</a>
            </div>
          </section>
        </main>
        {/* Footer */}
        <footer className="site-footer">
          <div>Copyright © 2023 · Logseq</div>
          <div className="footer-right">
            <a href="#" className="footer-x-ring" aria-label="Logseq on X">X</a>
            {" "}
            <a href="#" className="footer-orange-dot" aria-label="Logseq">
              <svg width="11" height="10" viewBox="0 0 24 22" fill="none" aria-hidden="true">
                <rect x="1" y="2" width="16" height="4" rx="2" fill="#ffffff" />
                <rect x="7" y="9" width="11" height="4" rx="2" fill="#ffffff" />
                <rect x="2" y="16" width="18" height="4" rx="2" fill="#ffffff" />
              </svg>
            </a>
          </div>
        </footer>
      </div>
      <Behavior />
    </>
  );
}
