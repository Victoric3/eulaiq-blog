// EulaIQ blog image factory, batch 2 — banners + inlines for the 5-post batch
import fs from "node:fs";

const OUT = "C:/Users/pharm victor/AppData/Local/Temp/opencode/banners";
fs.mkdirSync(OUT, { recursive: true });

const BRAND = {
  tint: "#F3E7D0", ink: "#2B2320", soft: "#6B5D4F", muted: "#8A7A66",
  gold: "#B18958", amber: "#D97706", brown: "#4A423B", hairline: "#E4D6BE", axis: "#B9A98F",
};

function frame(inner) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="675" viewBox="0 0 1200 675">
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
  ${inner}
  <rect x="952" y="48" rx="21" width="200" height="42" fill="url(#amber)"/>
  <text x="1052" y="75" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="17" font-weight="700" letter-spacing="3" fill="#FFFFFF">EULAIQ BLOG</text>
</svg>`;
}

const kicker = (x, y, t) =>
  `<text x="${x}" y="${y}" font-family="Segoe UI, Arial, sans-serif" font-size="19" font-weight="700" letter-spacing="4" fill="${BRAND.amber}">${t}</text>`;
const title = (x, y, t, size = 54) =>
  `<text x="${x}" y="${y}" font-family="Georgia, serif" font-size="${size}" font-weight="700" fill="${BRAND.ink}">${t}</text>`;
const titleGrad = (x, y, t, size = 54) =>
  `<text x="${x}" y="${y}" font-family="Georgia, serif" font-size="${size}" font-weight="700" fill="url(#amber)">${t}</text>`;
const sub = (x, y, t) =>
  `<text x="${x}" y="${y}" font-family="Georgia, serif" font-size="21" font-style="italic" fill="${BRAND.soft}">${t}</text>`;
const emoji = (x, y, t, size = 44) =>
  `<text x="${x}" y="${y}" font-family="Segoe UI Emoji" font-size="${size}">${t}</text>`;

const images = {};

// ---------- 1. animated-advantage-banner (B1 featured) ----------
images["animated-advantage-banner"] = frame(`
  ${kicker(80, 120, "THE THESIS")}
  ${title(80, 182, "The animated")}
  ${titleGrad(80, 242, "advantage.")}
  ${sub(80, 292, "Some information literally cannot stand still.")}
  <!-- static vs animated panels -->
  <rect x="80" y="330" rx="20" width="480" height="250" fill="#FFFFFF" opacity="0.75" stroke="${BRAND.hairline}" stroke-width="2"/>
  ${emoji(120, 420, "&#128444;", 46)}
  <text x="190" y="408" font-family="Georgia, serif" font-size="24" font-weight="700" fill="${BRAND.brown}">Static</text>
  <text x="190" y="438" font-family="Georgia, serif" font-size="17" fill="${BRAND.soft}">a snapshot of a process</text>
  <path d="M 180 510 C 240 510 300 480 420 470" stroke="${BRAND.hairline}" stroke-width="4" fill="none" stroke-dasharray="4 8" stroke-linecap="round"/>
  <text x="320" y="548" text-anchor="middle" font-family="Georgia, serif" font-size="16" font-style="italic" fill="${BRAND.muted}">you rebuild the motion yourself</text>

  <rect x="600" y="330" rx="20" width="480" height="250" fill="#FFFFFF" opacity="0.75" stroke="${BRAND.hairline}" stroke-width="2"/>
  ${emoji(640, 420, "&#127903;", 46)}
  <text x="710" y="408" font-family="Georgia, serif" font-size="24" font-weight="700" fill="${BRAND.amber}">Animated</text>
  <text x="710" y="438" font-family="Georgia, serif" font-size="17" fill="${BRAND.soft}">the motion, drawn for you</text>
  <path d="M 700 510 C 760 510 820 480 940 470" stroke="url(#amber)" stroke-width="5" fill="none" stroke-linecap="round"/>
  <path d="M 830 500 L 860 480 L 920 472" stroke="${BRAND.amber}" stroke-width="0"/>
  <circle cx="700" cy="510" r="7" fill="${BRAND.amber}"/>
  <circle cx="820" cy="486" r="7" fill="${BRAND.amber}"/>
  <circle cx="940" cy="470" r="7" fill="${BRAND.amber}"/>
  <path d="M 928 462 L 946 468 L 934 478" fill="none" stroke="${BRAND.amber}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="840" y="548" text-anchor="middle" font-family="Georgia, serif" font-size="16" font-style="italic" fill="${BRAND.muted}">words + motion, two channels</text>
