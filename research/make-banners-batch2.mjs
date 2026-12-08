// Batch 2 banners: the five data-picked posts
import fs from "node:fs";

const OUT = "C:/Users/pharm victor/AppData/Local/Temp/opencode/banners";
const BRAND = { tint: "#F3E7D0", ink: "#2B2320", soft: "#6B5D4F", muted: "#8A7A66", gold: "#B18958", amber: "#D97706", brown: "#4A423B", hairline: "#E4D6BE", axis: "#B9A98F" };

function frame(inner) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="675" viewBox="0 0 1200 675">
  <defs>
    <linearGradient id="amber" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="${BRAND.gold}"/><stop offset="100%" stop-color="${BRAND.amber}"/>
    </linearGradient>
    <radialGradient id="glow" cx="30%" cy="35%" r="90%">
      <stop offset="0%" stop-color="#FFFCF6"/><stop offset="100%" stop-color="#F6ECDB"/>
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
const kicker = (x, y, t) => `<text x="${x}" y="${y}" font-family="Segoe UI, Arial, sans-serif" font-size="19" font-weight="700" letter-spacing="4" fill="${BRAND.amber}">${t}</text>`;
const title = (x, y, t, s = 54) => `<text x="${x}" y="${y}" font-family="Georgia, serif" font-size="${s}" font-weight="700" fill="${BRAND.ink}">${t}</text>`;
const titleG = (x, y, t, s = 54) => `<text x="${x}" y="${y}" font-family="Georgia, serif" font-size="${s}" font-weight="700" fill="url(#amber)">${t}</text>`;
const sub = (x, y, t) => `<text x="${x}" y="${y}" font-family="Georgia, serif" font-size="21" font-style="italic" fill="${BRAND.soft}">${t}</text>`;
const emoji = (x, y, t, s = 44) => `<text x="${x}" y="${y}" font-family="Segoe UI Emoji" font-size="${s}">${t}</text>`;

const images = {};

// 1. AI tutor vs YouTube
images["ai-tutor-vs-youtube-banner"] = frame(`
  ${kicker(80, 120, "THE HONEST COMPARISON")}
  ${title(80, 182, "AI tutor vs YouTube:")}
  ${titleG(80, 242, "who actually teaches?")}
  ${sub(80, 292, "One explains beautifully. The other can be interrupted.")}
  <rect x="80" y="340" rx="20" width="440" height="240" fill="#FFFFFF" opacity="0.8" stroke="${BRAND.hairline}" stroke-width="2"/>
  ${emoji(130, 430, "&#1423170579;", 0)}
  ${emoji(120, 425, "&#128250;", 52)}
  <text x="200" y="415" font-family="Georgia, serif" font-size="24" font-weight="700" fill="${BRAND.brown}">YouTube</text>
  <text x="200" y="447" font-family="Georgia, serif" font-size="17" fill="${BRAND.soft}">gorgeous, polished,</text>
  <text x="200" y="471" font-family="Georgia, serif" font-size="17" fill="${BRAND.soft}">never yours</text>
  <text x="120" y="540" font-family="Georgia, serif" font-size="16" font-style="italic" fill="${BRAND.muted}">watches: everyone's topic, no questions asked</text>
  <rect x="600" y="340" rx="20" width="440" height="240" fill="#FFFFFF" opacity="0.8" stroke="${BRAND.gold}" stroke-width="3"/>
  ${emoji(640, 425, "&#128421;", 52)}
  <text x="720" y="415" font-family="Georgia, serif" font-size="24" font-weight="700" fill="${BRAND.amber}">AI tutor</text>
  <text x="720" y="447" font-family="Georgia, serif" font-size="17" fill="${BRAND.soft}">your notes, your pace,</text>
  <text x="720" y="471" font-family="Georgia, serif" font-size="17" fill="${BRAND.soft}">stops and quizzes you</text>
  <text x="640" y="540" font-family="Georgia, serif" font-size="16" font-style="italic" fill="${BRAND.muted}">teaches: your own material, interactively</text>
  <path d="M 540 460 L 580 460" stroke="${BRAND.axis}" stroke-width="4" stroke-linecap="round" stroke-dasharray="2 10"/>
`);

