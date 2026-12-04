// Pull full text of the key framework sources
import fs from "node:fs";

const KEY = fs.readFileSync("C:/Users/pharm victor/Desktop/Coding/EulaIQ/EulaIQ-server/config.env", "utf8").match(/EXA_API_KEY=(\S+)/)[1];

const urls = [
  "https://developers.google.com/search/docs/fundamentals/creating-helpful-content",
  "https://www.tenspeed.io/blog/good-content-meaning",
  "https://www.8bitcontent.com/content-quality-assessment-framework",
  "https://www.growandconvert.com/content-marketing/saas-content-strategy/",
  "https://www.blogbowl.io/blog/format-of-a-blog-post-the-anatomy-of-high-performing-content-2025",
  "https://www.animalz.co/blog/edtech-content-marketing",
];

const res = await fetch("https://api.exa.ai/contents", {
  method: "POST",
  headers: { "x-api-key": KEY, "Content-Type": "application/json" },
  body: JSON.stringify({ ids: urls, text: { maxCharacters: 9000 } }),
});

const d = await res.json();
fs.writeFileSync("framework-fulltext.json", JSON.stringify(d, null, 2));
for (const r of d.results || []) {
  console.log("=".repeat(80));
  console.log(r.title);
  console.log(r.url);
  console.log((r.text || "").slice(0, 3500));
  console.log("");
}