`);

// ---------- 2. dual-coding (B1 inline) ----------
images["dual-coding"] = frame(`
  ${kicker(80, 120, "DUAL CODING, IN ONE PICTURE")}
  ${title(80, 182, "Two channels in. One strong memory.", 44)}
  <!-- two input cards -->
  <rect x="100" y="250" rx="18" width="300" height="150" fill="#FFFFFF" opacity="0.85" stroke="${BRAND.hairline}" stroke-width="2"/>
  ${emoji(130, 330, "&#128172;", 44)}
  <text x="200" y="316" font-family="Georgia, serif" font-size="23" font-weight="700" fill="${BRAND.brown}">Words</text>
  <text x="200" y="348" font-family="Georgia, serif" font-size="17" fill="${BRAND.soft}">the sentence channel</text>

  <rect x="100" y="440" rx="18" width="300" height="150" fill="#FFFFFF" opacity="0.85" stroke="${BRAND.hairline}" stroke-width="2"/>
  ${emoji(130, 520, "&#128065;", 44)}
  <text x="200" y="506" font-family="Georgia, serif" font-size="23" font-weight="700" fill="${BRAND.amber}">Pictures</text>
  <text x="200" y="538" font-family="Georgia, serif" font-size="17" fill="${BRAND.soft}">the visual channel</text>

  <!-- arrows into the brain -->
  <path d="M 410 325 L 540 380" stroke="${BRAND.brown}" stroke-width="6" stroke-linecap="round"/>
  <path d="M 410 515 L 540 460" stroke="${BRAND.amber}" stroke-width="6" stroke-linecap="round"/>

  <!-- brain / memory card -->
  <circle cx="700" cy="420" r="110" fill="#FFFFFF" stroke="url(#amber)" stroke-width="6"/>
  ${emoji(650, 460, "&#129504;", 90)}
  <text x="700" y="330" text-anchor="middle" font-family="Georgia, serif" font-size="20" font-weight="700" fill="${BRAND.ink}">the concept,</text>
  <text x="700" y="358" text-anchor="middle" font-family="Georgia, serif" font-size="20" font-weight="700" fill="${BRAND.ink}">stored twice</text>

  <text x="860" y="400" font-family="Georgia, serif" font-size="20" font-style="italic" fill="${BRAND.soft}">same idea,</text>
  <text x="860" y="432" font-family="Georgia, serif" font-size="20" font-style="italic" fill="${BRAND.soft}">two roads in.</text>
  <text x="860" y="464" font-family="Georgia, serif" font-size="20" font-style="italic" fill="${BRAND.soft}">redundancy beats</text>
  <text x="860" y="496" font-family="Georgia, serif" font-size="20" font-style="italic" fill="${BRAND.soft}">a single read.</text>