// 2. Turn notes into audio
images["notes-to-audio-banner"] = frame(`
  ${kicker(80, 120, "STUDY ON THE MOVE")}
  ${title(80, 182, "Turn notes into")}
  ${titleG(80, 242, "audio.")}
  ${sub(80, 292, "The lectures you replay on the walk to class.")}
  <rect x="100" y="350" rx="18" width="280" height="230" fill="#FFFFFF" opacity="0.85" stroke="${BRAND.hairline}" stroke-width="2"/>
  <g fill="${BRAND.hairline}">
    <rect x="130" y="385" width="220" height="12" rx="6"/><rect x="130" y="415" width="200" height="12" rx="6"/>
    <rect x="130" y="445" width="215" height="12" rx="6"/><rect x="130" y="475" width="160" height="12" rx="6"/>
    <rect x="130" y="505" width="190" height="12" rx="6"/>
  </g>
  ${emoji(355, 560, "&#128221;", 30)}
  <path d="M 400 460 L 490 460" stroke="url(#amber)" stroke-width="8" stroke-linecap="round"/>
  <path d="M 478 444 L 498 460 L 478 476" fill="none" stroke="${BRAND.amber}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
  ${emoji(530, 480, "&#127911;", 110)}
  <g stroke="url(#amber)" stroke-width="7" stroke-linecap="round" fill="none">
    <path d="M 690 470 L 690 470"/>
    <path d="M 700 445 L 700 475"/><path d="M 720 415 L 720 505"/><path d="M 740 440 L 740 480"/>
    <path d="M 760 400 L 760 520"/><path d="M 780 430 L 780 490"/><path d="M 800 455 L 800 465"/>
    <path d="M 830 440 L 830 480"/><path d="M 855 410 L 855 510"/><path d="M 880 445 L 880 475"/><path d="M 905 460 L 905 460"/>
  </g>
  <text x="700" y="580" font-family="Georgia, serif" font-size="20" font-style="italic" fill="${BRAND.soft}">hear it while walking, eating, living.</text>
`);

// 3. Notes into flashcards
images["notes-to-flashcards-banner"] = frame(`
  ${kicker(80, 120, "ACTIVE RECALL, MECHANIZED")}
  ${title(80, 182, "Notes into")}
  ${titleG(80, 242, "flashcards.")}
  ${sub(80, 292, "Cards you didn't spend your weekend writing.")}
  <rect x="100" y="350" rx="18" width="260" height="220" fill="#FFFFFF" opacity="0.85" stroke="${BRAND.hairline}" stroke-width="2"/>
  <g fill="${BRAND.hairline}">
    <rect x="128" y="385" width="205" height="11" rx="5"/><rect x="128" y="412" width="185" height="11" rx="5"/>
    <rect x="128" y="439" width="198" height="11" rx="5"/><rect x="128" y="466" width="150" height="11" rx="5"/>
    <rect x="128" y="493" width="180" height="11" rx="5"/>
  </g>
  <path d="M 380 460 L 470 460" stroke="url(#amber)" stroke-width="8" stroke-linecap="round"/>
  <path d="M 458 444 L 478 460 L 458 476" fill="none" stroke="${BRAND.amber}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
  <g transform="rotate(-7 560 440)">
    <rect x="510" y="370" rx="16" width="300" height="190" fill="#FFFFFF" stroke="${BRAND.hairline}" stroke-width="2" opacity="0.9"/>
  </g>
  <g transform="rotate(5 640 450)">
    <rect x="560" y="390" rx="16" width="300" height="190" fill="#FFFFFF" stroke="${BRAND.gold}" stroke-width="3"/>
    ${emoji(590, 470, "&#10067;", 44)}
    <text x="660" y="455" font-family="Georgia, serif" font-size="21" font-weight="700" fill="${BRAND.ink}">Q: mechanism?</text>
    <text x="660" y="505" font-family="Georgia, serif" font-size="21" fill="${BRAND.soft}">A: it binds there.</text>
    <text x="700" y="555" text-anchor="middle" font-family="Georgia, serif" font-size="15" font-style="italic" fill="${BRAND.muted}">generated from your own notes</text>
  </g>
  ${emoji(930, 420, "&#129504;", 60)}
  <text x="900" y="510" font-family="Georgia, serif" font-size="18" font-style="italic" fill="${BRAND.soft}">the pull strengthens</text>
  <text x="900" y="538" font-family="Georgia, serif" font-size="18" font-style="italic" fill="${BRAND.soft}">the memory.</text>
`);

