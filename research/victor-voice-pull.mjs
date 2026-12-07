// Pull full text of Victor's real LinkedIn posts for voice study
import fs from "node:fs";

const KEY = fs.readFileSync("C:/Users/pharm victor/Desktop/Coding/EulaIQ/EulaIQ-server/config.env", "utf8").match(/EXA_API_KEY=(\S+)/)[1];

const urls = [
  "https://www.linkedin.com/posts/chukwujiobi-victor-123745250_people-never-really-use-your-app-for-what-activity-7518167104617971712-D2Pm",
  "https://www.linkedin.com/posts/chukwujiobi-victor-123745250_i-have-450000-in-cloud-credits-but-i-activity-7518568730012835841-Pnxw",
  "https://www.linkedin.com/posts/chukwujiobi-victor-123745250_i-used-to-think-longer-videos-meant-more-activity-7511326386431803392-4jPZ",
  "https://www.linkedin.com/posts/chukwujiobi-victor-123745250_i-woke-up-last-saturday-and-felt-like-doing-activity-7517801166081302528-quyq",
  "https://www.linkedin.com/posts/chukwujiobi-victor-123745250_ai-might-be-making-students-worse-at-learning-activity-7495701334990553089-Hr6m",
  "https://www.linkedin.com/posts/chukwujiobi-victor-123745250_i-won-a-750000-naira-hackathon-the-hackathon-activity-7513526905569112064-1qLV",
  "https://www.linkedin.com/posts/chukwujiobi-victor-123745250_a-few-hours-ago-my-new-cofounder-greatwisdom-activity-7498331271056502784-xs_w",
  "https://www.linkedin.com/posts/chukwujiobi-victor-123745250_we-just-built-out-whiteboard-classes-for-activity-7501238085230215168-Kh1g",
];

const res = await fetch("https://api.exa.ai/contents", {
  method: "POST",
  headers: { "x-api-key": KEY, "Content-Type": "application/json" },
  body: JSON.stringify({ ids: urls, text: { maxCharacters: 2500 } }),
});

const d = await res.json();
fs.writeFileSync("victor-posts-fulltext.json", JSON.stringify(d, null, 2));
for (const r of d.results || []) {
  console.log("=".repeat(90));
  console.log(r.title);
  console.log((r.text || "").replace(/\n{3,}/g, "\n\n"));
  console.log("");
}
