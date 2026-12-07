// EulaIQ blog topic discovery — Search Console first.
//
// Discovery comes FROM Search Console (real queries real people typed that touched
// our site). Exa only validates winnability afterwards, it never picks topics.
//
// Usage:
//   node gsc-discover.mjs --csv "C:\path\to\Queries-export.csv"   (manual export from GSC UI)
//   node gsc-discover.mjs --api                                   (needs GSC_SA_JSON env var or
//                                                                   research/gsc-service-account.json)
//
// Output: scored topic queue written to research/topic-queue.md
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));

// ---------------- scoring ----------------
function scoreOpportunities(rows) {
  // row: { query, clicks, impressions, ctr, position }
  const out = [];
  for (const r of rows) {
    const q = r.query, imp = r.impressions, pos = r.position, clicks = r.clicks, ctr = r.ctr;
    if (imp < 10) continue; // noise floor: under 10 impressions/month is not demand yet

    if (imp >= 20 && pos >= 4 && pos <= 15) {
      // Striking distance: Google already trusts us enough to show us page 1-2.
      // A dedicated post can own this.
      out.push({ query: q, imp, pos, clicks, tier: "STRIKING-DISTANCE", why: `position ${pos.toFixed(1)} with ${imp} impressions. We are already visible for this. A dedicated post can take it.`, priority: imp * (16 - Math.min(pos, 15)) });
    } else if (pos > 15 && imp >= 30) {
      // Hidden demand: Google shows us for it, but deep. People want this from us.
      out.push({ query: q, imp, pos, clicks, tier: "HIDDEN-DEMAND", why: `${imp} impressions but we rank at ${pos.toFixed(1)}. Google users are asking, our site is barely answering.`, priority: imp * 0.5 });
    } else if (pos <= 8 && imp >= 50 && (ctr || 0) < 0.03) {
      // CTR rework: we rank but the title/snippet loses the click.
      out.push({ query: q, imp, pos, clicks, tier: "CTR-REWORK", why: `position ${pos.toFixed(1)} but CTR ${(100 * (ctr || 0)).toFixed(1)}%. The existing page title or summary loses clicks that are already ours to lose.`, priority: imp * 0.3 });
    }
  }
  return out.sort((a, b) => b.priority - a.priority);
}

// ---------------- CSV mode (manual export) ----------------
function parseCsv(text) {
  // GSC exports use quoted CSV with possible BOM and a 3-line preamble for some exports.
  let t = text.replace(/^\uFEFF/, "");
  const lines = [];
  let cur = "", inQ = false;
  for (const ch of t) {
    if (ch === '"') { inQ = !inQ; continue; }
    if (ch === "," && !inQ) { cur += "\t"; continue; }
    if ((ch === "\n" || ch === "\r") && !inQ) { if (cur.trim() || lines.length) { lines.push(cur); cur = ""; } if (ch === "\r") {} continue; }
    cur += ch;
  }
  if (cur.trim()) lines.push(cur);
  const rows = lines.filter(l => l.includes("\t")).map(l => l.split("\t").map(c => c.trim()));

  // Find the header row (contains "Queries" or "Top queries" or "Query")
  let hIdx = rows.findIndex(r => r.some(c => /quer/i.test(c)));
  if (hIdx === -1) throw new Error("Could not find a query header row in the CSV. Expected GSC Queries export format.");
  const header = rows[hIdx];
  const col = (names) => header.findIndex(c => names.some(n => c.toLowerCase().includes(n)));
  const qi = col(["quer"]);
  const ci = col(["click"]);
  const ii = col(["impression"]);
  const ti = col(["ctr", "click rate"]);
  const pi = col(["position"]);
  if (qi === -1 || ii === -1 || pi === -1) throw new Error("CSV missing expected columns: " + header.join(" | "));

  const out = [];
  for (let i = hIdx + 1; i < rows.length; i++) {
    const r = rows[i];
    if (!r[qi] || !/^[a-z0-9]/i.test(r[qi])) continue;
    const pos = parseFloat(r[pi]);
    const imp = parseInt(r[ii], 10);
    const clicks = parseInt(r[ci] === -1 ? "0" : (r[ci] || "0"), 10);
    if (!isFinite(pos) || !isFinite(imp)) continue;
    const ctrRaw = ti >= 0 ? parseFloat(r[ti]) : 0;
    const ctr = ctrRaw > 1 ? ctrRaw / 100 : ctrRaw; // handle both 3.2% and 0.032 formats
    out.push({ query: r[qi].toLowerCase(), clicks, impressions: imp, ctr, position: pos });
  }
  return out;
}

// ---------------- API mode (service account) ----------------
async function parseJwtSa() {
  const saPath = "C:/Users/pharm victor/Desktop/Coding/Blogs/Eulaiq/research/gsc-service-account.json";
  const sa = JSON.parse(fs.readFileSync(saPath, "utf8"));
  return sa;
}

