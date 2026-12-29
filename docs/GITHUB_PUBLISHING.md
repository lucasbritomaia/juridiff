# GitHub & Lukie Labs Publishing Guide — Juridiff

> Personal release runbook by **Lucas Brito Maia & Lukie Labs** ([lukie.com.br](https://lukie.com.br))

## 1. Repository Metadata

- **Repository Name:** `juridiff`
- **Portfolio Suite Index:** `#010`
- **Short GitHub Description:** `Juridiff: Side-by-Side Legal Contract Redline Comparator & Risk Triage Studio — free open-source replacement for Litera Compare & Draftable Legal ($25–$65/mo). Built by Lucas Brito Maia & Lukie Labs.`
- **Website / Homepage Field:** `https://lukie.com.br/tools/juridiff`
- **Recommended GitHub Topics:** `contract-redline`, `legaltech`, `diff-viewer`, `docx-parser`, `privacy-first`, `lukie-labs`
- **License:** MIT

## 2. Pre-Push Quality Gate

Run all syntax and unit checks from inside `010-juridiff/`:

```bash
node --check app.js
npm test
```

## 3. Initialize & Push Standalone Repository to GitHub

```bash
git init -b main
git add .
git commit -m "feat: initial release of Juridiff v1.0.0 by Lucas Brito Maia & Lukie Labs"
gh repo create juridiff --public \
  --description "Juridiff — Side-by-Side Legal Contract Redline Comparator & Risk Triage Studio. Created by Lucas Brito Maia & Lukie Labs." \
  --homepage "https://lukie.com.br/tools/juridiff" \
  --source=. --remote=origin --push
git tag -a v1.0.0 -m "Juridiff v1.0.0"
git push origin v1.0.0
```

## 4. Deploying on Lukie Labs (`lukie.com.br`)

- **Static Route (`/tools/juridiff/`):** Copy `index.html`, `styles.css`, `app.js`, and `assets/` under `/tools/juridiff/` on `lukie.com.br`. Note that the top navigation link `← Lukie Labs Hub` automatically resolves to `../index.html`.

