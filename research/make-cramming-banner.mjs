// Cramming banner — the data-picked post
import fs from "node:fs";

const OUT = "C:/Users/pharm victor/AppData/Local/Temp/opencode/banners";
const BRAND = { tint: "#F3E7D0", ink: "#2B2320", soft: "#6B5D4F", muted: "#8A7A66", gold: "#B18958", amber: "#D97706", brown: "#4A423B", hairline: "#E4D6BE", axis: "#B9A98F" };

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="675" viewBox="0 0 1200 675">
  <defs>
    <linearGradient id="amber" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="${BRAND.gold}"/>
      <stop offset="100%" stop-color="${BRAND.amber}"/>
    </linearGradient>
    <radialGradient id="glow" cx="30%" cy="35%" r="90%">
      <stop offset="0%" stop-color="#FFFCF6"/>
      <stop offset="100%" stop-color="#F6ECDB"/>
    </radialGradient>
  </defs>
  <rect width="1200" height="675" fill="url(#glow)"/>
  <circle cx="985" cy="170" r="225" fill="${BRAND.tint}" opacity="0.55"/>
  <circle cx="90" cy="620" r="150" fill="${BRAND.tint}" opacity="0.35"/>
  <circle cx="1130" cy="560" r="9" fill="${BRAND.amber}" opacity="0.25"/>
  <circle cx="1160" cy="530" r="6" fill="${BRAND.gold}" opacity="0.35"/>

  <text x="80" y="120" font-family="Segoe UI, Arial, sans-serif" font-size="19" font-weight="700" letter-spacing="4" fill="${BRAND.amber}">THE SCIENCE OF STUDYING &#183; PART 4</text>
  <text x="80" y="182" font-family="Georgia, serif" font-size="54" font-weight="700" fill="${BRAND.ink}">Cramming for an</text>
  <text x="80" y="242" font-family="Georgia, serif" font-size="54" font-weight="700" fill="url(#amber)">exam.</text>
  <text x="80" y="292" font-family="Georgia, serif" font-size="21" font-style="italic" fill="${BRAND.soft}">It works. Once. Then the bill arrives.</text>

  <!-- night-before scene: clock + collapsing memory bar -->
  <circle cx="760" cy="380" r="85" fill="#FFFFFF" opacity="0.9" stroke="${BRAND.brown}" stroke-width="5"/>
  <line x1="760" y1="380" x2="760" y2="320" stroke="${BRAND.brown}" stroke-width="6" stroke-linecap="round"/>
  <line x1="760" y1="380" x2="808" y2="398" stroke="${BRAND.amber}" stroke-width="6" stroke-linecap="round"/>
  <circle cx="760" cy="380" r="7" fill="${BRAND.brown}"/>
  <text x="705" y="505" font-family="Georgia, serif" font-size="18" font-style="italic" fill="${BRAND.muted}">2:00 AM, night before</text>

  <!-- memory bars: before vs after -->
  <g font-family="Georgia, serif" font-size="18" fill="${BRAND.soft}">
    <text x="920" y="290">recall at 9 AM</text>
    <rect x="920" y="305" rx="8" width="180" height="30" fill="url(#amber)"/>
    <rect x="920" y="365" rx="8" width="66" height="30" fill="${BRAND.hairline}"/>
    <text x="996" y="388" font-size="17" fill="${BRAND.muted}">a week later</text>
    <rect x="920" y="425" rx="8" width="26" height="30" fill="${BRAND.hairline}"/>
    <text x="956" y="448" font-size="17" fill="${BRAND.muted}">a month later</text>
  </g>
  <path d="M 880 320 C 905 330 905 380 885 440" stroke="${BRAND.axis}" stroke-width="3" fill="none" stroke-dasharray="4 7" stroke-linecap="round"/>

  <!-- the honest bit -->
  <text x="80" y="560" font-family="Segoe UI Emoji" font-size="40">&#128564;</text>
  <text x="140" y="568" font-family="Georgia, serif" font-size="20" font-style="italic" fill="${BRAND.soft}">cramming buys tomorrow's exam grade with next month's memory.</text>
  <text x="80" y="620" font-family="Georgia, serif" font-size="20" font-style="italic" fill="${BRAND.soft}">There is a way to keep the grade and the memory. That's the post.</text>

  <rect x="952" y="48" rx="21" width="200" height="42" fill="url(#amber)"/>
  <text x="1052" y="75" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="17" font-weight="700" letter-spacing="3" fill="#FFFFFF">EULAIQ BLOG</text>
</svg>`;

fs.writeFileSync(`${OUT}/cramming-banner.svg`, svg);
console.log("wrote cramming-banner.svg");