async function gscAccessToken(sa) {
  const now = Math.floor(Date.now() / 1000);
  const b64 = (o) => Buffer.from(JSON.stringify(o)).toString("base64url");
  const crypto = await import("node:crypto");
  const header = b64({ alg: "RS256", typ: "JWT" });
  const claim = b64({
    iss: sa.client_email,
    scope: "https://www.googleapis.com/auth/webmasters.readonly",
    aud: "https://oauth2.googleapis.com/token",
    iat: now,
    exp: now + 3600,
  });
  const signer = crypto.createSign("RSA-SHA256");
  signer.update(`${header}.${claim}`);
  const sig = signer.sign(sa.private_key, "base64url");
  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer", assertion: `${header}.${claim}.${sig}` }),
  });
  const d = await res.json();
  if (!res.ok) throw new Error("Token exchange failed: " + JSON.stringify(d));
  return d.access_token;
}

async function apiQuery(token, siteUrl) {
  // 3 months of query data
  const today = new Date();
  const start = new Date(today.getTime() - 92 * 86400 * 1000);
  const fmt = (d) => d.toISOString().slice(0, 10);
  const res = await fetch("https://searchconsole.googleapis.com/webmasters/v3/sites/" + encodeURIComponent(siteUrl) + "/searchAnalytics/query", {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      startDate: fmt(start), endDate: fmt(today),
      dimensions: ["query"],
      rowLimit: 1000,
    }),
  });
  const d = await res.json();
  if (!res.ok) throw new Error("GSC API failed: " + JSON.stringify(d));
  return (d.rows || []).map(r => ({
    query: (r.keys[0] || "").toLowerCase(),
    clicks: r.clicks, impressions: r.impressions, ctr: r.ctr, position: r.position,
  }));
}

// ---------------- run ----------------
const args = process.argv.slice(2);
let rows = [];
let source = "";

if (args[0] === "--api") {
  const sa = await parseJwtSa();
  const token = await gscAccessToken(sa);
  const sites = ["sc-domain:eulaiq.com", "https://blog.eulaiq.com/", "https://eulaiq.com/"];
  let lastErr = null;
  for (const s of sites) {
    try {
      rows = await apiQuery(token, s);
      source = `GSC API, property ${s}`;
      break;
    } catch (e) { lastErr = e; }
  }
  if (!rows.length) { console.error("API mode failed on all properties:", lastErr); process.exit(1); }
} else {
  const csvIdx = args.indexOf("--csv");
  if (csvIdx === -1) { console.error("Usage: node gsc-discover.mjs --api  |  node gsc-discover.mjs --csv <queries.csv>"); process.exit(1); }
  const csv = fs.readFileSync(args[csvIdx + 1], "utf8");
  rows = parseCsv(csv);
  source = `manual CSV export (${path.basename(args[csvIdx + 1])})`;
}

console.log(`Parsed ${rows.length} queries from ${source}`);
rows.sort((a, b) => b.impressions - a.impressions);
for (const r of rows) console.log(`  query: "${r.query}"  imp ${r.impressions}  clicks ${r.clicks}  pos ${r.position ? r.position.toFixed(1) : "-"}`);
const opps = scoreOpportunities(rows);

// Deduplicate similar queries (same core words)
const seen = new Set();
const uniq = opps.filter(o => {
  const k = o.query.replace(/[^a-z ]/g, "");
  if (seen.has(k)) return false;
  seen.add(k);
  return true;
});

// Write the queue
const date = new Date().toISOString().slice(0, 10);
let md = `# Topic queue (Search Console discovery)\n\nDiscovered ${date} from ${source}. ${uniq.length} opportunities found.\n\n`;
md += `The loop: Search Console discovers the topic. Exa validates whether we can win it. Only then does it become a post.\n\n`;
for (const o of uniq.slice(0, 30)) {
  md += `## [${o.tier}] ${o.query}\n\n- Impressions: ${o.imp}, Position: ${o.pos.toFixed(1)}, Clicks: ${o.clicks}\n- Why: ${o.why}\n- Next step: run the Exa SERP check on this query, then draft if winnable\n\n`;
}
fs.writeFileSync(path.join(HERE, "topic-queue.md"), md);
console.log(`Wrote research/topic-queue.md with ${Math.min(uniq.length, 30)} opportunities`);
for (const o of uniq.slice(0, 15)) console.log(`  [${o.tier}] ${o.query} (imp ${o.imp}, pos ${o.pos.toFixed(1)})`);
if (!uniq.length) console.log("  (no opportunities above threshold yet. For a new site this is normal. Keep publishing: every post grows the query surface this loop reads.)");