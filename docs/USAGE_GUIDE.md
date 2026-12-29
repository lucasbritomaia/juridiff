# Juridiff — Installation & Usage Guide

> Created by **Lucas Brito Maia & Lukie Labs** ([lukie.com.br](https://lukie.com.br))

## Prerequisites

- Any modern evergreen browser (Chromium, Firefox, Safari) for the web studio.
- **Node.js 22+** to run the automated test suite (`npm test`).


## Step-by-Step Workflow

1. Open `index.html` to inspect the pre-loaded MSA v1.0 vs. Counterparty v1.1 redline or upload two `.docx`/`.txt` drafts.
2. Scroll either document pane in synchronized lockstep while reviewing flagged high-risk mutations in the right rail.
3. Click **Export Audit Report** to download a standalone HTML redline summary.

## Keyboard & Accessibility Notes

- Every interactive button, selector, and form control is reachable via `Tab` / `Shift+Tab` with a high-visibility cyan `:focus-visible` ring.
- Status readouts use `JetBrains Mono` tabular numerals to prevent layout jitter during live updates.

## Troubleshooting

- **Clipboard / Media Permissions:** Browser APIs such as `navigator.clipboard` or `getDisplayMedia` require either `http://localhost` or `https://` (`lukie.com.br`). Running `npm start` serves the workspace over `localhost` automatically.
- **Running Tests Before Modifying Core Logic:** Always execute `npm test` after updating `app.js` or `styles.css` to ensure zero regressions.
