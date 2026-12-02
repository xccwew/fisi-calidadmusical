/* =========================================================
   Calidad Musical — Design System (Google Sans + Dark/Light)
   ========================================================= */
:root,
[data-theme="dark"] {
  --bg: #0c0d0f;
  --bg-elevated: #14161a;
  --bg-surface: #1a1d23;
  --bg-subtle: #22262e;
  --border: rgba(255, 255, 255, 0.09);
  --border-strong: rgba(255, 255, 255, 0.16);
  --text: #f2f3f5;
  --text-secondary: #a7adb8;
  --text-muted: #7b8290;
  --accent: #e0a13a;
  --accent-hover: #ebb353;
  --accent-soft: rgba(224, 161, 58, 0.14);
  --accent-fg: #12100b;
  --signal: #34c38f;
  --signal-soft: rgba(52, 195, 143, 0.14);
  --warn: #e06c53;
  --warn-soft: rgba(224, 108, 83, 0.14);
  --info: #5aa3e8;
  --info-soft: rgba(90, 163, 232, 0.14);
  --spatial: #38bdf8;
  --spatial-soft: rgba(56, 189, 248, 0.14);
  --shadow: 0 18px 40px rgba(0, 0, 0, 0.42);
  --header-bg: rgba(12, 13, 15, 0.84);
  --canvas-bg: #101216;
  --canvas-grid: rgba(255, 255, 255, 0.06);
  --canvas-label: #7b8290;
}

[data-theme="light"] {
  --bg: #f6f5f1;
  --bg-elevated: #ffffff;
  --bg-surface: #fbfaf7;
  --bg-subtle: #eceae3;
  --border: rgba(17, 20, 24, 0.1);
  --border-strong: rgba(17, 20, 24, 0.2);
  --text: #16181c;
  --text-secondary: #4c5360;
  --text-muted: #6c7380;
  --accent: #b87a14;
  --accent-hover: #9e670e;
  --accent-soft: rgba(184, 122, 20, 0.12);
  --accent-fg: #ffffff;
  --signal: #1b8c63;
  --signal-soft: rgba(27, 140, 99, 0.12);
  --warn: #c4492e;
  --warn-soft: rgba(196, 73, 46, 0.12);
  --info: #256eb5;
  --info-soft: rgba(37, 110, 181, 0.12);
  --spatial: #0284c7;
  --spatial-soft: rgba(2, 132, 199, 0.12);
  --shadow: 0 12px 30px rgba(22, 24, 28, 0.08);
  --header-bg: rgba(246, 245, 241, 0.88);
  --canvas-bg: #f0eee8;
  --canvas-grid: rgba(22, 24, 28, 0.08);
  --canvas-label: #5f6673;
}

*, *::before, *::after { box-sizing: border-box; }
html { scroll-behavior: smooth; font-size: 16px; }

body {
  margin: 0;
  font-family: "Google Sans", "Google Sans Flex", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  background-color: var(--bg);
  color: var(--text);
  line-height: 1.62;
  -webkit-font-smoothing: antialiased;
  transition: background-color 0.25s ease, color 0.25s ease;
}

.mono {
  font-family: "Google Sans Code", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-variant-numeric: tabular-nums;
}

a { color: inherit; text-decoration: none; }
.container { width: 100%; max-width: 1120px; margin: 0 auto; padding: 0 20px; }

/* Header */
.site-header {
  position: sticky;
  top: 0;
  z-index: 50;
  background: var(--header-bg);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--border);
}

.header-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 64px;
  gap: 16px;
}

.brand {
  display: flex;
  align-items: center;
  gap: 10px;
  font-weight: 700;
  letter-spacing: -0.02em;
  font-size: 1rem;
  flex-shrink: 0;
}

.brand-mark {
  width: 32px;
  height: 32px;
  border-radius: 8px;
  background: var(--bg-surface);
  border: 1px solid var(--border-strong);
  display: grid;
  place-items: center;
  color: var(--accent);
}

