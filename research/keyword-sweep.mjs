// Research sweep 2: keyword/topic demand for EulaIQ's niche — what's ranking, what questions students ask
import fs from "node:fs";

const KEY = fs.readFileSync("C:/Users/pharm victor/Desktop/Coding/EulaIQ/EulaIQ-server/config.env", "utf8").match(/EXA_API_KEY=(\S+)/)[1];
const out = [];

async function exaSearch(query, n = 5, extra = {}) {
  const res = await fetch("https://api.exa.ai/search", {
    method: "POST",
    headers: { "x-api-key": KEY, "Content-Type": "application/json" },
    body: JSON.stringify({ query, numResults: n, contents: { text: { maxCharacters: 350 } }, ...extra }),
  });
  const d = await res.json();
  for (const r of d.results || []) {
    out.push({ query, date: (r.publishedDate || "?").slice(0, 10), title: (r.title || "").slice(0, 120), url: r.url, text: (r.text || "").replace(/\s+/g, " ").slice(0, 300) });
  }
}

// Study-science queries students actually type
await exaSearch("how to study effectively for exams", 6);
await exaSearch("active recall study technique how to use it", 5);
await exaSearch("spaced repetition how to study", 5);
await exaSearch("why can't I remember what I study", 5);
await exaSearch("how to stop cramming before exams", 5);
await exaSearch("best evidence-based study techniques students", 5);
await exaSearch("do highlighters and rereading work for studying", 5);
await exaSearch("how to focus while studying distractions", 5);
await exaSearch("study techniques for medical and pharmacy students", 5);

// Visual/animated learning + creator side
await exaSearch("animated educational videos improve learning research", 6);
await exaSearch("dual coding theory visual learning", 5);
await exaSearch("how to make educational videos from lecture notes", 5);
await exaSearch("turn lecture into animated video tool", 5);
await exaSearch("why animation is better than text for teaching", 5);

// AI + product-adjacent
await exaSearch("AI study tools for students 2026", 6);
await exaSearch("AI tutor vs watching YouTube videos learning", 5);
await exaSearch("learn by teaching Feynman technique", 5);

fs.writeFileSync("keyword-sweep.json", JSON.stringify(out, null, 2));

const seen = new Set();
const uniq = out.filter((r) => (seen.has(r.url) ? false : (seen.add(r.url), true)));
const byQuery = {};
for (const r of uniq) (byQuery[r.query] ||= []).push(r);
for (const [q, rs] of Object.entries(byQuery)) {
  console.log(`\n### ${q}`);
  for (const r of rs) console.log(`  - ${r.title}\n    ${r.url}`);
}
console.log(`\nTotal unique results: ${uniq.length}`);
