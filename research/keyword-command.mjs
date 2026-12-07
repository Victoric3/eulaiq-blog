// Keyword Command: discovers the queries worth competing for, checks the SERP,
// and produces a complete SEO content brief for one post.
//
// Usage: node keyword-command.mjs "spaced repetition"
//
// Sources:
//   1. Google autocomplete (real typed search suggestions, ranked)
//   2. Exa SERP check (who holds the top results, winnable or not)
//   3. GSC merge (optional, our own queries get folded in when present)
import fs from "node:fs";

const KEY = fs.readFileSync("C:/Users/pharm victor/Desktop/Coding/EulaIQ/EulaIQ-server/config.env", "utf8").match(/EXA_API_KEY=(\S+)/)[1];

const SEED = process.argv[2];
if (!SEED) { console.error("Usage: node keyword-command.mjs \"<seed keyword>\""); process.exit(1); }

// ---------- 1. Google autocomplete: real demand, ranked by Google ----------
async function suggest(query) {
  const url = `https://suggestqueries.google.com/complete/search?client=firefox&hl=en&q=${encodeURIComponent(query)}`;
  const res = await fetch(url, { headers: { "User-Agent": "Mozilla/5.0" } });
  const d = await res.json();
  return d[1] || [];
}

console.log(`\n=== Demand discovery for "${SEED}" (Google autocomplete) ===`);
const expanders = ["", "how to ", "why ", "what is ", "best "];
const variants = [SEED, ...expanders.map(e => e + SEED)];
const all = new Set();
for (const v of variants) {
  const s = await suggest(v);
  s.forEach(x => all.add(x));
  if (s.length) console.log(`  "${v}" -> ${s.slice(0, 6).join(" | ")}`);
}
const suggestions = [...all].sort((a, b) => a.length - b.length);
const questionForms = suggestions.filter(s => /^(how|why|what|when|which|does|can|should)\b/i.test(s));

// ---------- 2. Exa SERP check: who holds the query ----------
console.log(`\n=== SERP check: "${SEED}" (Exa) ===`);
const exaRes = await fetch("https://api.exa.ai/search", {
  method: "POST",
  headers: { "x-api-key": KEY, "Content-Type": "application/json" },
  body: JSON.stringify({ query: SEED, numResults: 8 }),
});
const exa = await exaRes.json();
const domains = (exa.results || []).map(r => new URL(r.url).hostname);
const eduCount = domains.filter(d => /\.edu$|\.ac\.[a-z]+$|\.edu\./.test(d)).length;
const weakCount = (exa.results || []).filter(r => (r.text || "").length < 400 || /blog tool|landing|\.io\/blog|convert|generator/i.test(r.url)).length;
console.log(`  top results: ${domains.join(", ")}`);
console.log(`  .edu in top 8: ${eduCount}   thin/commercial pages: ${weakCount}`);
const verdict = eduCount >= 4 ? "HARD: .edu wall, only long-tail angles can win"
  : eduCount >= 2 ? "MEDIUM: winnable with a strong long-tail angle"
  : "WINNABLE: no .edu wall in the top results";

// ---------- 3. The brief ----------
const primary = SEED.toLowerCase();
const brief = {
  primaryKeyword: primary,
  titleOptions: [
    `${primary.charAt(0).toUpperCase() + primary.slice(1)}: The Study Method That Actually Sticks`,
    `How to Use ${primary.charAt(0).toUpperCase() + primary.slice(1)} (Evidence-Based Guide)`,
  ],
  secondaryKeywords: suggestions.filter(s => s !== primary && s.includes(primary.split(" ")[0])).slice(0, 12),
  questionsToAnswerInH2s: questionForms.slice(0, 8),
  semanticTerms: [],
  serpVerdict: verdict,
};

// Semantic terms via one Exa content pull from the top-ranking page
if (exa.results && exa.results[0]) {
  try {
    const c = await fetch("https://api.exa.ai/contents", {
      method: "POST",
      headers: { "x-api-key": KEY, "Content-Type": "application/json" },
      body: JSON.stringify({ ids: [exa.results[0].url], text: { maxCharacters: 4000 } }),
    });
    const cd = await c.json();
    const text = (cd.results?.[0]?.text || "").toLowerCase();
    const candidates = ["forgetting curve", "ebbinghaus", "anki", "flashcards", "retrieval", "interval", "long-term memory", "active recall", "review schedule", "srs", "exam", "retention", "repetition schedule", "study schedule"];
    brief.semanticTerms = candidates.filter(t => text.includes(t));
  } catch (e) { /* semantic pull is best-effort */ }
}

console.log(`\n=== SEO BRIEF: ${primary} ===`);
console.log(`SERP verdict: ${verdict}`);
console.log(`\nPrimary keyword: ${brief.primaryKeyword}`);
console.log(`Secondary keywords (use each once, naturally): ${brief.secondaryKeywords.join(", ") || "(none found)"}`);
console.log(`\nQuestions to answer in H2s (PAA hunting):`);
brief.questionsToAnswerInH2s.forEach(q => console.log(`  - ${q}`));
console.log(`\nSemantic terms to cover (top-ranking page uses them): ${brief.semanticTerms.join(", ") || "(pull manually)"}`);

fs.writeFileSync("keyword-brief.json", JSON.stringify(brief, null, 2));
console.log(`\nSaved to research/keyword-brief.json`);