.brand-sub {
  display: none;
  font-size: 0.7rem;
  font-weight: 500;
  color: var(--text-muted);
  letter-spacing: 0.04em;
  text-transform: uppercase;
}
@media (min-width: 640px) { .brand-sub { display: block; } }

.nav-links {
  display: none;
  align-items: center;
  gap: 20px;
  font-size: 0.88rem;
  color: var(--text-secondary);
}
@media (min-width: 940px) { .nav-links { display: flex; } }
.nav-links a { transition: color 0.18s ease; }
.nav-links a:hover { color: var(--text); }

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 10px 18px;
  border-radius: 8px;
  font-family: inherit;
  font-size: 0.9rem;
  font-weight: 600;
  border: 1px solid transparent;
  cursor: pointer;
  transition: background-color 0.18s ease, border-color 0.18s ease, transform 0.12s ease;
}
.btn:active { transform: translateY(1px); }
.btn-primary { background: var(--accent); color: var(--accent-fg); }
.btn-primary:hover { background: var(--accent-hover); }
.btn-secondary { background: var(--bg-surface); color: var(--text); border-color: var(--border-strong); }
.btn-secondary:hover { background: var(--bg-subtle); }

.theme-toggle {
  padding: 8px 12px;
  font-family: inherit;
  font-size: 0.82rem;
  background: var(--bg-surface);
  color: var(--text);
  border: 1px solid var(--border-strong);
  border-radius: 8px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-weight: 500;
  transition: background-color 0.18s ease;
}
.theme-toggle:hover { background: var(--bg-subtle); }

.mobile-nav {
  display: flex;
  gap: 8px;
  overflow-x: auto;
  padding: 10px 20px;
  border-bottom: 1px solid var(--border);
  background: var(--bg-elevated);
  scrollbar-width: none;
}
.mobile-nav::-webkit-scrollbar { display: none; }
.mobile-nav a {
  font-size: 0.82rem;
  white-space: nowrap;
  padding: 5px 12px;
  border-radius: 6px;
  background: var(--bg-surface);
  border: 1px solid var(--border);
  color: var(--text-secondary);
}
@media (min-width: 940px) { .mobile-nav { display: none; } }

/* Hero */
.hero { padding: 56px 0 48px; border-bottom: 1px solid var(--border); }
.hero-grid { display: grid; grid-template-columns: 1fr; gap: 36px; align-items: center; }
@media (min-width: 920px) {
  .hero { padding: 76px 0 68px; }
  .hero-grid { grid-template-columns: 1.05fr 0.95fr; gap: 48px; }
}

.kicker {
  font-size: 0.75rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--accent);
  font-weight: 600;
  margin: 0 0 14px;
}

h1 {
  margin: 0 0 18px;
  font-size: clamp(2rem, 4.2vw, 3.1rem);
  line-height: 1.1;
  letter-spacing: -0.03em;
  font-weight: 700;
  color: var(--text);
}

.hero-lead { margin: 0 0 28px; font-size: 1.04rem; color: var(--text-secondary); max-width: 54ch; }
.hero-cta { display: flex; flex-wrap: wrap; gap: 12px; margin-bottom: 36px; }

.hero-metrics {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
  padding-top: 24px;
  border-top: 1px solid var(--border);
}
.metric-val { font-size: 1.18rem; font-weight: 700; color: var(--text); line-height: 1.2; }
.metric-label { font-size: 0.78rem; color: var(--text-muted); margin-top: 4px; }

/* Studio Analyzer */
.studio-panel {
  background: var(--bg-elevated);
  border: 1px solid var(--border-strong);
  border-radius: 14px;
  padding: 20px;
  box-shadow: var(--shadow);
}
.panel-header { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; margin-bottom: 14px; }
.panel-title { font-size: 0.78rem; text-transform: uppercase; letter-spacing: 0.07em; color: var(--text-secondary); font-weight: 600; }
.panel-status { font-size: 0.76rem; color: var(--signal); display: inline-flex; align-items: center; gap: 6px; }

