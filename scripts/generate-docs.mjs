import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

function esc(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function readSrc(relPath) {
  return fs.readFileSync(path.join(rootDir, relPath), 'utf8');
}

const codeFiles = [
  {
    path: 'src/utils/matching.js',
    role: 'Core 4-Factor Weighted Matching Engine & Tie-Breaker Logic',
    explain:
      'Computes a transparent 0–100% fit score across Skills (50%), Education (20%), Interests (20%), and Location (10%). Also computes matched/missing skill lists, human-readable reasoning strings, and a separate tie-breaker integer using experience, projects, and certifications.',
  },
  {
    path: 'src/context/AppContext.jsx',
    role: 'Centralized State Management & localStorage Persistence',
    explain:
      'Manages authentication state, student profile, saved bookmarks, and application history inside a single React Context. Every state update persists automatically to localStorage under the key internmatch_state_v1.',
  },
  {
    path: 'src/App.jsx',
    role: 'Application Router & Protected Route Configuration',
    explain:
      'Maps all 10 routes using React Router v6. Authentication pages (/login, /register, /forgot-password) are public; all student workspace routes are wrapped inside ProtectedRoute.',
  },
  {
    path: 'src/components/ProtectedRoute.jsx',
    role: 'Authentication Route Guard',
    explain:
      'Intercepts unauthenticated access to private views and redirects to /login while preserving the intended destination via returnTo and from_url query parameters.',
  },
  {
    path: 'src/components/ScoreBadge.jsx',
    role: 'Explainable Score Pill & 4-Factor Breakdown UI',
    explain:
      'Renders compact color-coded match percentage pills (ScorePill) and full 4-factor progress bars with matched skills and amber "Skills to build" chips (MatchBreakdown).',
  },
  {
    path: 'src/components/TagInput.jsx',
    role: 'Accessible Skill & Interest Chip Input',
    explain:
      'Combines an HTML5 datalist autocomplete input with keyboard-friendly tag chips (Enter/comma to add, Backspace to remove last tag, click X to delete).',
  },
  {
    path: 'src/pages/InternshipsPage.jsx',
    role: 'Searchable & 5-Filter Internships Directory',
    explain:
      'Uses React useMemo to filter all 14 listings dynamically by search query, domain, location, required skill, and work mode, then sorts by Best match, Newest, or Highest match.',
  },
  {
    path: 'src/pages/InternshipDetailPage.jsx',
    role: 'Two-Column Role Detail View & Auto-Tracked Apply CTA',
    explain:
      'Displays role metadata, description, required skills, and a dark forest-green CTA card whose lime Apply button simultaneously opens the employer posting in a new tab and records the application in state.',
  },
];

const codeAppendixHtml = codeFiles
  .map(
    (item, idx) => `
    <div class="code-section${idx > 0 ? ' page-break' : ''}">
      <h3>A.${idx + 1} <code>${esc(item.path)}</code></h3>
      <p class="code-meta"><strong>Purpose:</strong> ${esc(item.role)}</p>
      <p class="code-explain"><strong>How to explain to judges:</strong> ${esc(item.explain)}</p>
      <pre><code>${esc(readSrc(item.path))}</code></pre>
    </div>`
  )
  .join('\n');

const internshipsRaw = readSrc('src/data/internships.js');
// Import data cleanly via regex-free dynamic import using file URL
const { INTERNSHIPS } = await import(
  'file://' + path.join(rootDir, 'src/data/internships.js').replace(/\\/g, '/')
);

const datasetRowsHtml = INTERNSHIPS.map(
  (item, i) => `
    <tr>
      <td>${i + 1}</td>
      <td><strong>${esc(item.title)}</strong></td>
      <td>${esc(item.company)}</td>
      <td>${esc(item.location)}</td>
      <td>${esc(item.type)}</td>
      <td>${esc(item.domain)}</td>
      <td>${esc(item.preferred_education)}</td>
      <td>${esc(item.required_skills.join(', '))}</td>
    </tr>`
).join('\n');

const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>InternMatch — Project Documentation (Spiral Binding Edition)</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,600;12..96,700&family=Instrument+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet" />
  <style>
    :root {
      --bg: #f7f9f5;
      --primary: #123528;
      --signal: #c7f14c;
      --ink: #11221b;
      --muted: #576b62;
      --accent: #e9f0e2;
      --border: #d5ddd8;
      --gap: #9f4613;
    }

    * { box-sizing: border-box; }

    body {
      margin: 0;
      font-family: 'Instrument Sans', system-ui, -apple-system, sans-serif;
      color: var(--ink);
      background: #e5eae4;
      line-height: 1.55;
      font-size: 11pt;
    }

    /* Screen toolbar hidden when printing */
    .print-bar {
      position: sticky;
      top: 0;
      z-index: 100;
      background: var(--primary);
      color: #fff;
      padding: 12px 24px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      box-shadow: 0 2px 10px rgba(0,0,0,0.18);
    }
    .print-bar strong { font-family: 'Bricolage Grotesque', sans-serif; font-size: 15px; }
    .print-bar span { font-size: 13px; opacity: 0.85; }
    .print-btn {
      background: var(--signal);
      color: var(--primary);
      border: none;
      border-radius: 999px;
      padding: 9px 22px;
      font-weight: 700;
      font-size: 13px;
      cursor: pointer;
    }

    .sheet {
      width: 210mm;
      margin: 18px auto;
      background: #fff;
      padding: 18mm 16mm 18mm 28mm; /* 28mm left margin for spiral binding */
      box-shadow: 0 6px 28px rgba(17, 34, 27, 0.14);
    }

    @page {
      size: A4;
      margin: 16mm 14mm 16mm 26mm; /* Extra left margin for spiral punch holes */
    }

    @media print {
      body { background: #fff; font-size: 10.5pt; }
      .print-bar { display: none !important; }
      .sheet {
        width: auto;
        margin: 0;
        padding: 0;
        box-shadow: none;
      }
      pre { page-break-inside: auto; }
      tr, .card, .callout { page-break-inside: avoid; }
    }

    .page-break { page-break-before: always; break-before: page; }

    h1, h2, h3, h4 {
      font-family: 'Bricolage Grotesque', system-ui, sans-serif;
      color: var(--primary);
      margin-top: 0;
      line-height: 1.2;
    }

    h2.chapter-title {
      font-size: 20pt;
      border-bottom: 3px solid var(--primary);
      padding-bottom: 6px;
      margin-bottom: 14px;
      display: flex;
      align-items: baseline;
      gap: 10px;
    }
    h2.chapter-title .ch-num {
      font-size: 10pt;
      text-transform: uppercase;
      letter-spacing: 0.14em;
      background: var(--primary);
      color: var(--signal);
      padding: 3px 9px;
      border-radius: 999px;
    }
    h3 { font-size: 13pt; margin-top: 18px; margin-bottom: 6px; }
    p { margin: 0 0 10px; text-align: justify; }
    ul, ol { margin: 0 0 12px; padding-left: 20px; }
    li { margin-bottom: 4px; }

    /* Cover page */
    .cover {
      min-height: 252mm;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      text-align: center;
      border: 3px solid var(--primary);
      border-radius: 14px;
      padding: 20mm 16mm;
      background: linear-gradient(180deg, #ffffff 0%, #f5f9f2 100%);
    }
    .cover-logo {
      display: inline-flex;
      align-items: center;
      gap: 12px;
      margin: 0 auto 14px;
    }
    .cover-dot-box {
      width: 44px; height: 44px;
      border-radius: 14px;
      background: var(--primary);
      display: inline-flex; align-items: center; justify-content: center;
    }
    .cover-dot {
      width: 14px; height: 14px;
      border-radius: 999px;
      background: var(--signal);
    }
    .cover-brand {
      font-family: 'Bricolage Grotesque', sans-serif;
      font-size: 24pt;
      font-weight: 700;
      color: var(--primary);
    }
    .cover h1 {
      font-size: 30pt;
      letter-spacing: -0.02em;
      margin: 12px 0 8px;
    }
    .cover-sub {
      font-size: 13pt;
      color: var(--muted);
      max-width: 440px;
      margin: 0 auto;
    }
    .cover-badge {
      display: inline-block;
      margin-top: 16px;
      padding: 6px 16px;
      border-radius: 999px;
      background: var(--signal);
      color: var(--primary);
      font-weight: 700;
      font-size: 10pt;
      letter-spacing: 0.06em;
      text-transform: uppercase;
    }
    .cover-meta-box {
      border-top: 1px solid var(--border);
      border-bottom: 1px solid var(--border);
      padding: 16px 0;
      margin: 18px 0;
    }
    .cover-meta-box p { text-align: center; margin: 4px 0; }
    .placeholder {
      background: #fff8dc;
      padding: 0 4px;
      border-radius: 3px;
      font-weight: 600;
    }

    /* Tables */
    table {
      width: 100%;
      border-collapse: collapse;
      margin: 12px 0 16px;
      font-size: 9pt;
    }
    th, td {
      border: 1px solid var(--border);
      padding: 7px 8px;
      text-align: left;
      vertical-align: top;
    }
    th {
      background: var(--primary);
      color: #fff;
      font-weight: 600;
    }
    tr:nth-child(even) td { background: #f8faf6; }

    /* Cards & Callouts */
    .callout {
      background: var(--accent);
      border-left: 4px solid var(--primary);
      padding: 11px 14px;
      border-radius: 0 8px 8px 0;
      margin: 12px 0;
      font-size: 10pt;
    }
    .sig-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 28px;
      margin-top: 56px;
      text-align: center;
    }
    .sig-line {
      border-top: 1px solid var(--ink);
      padding-top: 8px;
      font-size: 10pt;
    }

    /* Color swatches */
    .swatch-grid {
      display: grid;
      grid-template-columns: repeat(5, 1fr);
      gap: 8px;
      margin: 12px 0 16px;
    }
    .swatch {
      border: 1px solid var(--border);
      border-radius: 8px;
      overflow: hidden;
      font-size: 8.5pt;
      text-align: center;
    }
    .swatch-color { height: 34px; }
    .swatch-label { padding: 5px 4px; background: #fff; }

    /* Code listings */
    code {
      font-family: 'JetBrains Mono', ui-monospace, Menlo, Consolas, monospace;
      font-size: 0.88em;
      background: #eff3ec;
      padding: 1px 4px;
      border-radius: 4px;
    }
    pre {
      background: #f4f7f2;
      border: 1px solid var(--border);
      border-left: 4px solid var(--primary);
      border-radius: 6px;
      padding: 10px 12px;
      overflow-x: auto;
      font-family: 'JetBrains Mono', ui-monospace, Menlo, Consolas, monospace;
      font-size: 6.9pt;
      line-height: 1.42;
      white-space: pre-wrap;
      word-break: break-word;
      margin: 8px 0 14px;
    }
    pre code { background: none; padding: 0; font-size: inherit; }
    .code-meta { font-size: 9.5pt; margin-bottom: 3px; text-align: left; }
    .code-explain {
      font-size: 9.5pt;
      background: #f1f8e7;
      border: 1px solid #d7e7bf;
      padding: 7px 10px;
      border-radius: 6px;
      margin-bottom: 8px;
      text-align: left;
    }

    /* Diagrams */
    .diagram-box {
      border: 1px solid var(--border);
      border-radius: 10px;
      padding: 12px;
      background: #fbfcf9;
      margin: 12px 0 16px;
      text-align: center;
    }
    .diagram-caption {
      font-size: 8.8pt;
      color: var(--muted);
      margin-top: 6px;
      text-align: center;
      font-style: italic;
    }

    /* TOC */
    .toc-list { list-style: none; padding: 0; }
    .toc-list li {
      display: flex;
      justify-content: space-between;
      border-bottom: 1px dotted #bfc9c3;
      padding: 5px 0;
      font-size: 10.5pt;
    }
    .toc-list li.sub { padding-left: 18px; font-size: 9.5pt; color: var(--muted); }
    .formula-box {
      background: var(--primary);
      color: #fff;
      padding: 12px 16px;
      border-radius: 10px;
      text-align: center;
      font-family: 'Bricolage Grotesque', sans-serif;
      font-size: 12pt;
      margin: 12px 0;
    }
    .formula-box span { color: var(--signal); }
    .qa-item { margin-bottom: 10px; padding-bottom: 8px; border-bottom: 1px solid #edf2eb; }
    .qa-q { font-weight: 700; color: var(--primary); margin-bottom: 2px; font-size: 9.8pt; text-align: left; }
    .qa-a { margin: 0; font-size: 9.5pt; text-align: left; }
  </style>
</head>
<body>

  <div class="print-bar">
    <div>
      <strong>InternMatch — Spiral Binding Documentation</strong><br/>
      <span>Tip: Click Print → Save as PDF → Paper: A4, check "Background graphics". Left margin (26mm) is pre-set for spiral punching.</span>
    </div>
    <button class="print-btn" onclick="window.print()">Print / Save PDF</button>
  </div>

  <div class="sheet">

    <!-- COVER PAGE -->
    <section class="cover">
      <div>
        <div class="cover-logo">
          <span class="cover-dot-box"><span class="cover-dot"></span></span>
          <span class="cover-brand">InternMatch</span>
        </div>
        <p style="text-align:center;text-transform:uppercase;letter-spacing:0.14em;font-size:9pt;color:var(--muted);margin:0;">
          Project Report Documentation
        </p>
      </div>

      <div>
        <h1>INTERNMATCH</h1>
        <p class="cover-sub">
          Weighted Internship Discovery, Explainable Matching &amp; Application Tracking System
        </p>
        <span class="cover-badge">React 18 · Vite · Tailwind CSS · 4-Factor Scoring</span>
      </div>

      <div>
        <div class="cover-meta-box">
          <p><strong>Submitted in partial fulfillment of the requirements for</strong></p>
          <p><span class="placeholder">[Degree Name, e.g., B.Tech / B.Sc / MCA]</span> in <span class="placeholder">[Department / Branch]</span></p>
        </div>

        <p style="text-align:center;margin-bottom:14px;">
          <strong>Submitted By</strong><br/>
          <span class="placeholder">[Student Name]</span> — Roll No.: <span class="placeholder">[Roll Number]</span>
        </p>

        <p style="text-align:center;margin-bottom:14px;font-size:9.5pt;">
          <strong>GitHub Source Code:</strong>
          <a href="https://github.com/karthikraobalguri-ship-it/intern-match-pro" style="color:var(--primary);font-weight:600;">github.com/karthikraobalguri-ship-it/intern-match-pro</a>
        </p>

        <p style="text-align:center;margin-bottom:18px;">
          <strong>Under the Guidance of</strong><br/>
          <span class="placeholder">[Guide Name]</span>, <span class="placeholder">[Designation]</span>
        </p>

        <p style="text-align:center;font-weight:600;color:var(--primary);margin:0;">
          <span class="placeholder">[College / University Name]</span><br/>
          <span class="placeholder">[City, State]</span> &nbsp;|&nbsp; Academic Year: <span class="placeholder">[2026–2027]</span>
        </p>
      </div>
    </section>

    <!-- CERTIFICATE & DECLARATION -->
    <section class="page-break">
      <h2 class="chapter-title">Certificate</h2>
      <p>
        This is to certify that the project report entitled <strong>“InternMatch: Weighted Internship Discovery,
        Explainable Matching &amp; Application Tracking System”</strong> is a bonafide record of the work carried
        out by <span class="placeholder">[Student Name]</span> (Roll No.: <span class="placeholder">[Roll Number]</span>)
        under my supervision and guidance during the academic year <span class="placeholder">[2026–2027]</span>,
        in partial fulfillment of the requirements for the award of the degree of
        <span class="placeholder">[Degree Name]</span> in <span class="placeholder">[Department Name]</span> at
        <span class="placeholder">[College / University Name]</span>.
      </p>

      <div class="sig-grid">
        <div>
          <div class="sig-line"><strong>Project Guide</strong><br/><span class="placeholder">[Guide Name]</span></div>
        </div>
        <div>
          <div class="sig-line"><strong>Head of the Department</strong><br/><span class="placeholder">[HOD Name]</span></div>
        </div>
      </div>

      <div class="sig-grid" style="margin-top:42px;">
        <div><div class="sig-line"><strong>External Examiner</strong></div></div>
        <div><div class="sig-line"><strong>Date</strong></div></div>
      </div>

      <hr style="margin:36px 0;border:none;border-top:1px solid var(--border);" />

      <h2 class="chapter-title">Declaration</h2>
      <p>
        I hereby declare that the project report entitled <strong>“InternMatch: Weighted Internship Discovery,
        Explainable Matching &amp; Application Tracking System”</strong> submitted to
        <span class="placeholder">[College / University Name]</span> is a record of original work carried out
        by me under the guidance of <span class="placeholder">[Guide Name]</span>. This report and codebase
        have not been submitted previously for the award of any other degree, diploma, or fellowship.
      </p>
      <div class="sig-grid" style="margin-top:42px;">
        <div style="text-align:left;font-size:10pt;">
          <strong>Place:</strong> <span class="placeholder">[City]</span><br/>
          <strong>Date:</strong> <span class="placeholder">[Date]</span>
        </div>
        <div><div class="sig-line"><strong>Signature of the Student</strong><br/><span class="placeholder">[Student Name]</span></div></div>
      </div>
    </section>

    <!-- ABSTRACT & TOC -->
    <section class="page-break">
      <h2 class="chapter-title">Acknowledgement</h2>
      <p>
        I express sincere gratitude to my project guide, <span class="placeholder">[Guide Name]</span>,
        for steady guidance, technical feedback, and encouragement throughout the design and development of
        <strong>InternMatch</strong>. I also thank <span class="placeholder">[HOD Name]</span>, Head of the
        Department of <span class="placeholder">[Department Name]</span>, and all faculty members of
        <span class="placeholder">[College / University Name]</span> for their academic support.
      </p>

      <h2 class="chapter-title" style="margin-top:26px;">Abstract</h2>
      <p>
        Students frequently struggle to identify internships that match their actual skills and background because
        conventional job portals present unranked listings and opaque keyword results without explaining the fit.
        <strong>InternMatch</strong> solves this challenge by pairing curated internship discovery with a
        transparent, deterministic <strong>four-factor weighted matching engine</strong> and an integrated
        application tracker.
      </p>
      <p>
        Developed with <strong>React 18</strong>, <strong>Vite</strong>, <strong>Tailwind CSS</strong>,
        <strong>React Router v6</strong>, and <strong>Lucide Icons</strong>, InternMatch scores every internship
        from 0% to 100% using fixed, explainable weights: <strong>Skills (50%)</strong>,
        <strong>Education (20%)</strong>, <strong>Interests (20%)</strong>, and <strong>Location (10%)</strong>.
        Optional fields — <strong>Experience, Projects, and Certifications</strong> — serve purely as deterministic
        tie-breakers between equally scored roles. The platform includes authentication gating, live multi-criteria
        search and 5-way filtering across 14 curated roles, matched versus missing skill feedback, bookmarking,
        and auto-recorded application tracking persisted locally via <code>localStorage</code>.
      </p>

      <h2 class="chapter-title" style="margin-top:26px;">Table of Contents</h2>
      <ul class="toc-list">
        <li><span>Chapter 1 — Introduction &amp; Objectives</span><span>Section 1</span></li>
        <li><span>Chapter 2 — Existing vs. Proposed System</span><span>Section 2</span></li>
        <li><span>Chapter 3 — System Requirements &amp; Feasibility</span><span>Section 3</span></li>
        <li><span>Chapter 4 — Architecture, Diagrams &amp; Matching Engine</span><span>Section 4</span></li>
        <li><span>Chapter 5 — Implementation &amp; Route Map</span><span>Section 5</span></li>
        <li><span>Chapter 6 — Dataset Specification (All 14 Internships)</span><span>Section 6</span></li>
        <li><span>Chapter 7 — Testing &amp; Verification</span><span>Section 7</span></li>
        <li><span>Chapter 8 — Installation, Build &amp; GitHub Upload</span><span>Section 8</span></li>
        <li><span>Chapter 9 — Conclusion &amp; Future Scope</span><span>Section 9</span></li>
        <li><span>Appendix A — Verbatim Annotated Source Code</span><span>A.1 – A.8</span></li>
        <li><span>Appendix B — Stage Presentation &amp; Judges Q&amp;A</span><span>Pitch Guide</span></li>
      </ul>
    </section>

    <!-- CHAPTER 1 & 2 -->
    <section class="page-break">
      <h2 class="chapter-title"><span class="ch-num">Ch. 1</span> Introduction</h2>
      <h3>1.1 Problem Statement</h3>
      <p>Traditional internship portals present long, unranked lists with three major limitations:</p>
      <ul>
        <li><strong>Opaque Ranking:</strong> Students rarely know <em>why</em> one listing ranks above another.</li>
        <li><strong>No Skill-Gap Visibility:</strong> Listings display required skills without highlighting which skills the applicant already possesses versus needs to learn.</li>
        <li><strong>Fragmented Tracking:</strong> Bookmarks, submitted applications, interview statuses, and notes live scattered across browsers and spreadsheets.</li>
      </ul>
      <h3>1.2 Objectives</h3>
      <ol>
        <li>Deliver a clean, responsive web application for browsing and filtering internships across 12 domains and 6 locations.</li>
        <li>Implement a deterministic, explainable 4-factor weighted matching algorithm (<code>Skills 50%</code>, <code>Education 20%</code>, <code>Interests 20%</code>, <code>Location 10%</code>).</li>
        <li>Provide clear matched vs. missing skill chips on both the Matches list and the Role Detail sidebar.</li>
        <li>Automatically record an application entry whenever a student clicks <strong>Apply</strong>, supporting status updates and personal notes.</li>
        <li>Package a standalone, zero-backend React + Vite repository ready for GitHub hosting and instant local demos.</li>
      </ol>

      <h2 class="chapter-title" style="margin-top:26px;"><span class="ch-num">Ch. 2</span> Existing vs. Proposed System</h2>
      <table>
        <thead>
          <tr><th>Aspect</th><th>Traditional Job Boards</th><th>InternMatch (Proposed)</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>Scoring Transparency</strong></td><td>Black-box or unranked lists</td><td>Explicit 0–100% split across 4 fixed weights</td></tr>
          <tr><td><strong>Skill-Gap Feedback</strong></td><td>Manual comparison</td><td>Automatic Matched vs. Skills to build pills</td></tr>
          <tr><td><strong>Tie-Breaking Policy</strong></td><td>Arbitrary / sponsored</td><td>Deterministic tie-breaker (experience, projects, certs)</td></tr>
          <tr><td><strong>Application Tracking</strong></td><td>External spreadsheet</td><td>Auto-logged on clicking Apply with status &amp; notes</td></tr>
          <tr><td><strong>Interface Focus</strong></td><td>Cluttered ads and modals</td><td>Minimalist forest-green &amp; sage editorial UI</td></tr>
          <tr><td><strong>Portability</strong></td><td>Cloud/vendor-locked</td><td>Standalone React + Vite SPA runnable offline</td></tr>
        </tbody>
      </table>

      <h2 class="chapter-title" style="margin-top:26px;"><span class="ch-num">Ch. 3</span> System Requirements</h2>
      <table>
        <thead>
          <tr><th>Category</th><th>Specification</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>Hardware</strong></td><td>Dual-core 2.0 GHz+, 4 GB RAM (8 GB recommended), 500 MB free storage, ≥ 360px mobile to desktop displays</td></tr>
          <tr><td><strong>Software / Runtime</strong></td><td>Windows / macOS / Linux · Node.js v18+ (verified v24.22.1) · npm v9+ (verified v11.19.1)</td></tr>
          <tr><td><strong>Frontend Stack</strong></td><td>React <code>18.3.1</code> · React Router DOM <code>6.28.0</code> · Vite <code>6.0.5</code> · Tailwind CSS <code>3.4.16</code> · Lucide React <code>0.469.0</code></td></tr>
          <tr><td><strong>Persistence</strong></td><td>Browser <code>localStorage</code> (<code>internmatch_state_v1</code>) — zero external DB required</td></tr>
          <tr><td><strong>Version Control</strong></td><td>Git &amp; GitHub (repository excludes <code>node_modules/</code> and <code>dist/</code> via <code>.gitignore</code>)</td></tr>
        </tbody>
      </table>
    </section>

    <!-- CHAPTER 4 -->
    <section class="page-break">
      <h2 class="chapter-title"><span class="ch-num">Ch. 4</span> Architecture &amp; Matching Engine</h2>

      <h3>4.1 System Architecture Diagram</h3>
      <div class="diagram-box">
        <svg viewBox="0 0 700 220" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Instrument Sans, sans-serif">
          <defs>
            <marker id="arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
              <path d="M0,0 L8,4 L0,8 Z" fill="#123528" />
            </marker>
          </defs>
          <!-- Top Layer -->
          <rect x="20" y="16" width="150" height="44" rx="10" fill="#123528" />
          <text x="95" y="42" text-anchor="middle" fill="#c7f14c" font-size="12" font-weight="700">Student Browser</text>

          <rect x="220" y="16" width="190" height="44" rx="10" fill="#e9f0e2" stroke="#123528" stroke-width="1.5" />
          <text x="315" y="36" text-anchor="middle" fill="#123528" font-size="11" font-weight="700">React Router v6 (App.jsx)</text>
          <text x="315" y="51" text-anchor="middle" fill="#576b62" font-size="9.5">10 routes · ProtectedRoute</text>

          <rect x="460" y="16" width="220" height="44" rx="10" fill="#e9f0e2" stroke="#123528" stroke-width="1.5" />
          <text x="570" y="36" text-anchor="middle" fill="#123528" font-size="11" font-weight="700">Layout Shell (Layout.jsx)</text>
          <text x="570" y="51" text-anchor="middle" fill="#576b62" font-size="9.5">Sticky header · 6 Nav pills · Sign out</text>

          <line x1="170" y1="38" x2="218" y2="38" stroke="#123528" stroke-width="1.8" marker-end="url(#arrow)" />
          <line x1="410" y1="38" x2="458" y2="38" stroke="#123528" stroke-width="1.8" marker-end="url(#arrow)" />

          <!-- Pages Layer -->
          <rect x="20" y="92" width="660" height="44" rx="10" fill="#ffffff" stroke="#123528" stroke-width="1.2" stroke-dasharray="4 3" />
          <text x="350" y="109" text-anchor="middle" fill="#576b62" font-size="9" font-weight="700">PAGE MODULES (src/pages/)</text>
          <text x="350" y="126" text-anchor="middle" fill="#123528" font-size="10.2" font-weight="600">
            Dashboard  ·  Internships  ·  Role Detail  ·  Matches  ·  Applications  ·  Saved  ·  Profile  ·  Auth
          </text>

          <line x1="570" y1="60" x2="570" y2="90" stroke="#123528" stroke-width="1.8" marker-end="url(#arrow)" />

          <!-- Core Logic & Storage Layer -->
          <rect x="20" y="164" width="205" height="46" rx="10" fill="#f1f8e7" stroke="#123528" stroke-width="1.5" />
          <text x="122" y="185" text-anchor="middle" fill="#123528" font-size="11" font-weight="700">AppContext.jsx</text>
          <text x="122" y="200" text-anchor="middle" fill="#576b62" font-size="9.5">User · Profile · Saved · Applications</text>

          <rect x="247" y="164" width="205" height="46" rx="10" fill="#123528" />
          <text x="350" y="185" text-anchor="middle" fill="#c7f14c" font-size="11" font-weight="700">Matching Engine (matching.js)</text>
          <text x="350" y="200" text-anchor="middle" fill="#e9f0e2" font-size="9.5">50% Skills · 20% Edu · 20% Int · 10% Loc</text>

          <rect x="475" y="164" width="205" height="46" rx="10" fill="#f1f8e7" stroke="#123528" stroke-width="1.5" />
          <text x="577" y="185" text-anchor="middle" fill="#123528" font-size="11" font-weight="700">Dataset &amp; Persistence</text>
          <text x="577" y="200" text-anchor="middle" fill="#576b62" font-size="9.5">14 internships.js + localStorage</text>

          <line x1="122" y1="136" x2="122" y2="162" stroke="#123528" stroke-width="1.6" marker-end="url(#arrow)" />
          <line x1="350" y1="136" x2="350" y2="162" stroke="#123528" stroke-width="1.6" marker-end="url(#arrow)" />
          <line x1="577" y1="136" x2="577" y2="162" stroke="#123528" stroke-width="1.6" marker-end="url(#arrow)" />
        </svg>
        <div class="diagram-caption">Figure 4.1 — High-level component and data flow architecture of InternMatch.</div>
      </div>

      <h3>4.2 Weighted Scoring Formula &amp; Weight Distribution</h3>
      <div class="formula-box">
        Total Score (0–100) = <span>Skills (50)</span> + <span>Education (20)</span> + <span>Interests (20)</span> + <span>Location (10)</span>
      </div>

      <div class="diagram-box">
        <svg viewBox="0 0 680 62" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Instrument Sans, sans-serif">
          <rect x="0" y="6" width="340" height="32" rx="6" fill="#123528" />
          <text x="170" y="26" text-anchor="middle" fill="#c7f14c" font-size="11" font-weight="700">Skills — 50%</text>
          <rect x="344" y="6" width="134" height="32" rx="6" fill="#2c6e54" />
          <text x="411" y="26" text-anchor="middle" fill="#fff" font-size="10.5" font-weight="700">Education — 20%</text>
          <rect x="482" y="6" width="132" height="32" rx="6" fill="#56986d" />
          <text x="548" y="26" text-anchor="middle" fill="#fff" font-size="10.5" font-weight="700">Interests — 20%</text>
          <rect x="618" y="6" width="62" height="32" rx="6" fill="#c7f14c" />
          <text x="649" y="26" text-anchor="middle" fill="#123528" font-size="10" font-weight="700">10%</text>
          <text x="649" y="54" text-anchor="middle" fill="#576b62" font-size="9">Location</text>
          <text x="340" y="54" text-anchor="middle" fill="#576b62" font-size="9">Tie-breaker (0% weight): Experience (+2), Projects (up to +3), Certifications (up to +2)</text>
        </svg>
        <div class="diagram-caption">Figure 4.2 — Fixed four-factor weighting model used identically across every listing.</div>
      </div>

      <ul>
        <li><strong>Skills (50 pts):</strong> <code>round((matched / required) × 50)</code> with normalized case-insensitive exact and substring matching.</li>
        <li><strong>Education (20 pts):</strong> 12 pts for qualification level (<code>High school</code> &lt; <code>Diploma</code> &lt; <code>Bachelor's</code> &lt; <code>Master's</code> &lt; <code>PhD</code>, or full credit for <code>Any level</code>) + 8 pts for field alignment (full credit for <code>Any field</code>).</li>
        <li><strong>Interests (20 pts):</strong> 20 pts if preferred domain &amp; interests both hit; 17 pts for preferred domain; 14 pts for interest tag; 4 pts otherwise.</li>
        <li><strong>Location (10 pts):</strong> 10 pts for preferred city, <code>Anywhere</code>, or <code>Remote</code>; 4 pts for out-of-city Hybrid; 2 pts for out-of-city On-site.</li>
        <li><strong>Match Labels:</strong> <code>80–100%</code> Strong match · <code>60–79%</code> Good match · <code>40–59%</code> Partial match · <code>0–39%</code> Low match.</li>
      </ul>

      <h3>4.3 Visual Design System Tokens</h3>
      <div class="swatch-grid">
        <div class="swatch"><div class="swatch-color" style="background:#f7f9f5;"></div><div class="swatch-label"><strong>#F7F9F5</strong><br/>Background</div></div>
        <div class="swatch"><div class="swatch-color" style="background:#123528;"></div><div class="swatch-label"><strong>#123528</strong><br/>Primary</div></div>
        <div class="swatch"><div class="swatch-color" style="background:#c7f14c;"></div><div class="swatch-label"><strong>#C7F14C</strong><br/>Signal Accent</div></div>
        <div class="swatch"><div class="swatch-color" style="background:#9f4613;"></div><div class="swatch-label"><strong>#9F4613</strong><br/>Skill Gap</div></div>
        <div class="swatch"><div class="swatch-color" style="background:#dce3df;"></div><div class="swatch-label"><strong>#DCE3DF</strong><br/>Border</div></div>
      </div>
      <p><strong>Typography:</strong> <em>Bricolage Grotesque</em> (display/headings/KPI numbers) paired with <em>Instrument Sans</em> (UI copy, labels, and tables).</p>
    </section>

    <!-- CHAPTER 5 & 6 -->
    <section class="page-break">
      <h2 class="chapter-title"><span class="ch-num">Ch. 5</span> Implementation &amp; Route Map</h2>
      <table>
        <thead>
          <tr><th>Route</th><th>Page File</th><th>Access</th><th>Primary Responsibility</th></tr>
        </thead>
        <tbody>
          <tr><td><code>/login</code></td><td><code>LoginPage.jsx</code></td><td>Public</td><td>Email/password login + Continue with Google demo button</td></tr>
          <tr><td><code>/register</code></td><td><code>RegisterPage.jsx</code></td><td>Public</td><td>New student account creation</td></tr>
          <tr><td><code>/forgot-password</code></td><td><code>ForgotPasswordPage.jsx</code></td><td>Public</td><td>Password reset request confirmation</td></tr>
          <tr><td><code>/</code></td><td><code>DashboardPage.jsx</code></td><td>Protected</td><td>Onboarding card or KPI summary, top 5 matches &amp; recent apps</td></tr>
          <tr><td><code>/internships</code></td><td><code>InternshipsPage.jsx</code></td><td>Protected</td><td>Search + 5-way filter directory of all 14 listings</td></tr>
          <tr><td><code>/internships/:id</code></td><td><code>InternshipDetailPage.jsx</code></td><td>Protected</td><td>2-column role details, Apply CTA &amp; live score breakdown</td></tr>
          <tr><td><code>/matches</code></td><td><code>MatchesPage.jsx</code></td><td>Protected</td><td>Ranked match cards with minimum-score dropdown</td></tr>
          <tr><td><code>/applications</code></td><td><code>ApplicationsPage.jsx</code></td><td>Protected</td><td>Editable status selector, notes, external link &amp; delete</td></tr>
          <tr><td><code>/saved</code></td><td><code>SavedPage.jsx</code></td><td>Protected</td><td>Bookmarked roles list with instant remove toggle</td></tr>
          <tr><td><code>/profile</code></td><td><code>ProfilePage.jsx</code></td><td>Protected</td><td>9-section weighted form, tag inputs, projects &amp; resume upload</td></tr>
        </tbody>
      </table>

      <h2 class="chapter-title" style="margin-top:22px;"><span class="ch-num">Ch. 6</span> Dataset Specification (14 Internships)</h2>
      <table>
        <thead>
          <tr><th>#</th><th>Title</th><th>Company</th><th>Location</th><th>Mode</th><th>Domain</th><th>Edu.</th><th>Required Skills</th></tr>
        </thead>
        <tbody>
          ${datasetRowsHtml}
        </tbody>
      </table>
    </section>

    <!-- CHAPTER 7, 8 & 9 -->
    <section class="page-break">
      <h2 class="chapter-title"><span class="ch-num">Ch. 7</span> Testing &amp; Verification</h2>
      <table>
        <thead>
          <tr><th>ID</th><th>Test Scenario</th><th>Expected Outcome</th><th>Status</th></tr>
        </thead>
        <tbody>
          <tr><td>TC-01</td><td>Production build (<code>npm.cmd run build</code>)</td><td>1601 modules transformed, 0 errors (<code>dist/</code> built cleanly)</td><td><strong>Pass</strong></td></tr>
          <tr><td>TC-02</td><td>Unauthenticated visit to <code>/</code></td><td>Redirects cleanly to <code>/login?returnTo=%2F&amp;from_url=%2F</code></td><td><strong>Pass</strong></td></tr>
          <tr><td>TC-03</td><td>Empty-profile Dashboard &amp; Matches</td><td>Shows “Start with your profile” CTA linking to <code>/profile</code></td><td><strong>Pass</strong></td></tr>
          <tr><td>TC-04</td><td>Weighted match scoring accuracy</td><td>Skills 50 + Edu 20 + Interests 20 + Location 10 = exact 0–100% total</td><td><strong>Pass</strong></td></tr>
          <tr><td>TC-05</td><td><code>Any level</code> / <code>Any field</code> handling</td><td>Content Marketing &amp; UI/UX roles grant full education points</td><td><strong>Pass</strong></td></tr>
          <tr><td>TC-06</td><td>Search &amp; 5-way filtering</td><td>Filters combine with AND logic; Clear filters restores all 14 rows</td><td><strong>Pass</strong></td></tr>
          <tr><td>TC-07</td><td>Bookmark toggle &amp; Saved sync</td><td>Persists instantly across <code>/internships</code>, <code>/saved</code> &amp; reload</td><td><strong>Pass</strong></td></tr>
          <tr><td>TC-08</td><td>Apply click auto-tracking</td><td>Opens external employer tab and adds entry in <code>/applications</code></td><td><strong>Pass</strong></td></tr>
          <tr><td>TC-09</td><td>Application status &amp; inline notes</td><td>Dropdown updates &amp; notes persist in <code>localStorage</code></td><td><strong>Pass</strong></td></tr>
          <tr><td>TC-10</td><td>Dynamic Projects &amp; Resume upload</td><td>Adds/removes project rows and stores resume metadata chip</td><td><strong>Pass</strong></td></tr>
        </tbody>
      </table>

      <h2 class="chapter-title" style="margin-top:22px;"><span class="ch-num">Ch. 8</span> Running Locally &amp; Uploading to GitHub</h2>
      <div class="callout">
        <strong>Local Development Commands (Windows PowerShell):</strong><br/>
        <code>npm.cmd install</code> &nbsp;→&nbsp; <code>npm.cmd run dev</code> &nbsp;→&nbsp; <code>npm.cmd run build</code>
      </div>
      <p><strong>Option A — Upload via Git CLI (requires Git for Windows):</strong></p>
      <pre><code>git init
git add .
git commit -m "Initial commit: InternMatch web application"
git branch -M main
git remote add origin https://github.com/&lt;your-username&gt;/intern-match-pro.git
git push -u origin main</code></pre>
      <p><strong>Option B — Direct Browser Upload (No Git install required):</strong> Create a new repository on GitHub, click <strong>Add file → Upload files</strong>, and upload everything inside <code>intern-match-pro/</code> <em>except</em> <code>node_modules/</code> and <code>dist/</code>.</p>

      <h2 class="chapter-title" style="margin-top:22px;"><span class="ch-num">Ch. 9</span> Conclusion &amp; Future Scope</h2>
      <p>
        <strong>InternMatch</strong> delivers an explainable, student-first internship discovery and tracking workflow.
        By replacing black-box rankings with transparent 50/20/20/10 scoring, highlighting exact skill gaps, and
        integrating bookmarking with automatic application tracking, students make faster and better-informed career decisions.
      </p>
      <ul>
        <li><strong>Backend &amp; Database:</strong> Connect PostgreSQL/Supabase/Firebase for multi-device sync, hashed auth, and signed cloud resume URLs.</li>
        <li><strong>Resume Parsing:</strong> Auto-extract technical and soft skills directly from uploaded PDF resumes.</li>
        <li><strong>Recruiter Portal:</strong> Allow verified companies to publish, edit, and review applications live.</li>
        <li><strong>Reminders &amp; Analytics:</strong> Add interview deadline alerts and skill-gap trend charts.</li>
      </ul>
    </section>

    <!-- APPENDIX A: FULL VERBATIM SOURCE CODE -->
    <section class="page-break">
      <h2 class="chapter-title"><span class="ch-num">App. A</span> Annotated Core Source Code</h2>
      <p style="margin-bottom:14px;">
        Every listing below is embedded verbatim from the live project repository so reviewers and judges can inspect
        and verify the exact implementation directly from the bound document.
      </p>
      ${codeAppendixHtml}
    </section>

    <!-- APPENDIX B: STAGE PRESENTATION & JUDGES Q&A -->
    <section class="page-break">
      <h2 class="chapter-title"><span class="ch-num">App. B</span> Stage Pitch &amp; Judges Q&amp;A</h2>

      <h3>B.1 4-Minute Stage Presentation Outline</h3>
      <ol>
        <li><strong>Problem Hook (0:00–0:30):</strong> Traditional job boards show unranked listings, hide <em>why</em> a role matches, and scatter tracking across spreadsheets.</li>
        <li><strong>Solution (0:30–1:15):</strong> InternMatch scores every role deterministically: <strong>Skills 50% · Education 20% · Interests 20% · Location 10%</strong>, using experience/projects/certs strictly as tie-breakers.</li>
        <li><strong>Live Demo (1:15–2:45):</strong> Sign in → empty Dashboard → fill Profile (<code>Bachelor's CS</code>, <code>Python</code>, <code>Linux</code>, <code>Network Security</code>, <code>Cybersecurity</code>, <code>Bengaluru</code>) → Save → show top match &amp; skill gaps → filter &amp; bookmark → open Detail → click <strong>Apply</strong> → update status to <code>Interview</code>.</li>
        <li><strong>Architecture (2:45–3:30):</strong> React 18 + Vite + Tailwind CSS + React Router v6 + Context/<code>localStorage</code>.</li>
        <li><strong>Closing (3:30–4:00):</strong> Highlight transparency, actionable skill-gap learning, and zero-clutter UX.</li>
      </ol>

      <h3>B.2 Top Judges Questions &amp; Crisp Answers</h3>
      <div class="qa-item">
        <p class="qa-q">Q1. Why fixed weighted scoring instead of a black-box AI model?</p>
        <p class="qa-a">Transparency and trust. Students can see exactly why they earned 72% (e.g., missing Docker and AWS) and act on it. Fixed weights are deterministic, auditable, and free of cold-start bias.</p>
      </div>
      <div class="qa-item">
        <p class="qa-q">Q2. What is the time complexity of the matching engine?</p>
        <p class="qa-a">O(N × (S<sub>u</sub> + S<sub>r</sub>)), where N is listing count, S<sub>u</sub> is student skills, and S<sub>r</sub> is required skills per role. It executes in under 1 ms for our catalog and scales smoothly to thousands of listings.</p>
      </div>
      <div class="qa-item">
        <p class="qa-q">Q3. How do Experience, Projects, and Certifications affect the score?</p>
        <p class="qa-a">They never change the 50/20/20/10 weights. They produce a separate tie-breaker integer (Experience +2, up to 3 Projects +1 each, up to 2 Certifications +1 each) used only when two internships tie on total score.</p>
      </div>
      <div class="qa-item">
        <p class="qa-q">Q4. Why localStorage instead of a live database right now?</p>
        <p class="qa-a">For reliable, zero-latency offline/stage demos without external service failures. Because all persistence is isolated inside <code>AppContext.jsx</code>, the same methods plug directly into PostgreSQL/Supabase/Firebase REST endpoints in production.</p>
      </div>
      <div class="qa-item">
        <p class="qa-q">Q5. How do you prevent unfair scoring for open-degree roles?</p>
        <p class="qa-a">Roles specifying <code>"Any level"</code> or <code>"Any field"</code> (like Content Marketing Intern and UI/UX Design Intern) receive full education sub-scores automatically in <code>src/utils/matching.js</code>.</p>
      </div>
      <div class="qa-item">
        <p class="qa-q">Q6. How is accessibility handled across the UI?</p>
        <p class="qa-a">Semantic HTML landmarks, explicit <code>aria-label</code> and <code>aria-pressed</code> states on controls, keyboard-driven chip inputs (Enter/comma/Backspace), high-contrast palette, and responsive layouts down to mobile widths.</p>
      </div>

      <div class="callout" style="margin-top:20px;">
        <strong>Spiral Binding Checklist:</strong> Fill highlighted <code>[placeholders]</code> → Open this HTML in Chrome/Edge → Click <strong>Print / Save PDF</strong> → Select <strong>A4</strong>, enable <strong>Background graphics</strong> → Print single-sided on 80 GSM paper with transparent front cover &amp; dark green/black back cover.
      </div>
    </section>

  </div>
</body>
</html>
`;

const outPath = path.join(rootDir, 'docs', 'PROJECT_DOCUMENTATION.html');
fs.writeFileSync(outPath, html, 'utf8');
console.log('Generated:', outPath, '(' + Math.round(Buffer.byteLength(html, 'utf8') / 1024) + ' KB)');
