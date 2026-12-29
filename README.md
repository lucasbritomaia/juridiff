<p align="center">
  <img src="./assets/logo.svg" alt="Juridiff Logo — Created by Lucas Brito Maia & Lukie Labs" width="460" />
</p>

<h1 align="center">Juridiff</h1>

<p align="center">
  <strong>Side-by-Side Legal Contract Redline Comparator & Risk Triage Studio</strong><br/>
  Built by <strong>Lucas Brito Maia &amp; Lukie Labs</strong> •
  <a href="https://lukie.com.br">lukie.com.br</a> •
  <a href="https://github.com/lucasbritomaia">GitHub (@lucasbritomaia)</a> •
  <a href="https://www.linkedin.com/in/lucasbritomaia/">LinkedIn</a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Lukie_Labs-Project_%23010-14d4f4?style=flat-square&labelColor=090d14" alt="Lukie Labs #010" />
  <img src="https://img.shields.io/badge/License-MIT-16d39a?style=flat-square&labelColor=090d14" alt="MIT License" />
  <img src="https://img.shields.io/badge/Tests-Passing-16d39a?style=flat-square&labelColor=090d14" alt="Tests Passing" />
</p>

---

## What Juridiff Is & Why I Built It

**Juridiff** is a privacy-first, side-by-side legal contract redline comparator and automated clause risk-triage studio that parses `.docx` and plain-text drafts locally in your browser.

Anyone who negotiates B2B Master Services Agreements (MSAs), consulting contracts, or vendor DPAs eventually receives a revised `.docx` where the counterparty quietly turned off Word's Track Changes. Spotting a subtle hourly-rate change, a `Net-30` -> `Net-60` payment shift, or a broadened indemnification clause across 25 pages by eye is stressful and error-prone — yet uploading confidential client contracts to a cloud diff tool violates strict NDAs.

I engineered Juridiff to extract OpenXML `.docx` word streams locally using the browser's native `DecompressionStream`, align paragraphs via dynamic programming, and automatically highlight high-risk legal mutations.

---

## Key Advantages of Using Juridiff

- **Zero-Upload Client-Side `.DOCX` Extractor:** Unpacks ZIP local file headers and decompresses `word/document.xml` streams directly in browser memory via `DecompressionStream('deflate-raw')` — confidential agreements never touch an external server.
- **Clause-Aligned LCS Dynamic Programming Diff:** Computes word-level **Longest Common Subsequence (LCS)** diffs per aligned clause so inserting one paragraph at the top does not desynchronize the rest of the contract.
- **Automated Financial, Deadline & Liability Risk Triage:** Classifies every detected mutation into **Financial / Rate Changes**, **Timeline / Net-Payment Shifts**, **Liability & IP Clauses**, or **Standard Wording Edits** in a clickable jump rail.
- **Synchronized Dual-Pane Lockstep Scrolling:** Scroll either the baseline or counterparty draft and both panes stay visually locked together.
- **1-Click Standalone HTML Redline Audit Report:** Export a clean redline summary for stakeholders without paying for **Litera Compare** or **Draftable Legal ($25–$65/mo)**.

---

## Architecture & How It Works Under the Hood

**Core Stack:** `LCS Dynamic Programming Diff` • `Client-Side DOCX XML Extractor` • `DecompressionStream` • `Legal Risk Classifier` • `Vanilla CSS`

- Clause-aligned **Longest Common Subsequence (LCS)** word-token dynamic programming comparator preventing paragraph shifts from desynchronizing the entire document.
- Pure-browser `.docx` ZIP/OpenXML parser decompressing `word/document.xml` streams locally via `DecompressionStream('deflate-raw')` without server uploads.
- Automated **Legal Risk Triage Classifier** flagging Financial/Rate mutations, Payment/Deadline shifts, and Liability/IP clause changes in a jump-navigation sidebar.

```mermaid
flowchart LR
    DOCX["Baseline & Counterparty .DOCX / .TXT"] --> XML["Local DecompressionStream OpenXML Parser"]
    XML --> LCS["Clause-Aligned Word-Token LCS Diff Engine"]
    LCS --> RISK["Financial / Deadline / Liability Risk Triage & Audit HTML"]
```

### Typical Workflow

1. Open `index.html` to inspect the pre-loaded MSA v1.0 vs. Counterparty v1.1 redline or upload two `.docx`/`.txt` drafts.
2. Scroll either document pane in synchronized lockstep while reviewing flagged high-risk mutations in the right rail.
3. Click **Export Audit Report** to download a standalone HTML redline summary.

