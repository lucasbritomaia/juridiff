# Juridiff — Technical Architecture & Internals

> Authored by **Lucas Brito Maia & Lukie Labs** ([lukie.com.br](https://lukie.com.br))

## 1. Problem Domain & Architectural Objectives

Counterparties frequently return revised `.docx` or text agreements without Track Changes enabled, burying subtle hourly-rate cuts, Net-60 payment shifts, or unlimited indemnification clauses deep inside multi-page contracts.

When designing **Juridiff**, I prioritized three non-negotiable engineering invariants:
1. **Zero External Runtime Fragility:** Core algorithms run deterministically without depending on paid third-party APIs or brittle CDN scripts.
2. **Dual Browser & Headless Testability:** Pure domain functions in `app.js` export cleanly under CommonJS/Node (`module.exports`) when executed in test harnesses while binding seamlessly to `window` in the browser DOM.
3. **High-Contrast Aerospace Ergonomics:** Styling is built in pure Vanilla CSS (`styles.css`) using obsidian/titanium elevation layers, specular hairlines, WCAG 2.1 AA contrast ratios (`>= 4.8:1`), and tabular monospace telemetry (`JetBrains Mono`).

## 2. Core Subsystems

- Clause-aligned **Longest Common Subsequence (LCS)** word-token dynamic programming comparator preventing paragraph shifts from desynchronizing the entire document.
- Pure-browser `.docx` ZIP/OpenXML parser decompressing `word/document.xml` streams locally via `DecompressionStream('deflate-raw')` without server uploads.
- Automated **Legal Risk Triage Classifier** flagging Financial/Rate mutations, Payment/Deadline shifts, and Liability/IP clause changes in a jump-navigation sidebar.

## 3. Security, Privacy & Resilience Posture

- **Input Sanitization:** Dynamic strings rendered into HTML views are escaped against XSS injection vectors.
- **Zero Telemetry Leakage:** Client-side buffers remain inside browser memory (`ArrayBuffer` / `Uint8Array` / `Canvas` / `IndexedDB`) and are exported via ephemeral `Blob` object URLs.
- **Static Edge Portability:** Because the entire studio executes client-side, hosting on `lukie.com.br` or GitHub Pages incurs zero backend compute overhead regardless of concurrent traffic.

## 4. Verification Strategy

`tests/test_suite.mjs` validates:
- XML well-formedness of `./assets/logo.svg` and `./assets/icon.svg`.
- Presence of semantic HTML5 landmarks, unique control IDs, favicon bindings, and authorship metadata.
- Absence of forbidden visual anti-patterns and verification of core algorithmic invariants.