`);

// ---------- 3. notes-to-video-banner (B2 featured) ----------
images["notes-to-video-banner"] = frame(`
  ${kicker(80, 120, "THE WORKFLOW")}
  ${title(80, 182, "Notes to video,")}
  ${titleGrad(80, 242, "no editing skills.")}
  ${sub(80, 292, "Upload, prompt, export. The machine does the 84 hours.")}
  <!-- three step cards -->
  <g>
    <rect x="100" y="350" rx="18" width="300" height="220" fill="#FFFFFF" opacity="0.85" stroke="${BRAND.hairline}" stroke-width="2"/>
    <circle cx="160" cy="410" r="28" fill="url(#amber)"/>
    <text x="160" y="419" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="24" font-weight="700" fill="#FFFFFF">1</text>
    ${emoji(210, 422, "&#128194;", 44)}
    <text x="140" y="500" font-family="Georgia, serif" font-size="25" font-weight="700" fill="${BRAND.ink}">Upload</text>
    <text x="140" y="534" font-family="Georgia, serif" font-size="17" fill="${BRAND.soft}">notes, slides, or the</text>
    <text x="140" y="558" font-family="Georgia, serif" font-size="17" fill="${BRAND.soft}">lecture recording itself</text>
  </g>
  <path d="M 415 460 L 465 460" stroke="url(#amber)" stroke-width="7" stroke-linecap="round"/>
  <path d="M 457 448 L 475 460 L 457 472" fill="none" stroke="${BRAND.amber}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
  <g>
    <rect x="480" y="350" rx="18" width="300" height="220" fill="#FFFFFF" opacity="0.85" stroke="${BRAND.hairline}" stroke-width="2"/>
    <circle cx="540" cy="410" r="28" fill="url(#amber)"/>
    <text x="540" y="419" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="24" font-weight="700" fill="#FFFFFF">2</text>
    ${emoji(590, 422, "&#128221;", 44)}
    <text x="520" y="500" font-family="Georgia, serif" font-size="25" font-weight="700" fill="${BRAND.ink}">Prompt</text>
    <text x="520" y="534" font-family="Georgia, serif" font-size="17" fill="${BRAND.soft}">one honest sentence</text>
    <text x="520" y="558" font-family="Georgia, serif" font-size="17" fill="${BRAND.soft}">beats a page of instructions</text>
  </g>
  <path d="M 795 460 L 845 460" stroke="url(#amber)" stroke-width="7" stroke-linecap="round"/>
  <path d="M 837 448 L 855 460 L 837 472" fill="none" stroke="${BRAND.amber}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
  <g>
    <rect x="860" y="350" rx="18" width="300" height="220" fill="#FFFFFF" opacity="0.85" stroke="${BRAND.hairline}" stroke-width="2"/>
    <circle cx="920" cy="410" r="28" fill="url(#amber)"/>
    <text x="920" y="419" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="24" font-weight="700" fill="#FFFFFF">3</text>
    ${emoji(970, 422, "&#127916;", 44)}
    <text x="900" y="500" font-family="Georgia, serif" font-size="25" font-weight="700" fill="${BRAND.ink}">Export</text>
    <text x="900" y="534" font-family="Georgia, serif" font-size="17" fill="${BRAND.soft}">a class that talks, draws,</text>
    <text x="900" y="558" font-family="Georgia, serif" font-size="17" fill="${BRAND.soft}">and quizzes you at each step</text>
  </g>