---

## Commercial SaaS vs. Juridiff

| Dimension | Paid Commercial SaaS (Litera Compare & Draftable Legal ($25–$65/mo)) | Juridiff (Lukie Labs) |
| :--- | :--- | :--- |
| **Cost & Quotas** | Recurring monthly per-seat subscriptions & strict usage caps | **100% Free & Open-Source (MIT License)** |
| **Data Custody & Privacy** | Mandatory cloud uploads & third-party vendor data retention | **100% Local-First Client-Side Execution (`0` Server Uploads)** |
| **Onboarding Friction** | Forced account creation, trials, and paywall gates | **Instant Execution — Clone or Open & Run** |
| **Verification & Auditability** | Closed proprietary black box | **Readable Source Code + Automated `npm test` Suite** |

---

## Quickstart & Local Setup

### Option 1 — Instant Local Run
```bash
git clone https://github.com/lucasbritomaia/juridiff.git
cd juridiff
npm start
```
Then open `http://localhost:8010` (or open `index.html` directly in any modern Chromium, Firefox, or Safari browser).

---

## Automated Quality Gate (`npm test`)

Every repository I publish at **Lukie Labs** ships with automated structural, SVG asset, DOM accessibility, and core algorithmic unit tests executed via Node's native test runner and enforced on every push through GitHub Actions (`.github/workflows/ci.yml`):

```bash
node --check app.js
npm test
```

---

## Repository Structure

```text
juridiff/
├── assets/
│   ├── logo.svg            # Bespoke Juridiff horizontal brand lockup
│   └── icon.svg            # Geometric emblem & browser favicon
├── docs/
│   ├── ARCHITECTURE.md     # Deep dive into internal algorithms & invariants
│   ├── USAGE_GUIDE.md      # Step-by-step workflow & troubleshooting guide
│   └── GITHUB_PUBLISHING.md# Release metadata & deployment checklist
├── tests/
│   └── test_suite.mjs      # Automated unit, DOM, SVG & guardrail tests
├── .github/workflows/
│   └── ci.yml              # GitHub Actions CI quality gate
├── index.html              # Semantic WCAG 2.1 AA studio interface
├── styles.css              # High-contrast aerospace-instrument design tokens
├── app.js                  # Core domain engine & UI controller
├── repo-manifest.json      # Structured project & portfolio metadata
├── package.json            # Scripts & package configuration
└── LICENSE                 # MIT License — Lucas Brito Maia & Lukie Labs
```

## Documentation

- [**Technical Architecture & Internals**](./docs/ARCHITECTURE.md)
- [**Installation & Complete Usage Guide**](./docs/USAGE_GUIDE.md)
- [**Publishing & Release Runbook**](./docs/GITHUB_PUBLISHING.md)

---

## About Me — Lucas Brito Maia

Hi! I'm **Lucas Brito Maia**, a **QA Automation Engineer (SDET) & Full-Stack Software Engineer** and the founder of [**Lukie Labs**](https://lukie.com.br).

I have **8+ years of hands-on experience** building, testing, and securing production web applications — including nearly **6 years working on-site and hybrid in California** at [**Sauce Labs**](https://saucelabs.com) (San Francisco), [**Checkr**](https://checkr.com) (San Francisco), and **San Diego State University (SDSU)**, before founding **Lukie Labs** in **Curitiba, Paraná, Brazil (`UTC-3`)**, where I build full-stack software, developer tooling, and automated quality/security pipelines in **Python, TypeScript, JavaScript, React/Next.js, FastAPI, PostgreSQL, and Playwright**.

Running B2B consulting contracts through Lukie Labs made me want a fast, zero-leak way to audit contract revisions before signing. Juridiff turns a tedious manual review into an instant deterministic diff.

**Connect with me & explore the rest of the Lukie Labs Open-Source Suite (`#001`–`#020`):**
- **Portfolio & Software Lab:** [https://lukie.com.br](https://lukie.com.br)
- **GitHub:** [https://github.com/lucasbritomaia](https://github.com/lucasbritomaia)
- **LinkedIn:** [https://www.linkedin.com/in/lucasbritomaia/](https://www.linkedin.com/in/lucasbritomaia/)

Topics: `#contract-redline` `#legaltech` `#diff-viewer` `#docx-parser` `#privacy-first` `#lukie-labs`