// 4. Studying is boring
images["studying-is-boring-banner"] = frame(`
  ${kicker(80, 120, "THE FEELING, EXPLAINED")}
  ${title(80, 182, "Studying is boring:")}
  ${titleG(80, 242, "here's the real reason.")}
  ${sub(80, 292, "Spoiler: it isn't you.")}
  <rect x="80" y="340" rx="20" width="440" height="240" fill="#FFFFFF" opacity="0.75" stroke="${BRAND.hairline}" stroke-width="2"/>
  ${emoji(120, 440, "&#128214;", 52)}
  <g fill="#D8D2C8">
    <rect x="190" y="405" width="210" height="12" rx="6"/><rect x="190" y="435" width="185" height="12" rx="6"/>
    <rect x="190" y="465" width="200" height="12" rx="6"/><rect x="190" y="495" width="160" height="12" rx="6"/>
  </g>
  <text x="120" y="545" font-family="Georgia, serif" font-size="17" font-style="italic" fill="${BRAND.muted}">read. highlight. reread. zzz.</text>
  <path d="M 540 460 L 580 460" stroke="url(#amber)" stroke-width="8" stroke-linecap="round"/>
  <path d="M 568 444 L 588 460 L 568 476" fill="none" stroke="${BRAND.amber}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
  <rect x="600" y="340" rx="20" width="440" height="240" fill="#FFFFFF" opacity="0.8" stroke="${BRAND.gold}" stroke-width="3"/>
  ${emoji(640, 420, "&#128396;", 48)}
  <path d="M 700 470 C 740 400 800 380 1010 370" stroke="url(#amber)" stroke-width="5" fill="none" stroke-linecap="round"/>
  <circle cx="850" cy="415" r="8" fill="${BRAND.amber}"/>
  ${emoji(930, 460, "&#10067;", 36)}
  <text x="620" y="545" font-family="Georgia, serif" font-size="17" font-style="italic" fill="${BRAND.soft}">a class that draws, talks, and asks you questions</text>
`);

// 5. How to make educational videos
images["educational-videos-banner"] = frame(`
  ${kicker(80, 120, "FOR CREATORS AND TEACHERS")}
  ${title(80, 182, "How to make")}
  ${title(80, 242, "educational videos")}
  ${titleG(80, 302, "without an editor.")}
  <g>
    <rect x="80" y="370" rx="16" width="240" height="180" fill="#FFFFFF" opacity="0.85" stroke="${BRAND.hairline}" stroke-width="2"/>
    ${emoji(105, 440, "&#128221;", 42)}
    <text x="100" y="490" font-family="Georgia, serif" font-size="20" font-weight="700" fill="${BRAND.ink}">1. Script</text>
    <text x="100" y="515" font-family="Georgia, serif" font-size="15" fill="${BRAND.soft}">your notes, your lecture</text>
  </g>
  <path d="M 335 460 L 375 460" stroke="url(#amber)" stroke-width="7" stroke-linecap="round"/>
  <path d="M 365 446 L 383 460 L 365 474" fill="none" stroke="${BRAND.amber}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
  <g>
    <rect x="390" y="370" rx="16" width="240" height="180" fill="#FFFFFF" opacity="0.85" stroke="${BRAND.hairline}" stroke-width="2"/>
    ${emoji(415, 440, "&#127912;", 42)}
    <text x="410" y="490" font-family="Georgia, serif" font-size="20" font-weight="700" fill="${BRAND.ink}">2. Visuals</text>
    <text x="410" y="515" font-family="Georgia, serif" font-size="15" fill="${BRAND.soft}">animation, drawn live</text>
  </g>
  <path d="M 645 460 L 685 460" stroke="url(#amber)" stroke-width="7" stroke-linecap="round"/>
  <path d="M 675 446 L 693 460 L 675 474" fill="none" stroke="${BRAND.amber}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
  <g>
    <rect x="700" y="370" rx="16" width="240" height="180" fill="#FFFFFF" opacity="0.85" stroke="${BRAND.hairline}" stroke-width="2"/>
    ${emoji(725, 440, "&#127908;", 42)}
    <text x="720" y="490" font-family="Georgia, serif" font-size="20" font-weight="700" fill="${BRAND.ink}">3. Voice</text>
    <text x="720" y="515" font-family="Georgia, serif" font-size="15" fill="${BRAND.soft}">explains as it draws</text>
  </g>
  <path d="M 955 460 L 990 460" stroke="url(#amber)" stroke-width="7" stroke-linecap="round"/>
  <path d="M 980 446 L 998 460 L 980 474" fill="none" stroke="${BRAND.amber}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
  <g>
    <rect x="1000" y="370" rx="16" width="170" height="180" fill="#2F3B34"/>
    <rect x="1000" y="370" rx="16" width="170" height="180" fill="none" stroke="${BRAND.gold}" stroke-width="4"/>
    ${emoji(1055, 445, "&#127916;", 40)}
    <text x="1085" y="500" text-anchor="middle" font-family="Georgia, serif" font-size="18" font-weight="700" fill="#FFFFFF">4. Class</text>
  </g>
  <text x="80" y="610" font-family="Georgia, serif" font-size="19" font-style="italic" fill="${BRAND.soft}">The old pipeline charged 84 hours of editing per hour of video. Ours starts at your upload.</text>
`);

for (const [name, svg] of Object.entries(images)) {
  fs.writeFileSync(`${OUT}/${name}.svg`, svg);
  console.log(`wrote ${name}.svg`);
}