`);

// ---------- 4. prompt-card (B2 inline) ----------
images["prompt-card"] = frame(`
  ${kicker(80, 120, "A PROMPT THAT WORKS")}
  ${title(80, 182, "Steal this prompt for your first class.", 44)}
  <!-- the card -->
  <rect x="100" y="240" rx="24" width="760" height="330" fill="#FFFFFF" opacity="0.95" stroke="${BRAND.gold}" stroke-width="3"/>
  <rect x="100" y="240" rx="24" width="60" height="330" fill="url(#amber)"/>
  ${emoji(180, 320, "&#9998;&#65039;", 34)}
  <g font-family="Georgia, serif" font-size="27" fill="${BRAND.ink}">
    <text x="230" y="330">"Teach this like a first lesson.</text>
    <text x="230" y="376">Focus on how the mechanism</text>
    <text x="230" y="422">actually works, draw simply,</text>
    <text x="230" y="468">and quiz me at each step</text>
    <text x="230" y="514">before moving on."</text>
  </g>
  <!-- annotation arrows -->
  <text x="900" y="340" font-family="Georgia, serif" font-size="19" font-style="italic" fill="${BRAND.soft}">what to focus on</text>
  <path d="M 890 350 L 735 380" stroke="${BRAND.axis}" stroke-width="3" stroke-linecap="round"/>
  <text x="900" y="450" font-family="Georgia, serif" font-size="19" font-style="italic" fill="${BRAND.soft}">how to draw</text>
  <path d="M 890 460 L 735 440" stroke="${BRAND.axis}" stroke-width="3" stroke-linecap="round"/>
  <text x="900" y="555" font-family="Georgia, serif" font-size="19" font-style="italic" fill="${BRAND.soft}">make it interactive</text>
  <path d="M 890 545 L 735 500" stroke="${BRAND.axis}" stroke-width="3" stroke-linecap="round"/>
  <text x="100" y="630" font-family="Georgia, serif" font-size="19" fill="${BRAND.muted}">If the first class comes out wrong, you rewrite one sentence. Not 84 hours.</text>
`);

// ---------- 5. ai-study-tools-banner (C1 featured) ----------
images["ai-study-tools-banner"] = frame(`
  ${kicker(80, 120, "THE HONEST VERSION")}
  ${title(80, 182, "Best AI study tools,")}
  ${titleGrad(80, 242, "2026.")}
  ${sub(80, 292, "Written by people building one of them. Judge accordingly.")}
  <!-- scoreboard rows -->
  <g font-family="Georgia, serif" font-size="22" fill="${BRAND.ink}">
    <rect x="80" y="330" rx="14" width="500" height="56" fill="#FFFFFF" opacity="0.8" stroke="${BRAND.hairline}" stroke-width="2"/>
    <text x="105" y="366">NotebookLM</text>
    <text x="540" y="366" text-anchor="end" font-size="17" fill="${BRAND.muted}">answers, grounded</text>

    <rect x="80" y="398" rx="14" width="500" height="56" fill="#FFFFFF" opacity="0.8" stroke="${BRAND.hairline}" stroke-width="2"/>
    <text x="105" y="434">Quizlet</text>
    <text x="540" y="434" text-anchor="end" font-size="17" fill="${BRAND.muted}">premade decks</text>

    <rect x="80" y="466" rx="14" width="500" height="56" fill="#FFFFFF" opacity="0.8" stroke="${BRAND.hairline}" stroke-width="2"/>
    <text x="105" y="502">Anki</text>
    <text x="540" y="502" text-anchor="end" font-size="17" fill="${BRAND.muted}">spaced repetition king</text>

    <rect x="80" y="534" rx="14" width="500" height="56" fill="#FFFFFF" opacity="0.8" stroke="${BRAND.hairline}" stroke-width="2"/>
    <text x="105" y="570">ChatGPT / Gemini</text>
    <text x="540" y="570" text-anchor="end" font-size="17" fill="${BRAND.muted}">instant explanations</text>

    <rect x="80" y="602" rx="14" width="500" height="56" fill="url(#amber)" opacity="0.15" stroke="${BRAND.gold}" stroke-width="3"/>
    <text x="105" y="638" font-weight="700">EulaIQ</text>
    <text x="540" y="638" text-anchor="end" font-size="17" font-weight="700" fill="${BRAND.amber}">your material, animated</text>
  </g>
  <!-- the honest bit -->
  ${emoji(700, 400, "&#129300;", 60)}
  <text x="680" y="480" font-family="Georgia, serif" font-size="21" font-style="italic" fill="${BRAND.soft}">including where the</text>
  <text x="680" y="512" font-family="Georgia, serif" font-size="21" font-style="italic" fill="${BRAND.soft}">other tools beat us.</text>
`);

for (const [name, svg] of Object.entries(images)) {
  fs.writeFileSync(`${OUT}/${name}.svg`, svg);
  console.log(`wrote ${name}.svg`);
}
console.log("done");