.preset-tabs { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 6px; margin-bottom: 14px; }
.preset-btn {
  background: var(--bg-surface);
  border: 1px solid var(--border);
  color: var(--text-secondary);
  padding: 8px 6px;
  border-radius: 7px;
  font-size: 0.75rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.16s ease;
}
.preset-btn:hover { border-color: var(--border-strong); color: var(--text); }
.preset-btn.active { background: var(--accent-soft); border-color: var(--accent); color: var(--accent); }

.canvas-wrap { border-radius: 10px; overflow: hidden; border: 1px solid var(--border); background: var(--canvas-bg); }
#spectrumCanvas { display: block; width: 100%; height: 210px; }

.analyzer-readout {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
  margin-top: 14px;
  padding-top: 14px;
  border-top: 1px solid var(--border);
}
.readout-item span { display: block; }
.readout-label { font-size: 0.7rem; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.05em; }
.readout-value { font-size: 0.92rem; font-weight: 700; color: var(--text); margin-top: 2px; }
.analyzer-note { margin: 12px 0 0; font-size: 0.83rem; color: var(--text-secondary); }

/* Sections */
section.block { padding: 64px 0; border-bottom: 1px solid var(--border); }
.section-head { display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between; gap: 16px; margin-bottom: 32px; }
.section-head h2 { margin: 6px 0 8px; font-size: clamp(1.5rem, 2.8vw, 2.1rem); letter-spacing: -0.025em; line-height: 1.2; font-weight: 700; }
.section-head p { margin: 0; color: var(--text-secondary); max-width: 64ch; font-size: 0.96rem; }

/* Filter Chips */
.filter-row { display: flex; flex-wrap: wrap; gap: 8px; }
.chip {
  background: var(--bg-surface);
  border: 1px solid var(--border);
  color: var(--text-secondary);
  padding: 7px 14px;
  border-radius: 7px;
  font-family: inherit;
  font-size: 0.84rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.16s ease;
}
.chip:hover { color: var(--text); border-color: var(--border-strong); }
.chip.active { background: var(--accent); color: var(--accent-fg); border-color: var(--accent); font-weight: 600; }

