// EulaIQ blog research helper — usage: node exa.mjs '<json-body>'
// Example: node exa.mjs '{"query":"what makes a blog post effective","numResults":5,"contents":{"text":{"maxCharacters":500}}}'
import fs from "node:fs";

const KEY = fs.readFileSync("C:/Users/pharm victor/Desktop/Coding/EulaIQ/EulaIQ-server/config.env", "utf8").match(/EXA_API_KEY=(\S+)/)[1];

const input = JSON.parse(await new Promise((resolve) => {
  let data = "";
  process.stdin.on("data", (c) => (data += c));
  process.stdin.on("end", () => resolve(data));
}) || "{}");
const endpoint = input.endpoint || "search";
delete input.endpoint;

const res = await fetch(`https://api.exa.ai/${endpoint}`, {
  method: "POST",
  headers: { "x-api-key": KEY, "Content-Type": "application/json" },
  body: JSON.stringify(input),
});

if (!res.ok) {
  console.error(`Exa API error ${res.status}: ${await res.text()}`);
  process.exit(1);
}
console.log(JSON.stringify(await res.json(), null, 2));
