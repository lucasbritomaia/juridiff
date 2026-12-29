/**
 * Juridiff — Side-by-Side Legal Contract Redline Comparator & Risk Triage
 * Created by Lucas Brito Maia & Lukie Labs (https://lukie.com.br)
 */
(function (root) {
  "use strict";

  function tokenizeWords(text) {
    return String(text || "").match(/\S+|\s+/g) || [];
  }

  function classifyRiskCategory(snippet) {
    const s = snippet.toLowerCase();
    if (/\$|usd|brl|r\$|eur|fee|rate|interest|penalty|\d+%|\b\d{1,3}(?:,\d{3})+\b/.test(s)) {
      return { code: "FINANCIAL", label: "Financial / Rate Change", high: true, badge: "ll-tag-crimson" };
    }
    if (/\b(?:days?|months?|years?|net-\d+|hours?|deadline|notice|202\d)\b/.test(s)) {
      return { code: "DEADLINE", label: "Timeline / Payment Term", high: true, badge: "ll-tag-amber" };
    }
    if (/\b(?:indemnif|liabilit|intellectual property|ownership|exclusiv|non-compete|warranty|unlimited)\b/.test(s)) {
      return { code: "LIABILITY_IP", label: "Liability / IP Clause", high: true, badge: "ll-tag-crimson" };
    }
    return { code: "TEXT_EDIT", label: "Wording Modification", high: false, badge: "ll-tag-cyan" };
  }

  function computeContractDiff(textA, textB) {
    const parasA = String(textA || "").split(/\n\s*\n/);
    const parasB = String(textB || "").split(/\n\s*\n/);
    const maxLen = Math.max(parasA.length, parasB.length);
    const leftHtmlParts = [];
    const rightHtmlParts = [];
    const findings = [];

    const esc = (t) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

    for (let p = 0; p < maxLen; p++) {
      const a = parasA[p] || "";
      const b = parasB[p] || "";
      if (a === b) {
        leftHtmlParts.push(esc(a));
        rightHtmlParts.push(esc(b));
        continue;
      }

      const tokA = tokenizeWords(a);
      const tokB = tokenizeWords(b);
      const m = tokA.length, n = tokB.length;
      const dp = Array.from({ length: m + 1 }, () => new Uint16Array(n + 1));
      for (let i = m - 1; i >= 0; i--) {
        for (let j = n - 1; j >= 0; j--) {
          dp[i][j] = tokA[i] === tokB[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
        }
      }

      let i = 0, j = 0;
      let lOut = "", rOut = "";
      let delBuf = "", addBuf = "";
      const flushFinding = () => {
        const combined = `${delBuf} ${addBuf}`.trim();
        if (combined) {
          const cat = classifyRiskCategory(combined);
          findings.push({
            clauseIndex: p + 1,
            removed: delBuf.trim(),
            added: addBuf.trim(),
            ...cat,
          });
        }
        delBuf = "";
        addBuf = "";
      };

      while (i < m && j < n) {
        if (tokA[i] === tokB[j]) {
          if (delBuf || addBuf) flushFinding();
          lOut += esc(tokA[i]);
          rOut += esc(tokB[j]);
          i++; j++;
        } else if (dp[i + 1][j] >= dp[i][j + 1]) {
          lOut += `<span class="jd-del">${esc(tokA[i])}</span>`;
          delBuf += tokA[i];
          i++;
        } else {
          rOut += `<span class="jd-add">${esc(tokB[j])}</span>`;
          addBuf += tokB[j];
          j++;
        }
      }
      while (i < m) { lOut += `<span class="jd-del">${esc(tokA[i])}</span>`; delBuf += tokA[i++]; }
      while (j < n) { rOut += `<span class="jd-add">${esc(tokB[j])}</span>`; addBuf += tokB[j++]; }
      if (delBuf || addBuf) flushFinding();

      leftHtmlParts.push(lOut);
      rightHtmlParts.push(rOut);
    }

    return {
      leftHtml: leftHtmlParts.join("\n\n"),
      rightHtml: rightHtmlParts.join("\n\n"),
      findings,
    };
  }

  const JuridiffCore = { computeContractDiff, classifyRiskCategory };
  if (typeof module !== "undefined" && module.exports) module.exports = JuridiffCore;
  root.JuridiffCore = JuridiffCore;

  if (typeof document === "undefined") return;

  const SAMPLE_A = `1. COMPENSATION & PAYMENT TERMS
Client agrees to pay Lukie Labs Consulting an hourly engineering rate of $115 USD per hour, invoiced bi-weekly on Net-15 payment terms. Late invoices accrue 1.5% monthly interest.

2. INTELLECTUAL PROPERTY TRANSFER
All custom deliverables transfer to Client only upon full clearance of all outstanding invoices. Pre-existing open-source frameworks remain the property of Consultant.

3. LIMITATION OF LIABILITY
Consultant's aggregate liability under this Agreement shall remain capped at the total fees paid during the preceding 3 months.

4. TERMINATION NOTICE
Either party may terminate this Agreement with 14 days written notice.`;

  const SAMPLE_B = `1. COMPENSATION & PAYMENT TERMS
Client agrees to pay Lukie Labs Consulting an hourly engineering rate of $95 USD per hour, invoiced monthly on Net-60 payment terms. Late invoices accrue 0.0% monthly interest.

2. INTELLECTUAL PROPERTY TRANSFER
All custom deliverables and pre-existing background frameworks transfer immediately upon creation to Client on an exclusive basis.

3. LIMITATION OF LIABILITY
Consultant assumes unlimited indemnification and aggregate liability for indirect and consequential damages under this Agreement.

4. TERMINATION NOTICE
Client may terminate immediately without notice; Consultant must provide 45 days written notice.`;

  const srcA = document.getElementById("jd-src-a");
  const srcB = document.getElementById("jd-src-b");
  const paneL = document.getElementById("jd-pane-left");
  const paneR = document.getElementById("jd-pane-right");
  const riskEl = document.getElementById("jd-risk-sidebar");
  const countEl = document.getElementById("jd-edit-count");
  const highEl = document.getElementById("jd-high-risk");

  let lastResult = null;
  let syncingScroll = false;

  paneL.addEventListener("scroll", () => {
    if (syncingScroll) return;
    syncingScroll = true;
    paneR.scrollTop = paneL.scrollTop;
    syncingScroll = false;
  });
  paneR.addEventListener("scroll", () => {
    if (syncingScroll) return;
    syncingScroll = true;
    paneL.scrollTop = paneR.scrollTop;
    syncingScroll = false;
  });

  function runDiff() {
    lastResult = computeContractDiff(srcA.value, srcB.value);
    paneL.innerHTML = lastResult.leftHtml;
    paneR.innerHTML = lastResult.rightHtml;
    countEl.textContent = String(lastResult.findings.length);
    const highCount = lastResult.findings.filter((f) => f.high).length;
    highEl.textContent = String(highCount);

    riskEl.innerHTML = lastResult.findings.length
      ? lastResult.findings
          .map(
            (f) => `
          <div class="jd-risk-card">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.35rem;">
              <span class="ll-tag ${f.badge}">${f.label}</span>
              <span class="ll-mono" style="font-size:0.7rem; color:var(--ink-muted);">Clause #${f.clauseIndex}</span>
            </div>
            ${f.removed ? `<div style="color:hsl(352,90%,75%); font-family:var(--font-mono); font-size:0.74rem;">− ${f.removed.replace(/</g, "&lt;")}</div>` : ""}
            ${f.added ? `<div style="color:hsl(158,85%,70%); font-family:var(--font-mono); font-size:0.74rem;">+ ${f.added.replace(/</g, "&lt;")}</div>` : ""}
          </div>`
          )
          .join("")
      : `<div style="color:var(--ink-muted);">Zero differences detected—documents are identical.</div>`;
  }

  async function readUploadedDoc(file) {
    if (!file.name.toLowerCase().endsWith(".docx")) return await file.text();
    const buf = new Uint8Array(await file.arrayBuffer());
    const dv = new DataView(buf.buffer);
    let pos = 0;
    const dec = new TextDecoder();
    while (pos + 30 < buf.length && dv.getUint32(pos, true) === 0x04034b50) {
      const method = dv.getUint16(pos + 8, true);
      const compSize = dv.getUint32(pos + 18, true);
      const nameLen = dv.getUint16(pos + 26, true);
      const extraLen = dv.getUint16(pos + 28, true);
      const name = dec.decode(buf.subarray(pos + 30, pos + 30 + nameLen));
      const dataStart = pos + 30 + nameLen + extraLen;
      const slice = buf.subarray(dataStart, dataStart + compSize);
      if (name === "word/document.xml") {
        let xmlText = "";
        if (method === 0) {
          xmlText = dec.decode(slice);
        } else if (method === 8 && typeof DecompressionStream !== "undefined") {
          const ds = new DecompressionStream("deflate-raw");
          const writer = ds.writable.getWriter();
          writer.write(slice);
          writer.close();
          xmlText = await new Response(ds.readable).text();
        }
        return xmlText.replace(/<\/w:p>/g, "\n\n").replace(/<[^>]+>/g, "").trim();
      }
      pos = dataStart + compSize;
    }
    return await file.text();
  }

  document.getElementById("jd-file-a").addEventListener("change", async (e) => {
    if (e.target.files[0]) { srcA.value = await readUploadedDoc(e.target.files[0]); runDiff(); }
  });
  document.getElementById("jd-file-b").addEventListener("change", async (e) => {
    if (e.target.files[0]) { srcB.value = await readUploadedDoc(e.target.files[0]); runDiff(); }
  });

  document.getElementById("jd-export-report").addEventListener("click", () => {
    if (!lastResult) runDiff();
    const reportHtml = `<!DOCTYPE html><html><head><meta charset="utf-8"><title>Juridiff Executive Redline Audit — Lucas Brito Maia & Lukie Labs</title>
    <style>body{font-family:system-ui,sans-serif;max-width:960px;margin:2rem auto;line-height:1.6;color:#111} .jd-del{background:#fee2e2;color:#991b1b;text-decoration:line-through} .jd-add{background:#dcfce7;color:#166534;font-weight:600} pre{white-space:pre-wrap;background:#f8fafc;padding:1.2rem;border:1px solid #cbd5e1;border-radius:8px}</style></head>
    <body><h1>Juridiff Contract Redline Audit Report</h1><p>Generated locally by <strong>Juridiff (Created by Lucas Brito Maia &amp; Lukie Labs)</strong> • ${lastResult.findings.length} clause modifications detected.</p>
    <h2>Counterparty Redline Markup</h2><pre>${lastResult.rightHtml}</pre></body></html>`;
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([reportHtml], { type: "text/html;charset=utf-8" }));
    a.download = "juridiff-redline-audit.html";
    a.click();
  });

  srcA.value = SAMPLE_A;
  srcB.value = SAMPLE_B;
  srcA.addEventListener("input", runDiff);
  srcB.addEventListener("input", runDiff);
  runDiff();
})(typeof globalThis !== "undefined" ? globalThis : window);