/* Grids & Cards */
.grid-3 { display: grid; grid-template-columns: 1fr; gap: 18px; }
@media (min-width: 640px) { .grid-3 { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (min-width: 980px) { .grid-3 { grid-template-columns: repeat(3, minmax(0, 1fr)); } }

.grid-2 { display: grid; grid-template-columns: 1fr; gap: 18px; }
@media (min-width: 760px) { .grid-2 { grid-template-columns: repeat(2, minmax(0, 1fr)); } }

.card {
  background: var(--bg-elevated);
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  transition: border-color 0.2s ease, transform 0.18s ease;
}
.card:hover { border-color: var(--border-strong); transform: translateY(-2px); }

.card-top { display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; }
.card-title { margin: 0; font-size: 1.1rem; font-weight: 700; letter-spacing: -0.01em; }
.card-sub { font-size: 0.78rem; color: var(--text-muted); }
.card-desc { margin: 0; font-size: 0.89rem; color: var(--text-secondary); flex-grow: 1; }

.tag {
  font-size: 0.7rem;
  font-weight: 600;
  padding: 4px 9px;
  border-radius: 6px;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  white-space: nowrap;
}
.tag-lossy { background: var(--warn-soft); color: var(--warn); }
.tag-lossless { background: var(--signal-soft); color: var(--signal); }
.tag-pcm { background: var(--info-soft); color: var(--info); }
.tag-spatial { background: var(--spatial-soft); color: var(--spatial); }
.tag-neutral { background: var(--bg-subtle); color: var(--text-secondary); }

.spec-list {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
  padding-top: 12px;
  border-top: 1px solid var(--border);
  font-size: 0.82rem;
  margin: 0;
}
.spec-list dt { color: var(--text-muted); font-size: 0.74rem; }
.spec-list dd { margin: 2px 0 0; font-weight: 600; color: var(--text); }

.meter-label { display: flex; justify-content: space-between; font-size: 0.75rem; color: var(--text-muted); margin-bottom: 5px; }
.meter-track { height: 6px; border-radius: 999px; background: var(--bg-subtle); overflow: hidden; }
.meter-fill { height: 100%; border-radius: 999px; background: var(--accent); }

/* Timeline & Industry Insights */
.timeline-strip {
  margin-top: 28px;
  padding: 18px 20px;
  border-radius: 12px;
  background: var(--bg-surface);
  border: 1px solid var(--border);
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
}
@media (min-width: 780px) { .timeline-strip { grid-template-columns: repeat(6, minmax(0, 1fr)); } }

.t-node { border-left: 2px solid var(--accent); padding-left: 10px; }
.t-year { font-size: 0.74rem; color: var(--accent); font-weight: 700; }
.t-name { font-size: 0.9rem; font-weight: 700; color: var(--text); }
.t-sub { font-size: 0.75rem; color: var(--text-muted); }

.insight-banner {
  margin-top: 18px;
  padding: 18px 20px;
  border-radius: 12px;
  background: var(--bg-elevated);
  border: 1px solid var(--border-strong);
  display: grid;
  grid-template-columns: 1fr;
  gap: 12px;
}
@media (min-width: 760px) { .insight-banner { grid-template-columns: 1fr 1fr; gap: 24px; } }
.insight-banner h3 { margin: 0 0 6px; font-size: 0.98rem; color: var(--text); }
.insight-banner p { margin: 0; font-size: 0.87rem; color: var(--text-secondary); }

.pillars { margin-top: 22px; display: grid; grid-template-columns: 1fr; gap: 16px; }
@media (min-width: 760px) { .pillars { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
.pillar { background: var(--bg-surface); border: 1px solid var(--border); border-radius: 10px; padding: 18px; }
.pillar-num { font-size: 0.74rem; color: var(--accent); font-weight: 700; margin-bottom: 6px; }
.pillar h3 { margin: 0 0 6px; font-size: 1rem; font-weight: 700; }
.pillar p { margin: 0; font-size: 0.87rem; color: var(--text-secondary); }

/* Studio Pipeline */
.panel-shell { background: var(--bg-elevated); border: 1px solid var(--border); border-radius: 14px; padding: 22px; }

.stage-tabs {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
  margin-bottom: 22px;
}
@media (min-width: 780px) { .stage-tabs { grid-template-columns: repeat(5, minmax(0, 1fr)); } }

.stage-tab {
  text-align: left;
  padding: 12px 14px;
  border-radius: 10px;
  background: var(--bg-surface);
  border: 1px solid var(--border);
  color: var(--text-secondary);
  cursor: pointer;
  font-family: inherit;
  transition: all 0.16s ease;
}
.stage-tab:hover { border-color: var(--border-strong); color: var(--text); }
.stage-tab.active { background: var(--accent-soft); border-color: var(--accent); color: var(--text); }
.stage-tab-num { display: block; font-size: 0.72rem; color: var(--accent); font-weight: 700; margin-bottom: 3px; }
.stage-tab-name { display: block; font-size: 0.88rem; font-weight: 700; line-height: 1.25; }

.stage-detail {
  display: grid;
  grid-template-columns: 1fr;
  gap: 20px;
  padding-top: 18px;
  border-top: 1px solid var(--border);
}
@media (min-width: 820px) { .stage-detail { grid-template-columns: 1.25fr 0.75fr; } }

.stage-title { margin: 0 0 10px; font-size: 1.28rem; font-weight: 700; letter-spacing: -0.02em; }
.stage-desc { margin: 0 0 16px; font-size: 0.94rem; color: var(--text-secondary); }

.stage-callouts { display: grid; grid-template-columns: 1fr; gap: 12px; }
@media (min-width: 600px) { .stage-callouts { grid-template-columns: 1fr 1fr; } }

.stage-box {
  padding: 14px;
  border-radius: 10px;
  background: var(--bg-surface);
  border: 1px solid var(--border);
  font-size: 0.86rem;
  color: var(--text-secondary);
}
.stage-box strong { display: block; margin-bottom: 4px; font-size: 0.78rem; text-transform: uppercase; letter-spacing: 0.05em; }
.stage-box.pro strong { color: var(--signal); }
.stage-box.pitfall strong { color: var(--warn); }

.stage-specs {
  background: var(--bg-surface);
  border: 1px solid var(--border);
  border-radius: 10px;
  padding: 18px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 14px;
}
.stage-spec-row { padding-bottom: 10px; border-bottom: 1px solid var(--border); }
.stage-spec-row:last-of-type { border-bottom: none; padding-bottom: 0; }
.stage-spec-label { font-size: 0.72rem; text-transform: uppercase; letter-spacing: 0.05em; color: var(--text-muted); }
.stage-spec-val { font-size: 0.92rem; font-weight: 700; color: var(--text); margin-top: 3px; }

.stage-nav { display: flex; justify-content: space-between; gap: 10px; margin-top: 6px; }
.stage-nav button {
  flex: 1;
  padding: 8px 12px;
  border-radius: 7px;
  background: var(--bg-elevated);
  border: 1px solid var(--border-strong);
  color: var(--text);
  font-family: inherit;
  font-size: 0.82rem;
  font-weight: 600;
  cursor: pointer;
}
.stage-nav button:hover:not(:disabled) { background: var(--bg-subtle); }
.stage-nav button:disabled { opacity: 0.4; cursor: not-allowed; }

/* Signal Chain Diagnostic */
.field label {
  display: block;
  font-size: 0.76rem;
  font-weight: 600;
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin-bottom: 6px;
}

select, input[type="search"] {
  width: 100%;
  background: var(--bg-surface);
  color: var(--text);
  border: 1px solid var(--border-strong);
  border-radius: 8px;
  padding: 10px 12px;
  font-size: 0.9rem;
  font-family: inherit;
  outline: none;
  transition: border-color 0.16s ease;
}
select:focus, input[type="search"]:focus { border-color: var(--accent); }

.diag-grid { display: grid; grid-template-columns: 1fr; gap: 20px; }
@media (min-width: 860px) { .diag-grid { grid-template-columns: 0.9fr 1.1fr; } }

.diag-panel {
  background: var(--bg-elevated);
  border: 1px solid var(--border);
  border-radius: 14px;
  padding: 22px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.chain-visual { display: grid; grid-template-columns: 1fr; gap: 10px; }
@media (min-width: 560px) { .chain-visual { grid-template-columns: 1fr auto 1fr auto 1fr; align-items: center; } }

.chain-node { padding: 12px; border-radius: 10px; background: var(--bg-surface); border: 1px solid var(--border); }
.chain-node.ok { border-color: var(--signal); background: var(--signal-soft); }
.chain-node.warn { border-color: var(--warn); background: var(--warn-soft); }
.chain-node-label { font-size: 0.68rem; text-transform: uppercase; letter-spacing: 0.06em; color: var(--text-muted); }
.chain-node-val { font-size: 0.86rem; font-weight: 700; color: var(--text); margin-top: 2px; }
.chain-arrow { text-align: center; color: var(--text-muted); font-size: 0.9rem; }

.diag-summary { padding: 16px; border-radius: 10px; background: var(--bg-surface); border: 1px solid var(--border); }
.diag-summary-title { margin: 0 0 6px; font-size: 1.02rem; font-weight: 700; color: var(--text); }
.diag-summary-text { margin: 0; font-size: 0.89rem; color: var(--text-secondary); }

.diag-recs { display: grid; grid-template-columns: 1fr; gap: 10px; }
@media (min-width: 560px) { .diag-recs { grid-template-columns: repeat(3, minmax(0, 1fr)); } }

.rec-tile { padding: 12px 14px; border-radius: 10px; background: var(--bg-surface); border: 1px solid var(--border); }
.rec-tile .label { font-size: 0.7rem; text-transform: uppercase; letter-spacing: 0.05em; color: var(--text-muted); }
.rec-tile .val { font-size: 0.86rem; font-weight: 700; color: var(--text); margin-top: 4px; }
.rec-tile a { color: var(--accent); }
.rec-tile a:hover { text-decoration: underline; }

/* Lists & Repos */
.clean-list { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 12px; }
.clean-list li { padding: 12px 14px; border-radius: 9px; background: var(--bg-surface); border: 1px solid var(--border); font-size: 0.88rem; color: var(--text-secondary); }
.clean-list li strong { color: var(--text); display: block; margin-bottom: 2px; font-size: 0.92rem; }

.repo-meta { display: flex; align-items: center; justify-content: space-between; gap: 10px; padding-top: 12px; border-top: 1px solid var(--border); font-size: 0.8rem; }
.repo-link { color: var(--accent); font-weight: 600; display: inline-flex; align-items: center; gap: 4px; }
.repo-link:hover { text-decoration: underline; }

/* Glossary */
.glossary-controls { display: flex; flex-wrap: wrap; gap: 12px; margin-bottom: 22px; align-items: center; }
.search-box { flex: 1 1 240px; }
.glossary-item { background: var(--bg-elevated); border: 1px solid var(--border); border-radius: 10px; padding: 16px 18px; }
.glossary-head { display: flex; align-items: center; justify-content: space-between; gap: 10px; margin-bottom: 6px; }
.glossary-head h3 { margin: 0; font-size: 0.98rem; font-weight: 700; }
.glossary-cat { font-size: 0.72rem; color: var(--text-muted); background: var(--bg-subtle); padding: 2px 8px; border-radius: 5px; }
.glossary-item p { margin: 0; font-size: 0.87rem; color: var(--text-secondary); }
.empty-state { grid-column: 1 / -1; text-align: center; padding: 32px; color: var(--text-muted); border: 1px dashed var(--border-strong); border-radius: 10px; }

/* References & Footer */
.ref-grid { display: grid; grid-template-columns: 1fr; gap: 12px; }
@media (min-width: 700px) { .ref-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
.ref-card {
  padding: 14px 16px;
  border-radius: 10px;
  background: var(--bg-elevated);
  border: 1px solid var(--border);
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  transition: border-color 0.16s ease;
}
.ref-card:hover { border-color: var(--accent); }
.ref-card strong { display: block; font-size: 0.92rem; color: var(--text); }
.ref-card span { font-size: 0.8rem; color: var(--text-secondary); }

footer { padding: 36px 0 48px; font-size: 0.85rem; color: var(--text-muted); }
.footer-inner { display: flex; flex-direction: column; gap: 12px; }
@media (min-width: 720px) { .footer-inner { flex-direction: row; align-items: center; justify-content: space-between; } }

.origin-row {
  margin-top: 18px;
  padding-top: 16px;
  border-top: 1px solid var(--border);
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 14px;
}

.origin-logos {
  display: flex;
  align-items: center;
  gap: 8px;
  opacity: 0.78;
}

.origin-logos img {
  height: 24px;
  width: auto;
  object-fit: contain;
}

.origin-note {
  margin: 0;
  font-size: 0.78rem;
  color: var(--text-muted);
  line-height: 1.5;
  flex: 1 1 280px;
}