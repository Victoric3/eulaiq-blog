// Research sweep 1: what makes a blog post effective/useful — sources for the framework
import fs from "node:fs";

const KEY = fs.readFileSync("C:/Users/pharm victor/Desktop/Coding/EulaIQ/EulaIQ-server/config.env", "utf8").match(/EXA_API_KEY=(\S+)/)[1];
const out = [];

async function exaSearch(query, n = 6, extra = {}) {
  const res = await fetch("https://api.exa.ai/search", {
    method: "POST",
    headers: { "x-api-key": KEY, "Content-Type": "application/json" },
    body: JSON.stringify({ query, numResults: n, contents: { text: { maxCharacters: 900 } }, ...extra }),
  });
  const d = await res.json();
  for (const r of d.results || []) {
    out.push({ query, date: (r.publishedDate || "?").slice(0, 10), title: (r.title || "").slice(0, 120), url: r.url, text: (r.text || "").replace(/\s+/g, " ") });
  }
}

await exaSearch("criteria that make a blog post effective useful high performing content rubric", 6);
await exaSearch("Google helpful content people-first guidelines self-assessment questions search ranking", 4);
await exaSearch("B2B SaaS blog content strategy SEO best practices drive signups", 6);
await exaSearch("blog post structure best practices hook introduction scannable readability 2026", 5);
await exaSearch("how to do keyword research for blog posts long-tail low competition", 6);
await exaSearch("blog post title best practices click-through rate headline", 4);
await exaSearch("edtech company blog content marketing strategy examples students educators SEO", 6);
await exaSearch("how to measure blog post success metrics KPIs organic traffic conversions", 4);
await exaSearch("E-E-A-T SEO expertise content quality ranking factors", 4);

fs.writeFileSync("framework-sweep.json", JSON.stringify(out, null, 2));

out.forEach((r, i) => {
  console.log(`${i + 1}. [${r.query.slice(0, 40)}] [${r.date}] ${r.title}`);
  console.log(`   ${r.url}`);
});
console.log(`\nTotal: ${out.length}`);
