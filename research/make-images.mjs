// EulaIQ blog image factory — generates brand-style SVG banners (1200x675)
// Rendered to JPG via headless Chrome + ffmpeg afterwards.
import fs from "node:fs";

const OUT = "C:/Users/pharm victor/AppData/Local/Temp/opencode/banners";
fs.mkdirSync(OUT, { recursive: true });

// ---------- shared brand frame ----------
const BRAND = {
  cream: "#FDF8F0",
  glowIn: "#FFFCF6",
  glowOut: "#F6ECDB",
  tint: "#F3E7D0",
  ink: "#2B2320",
  soft: "#6B5D4F",
  muted: "#8A7A66",
  gold: "#B18958",
  amber: "#D97706",
  brown: "#4A423B",
  hairline: "#E4D6BE",
  axis: "#B9A98F",
};

function frame(inner) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="675" viewBox="0 0 1200 675">
  <defs>
    <linearGradient id="amber" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="${BRAND.gold}"/>
      <stop offset="100%" stop-color="${BRAND.amber}"/>
    </linearGradient>
    <radialGradient id="glow" cx="30%" cy="35%" r="90%">
      <stop offset="0%" stop-color="${BRAND.glowIn}"/>
      <stop offset="100%" stop-color="${BRAND.glowOut}"/>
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
const emoji = (x, y, t, size = 44, font = "Segoe UI Emoji") =>
  `<text x="${x}" y="${y}" font-family="${font}" font-size="${size}">${t}</text>`;

const images = {};

// ---------- 1. active-recall-banner (A3 featured) ----------
images["active-recall-banner"] = frame(`
  ${kicker(80, 120, "THE SCIENCE OF STUDYING · PART 2")}
  ${title(80, 182, "Active Recall.")}
  ${sub(80, 232, "Test yourself before the exam tests you.")}
  <!-- two panels -->
  <rect x="80" y="290" rx="24" width="480" height="290" fill="#FFFFFF" opacity="0.75" stroke="${BRAND.hairline}" stroke-width="2"/>
  ${emoji(110, 380, "&#128214;", 46)}
  <text x="175" y="372" font-family="Georgia, serif" font-size="26" font-weight="700" fill="${BRAND.brown}">Rereading</text>
  <text x="175" y="404" font-family="Georgia, serif" font-size="19" fill="${BRAND.soft}">pushing more in</text>
  <!-- inward arrows -->
  <path d="M 130 480 L 190 480" stroke="${BRAND.brown}" stroke-width="5" stroke-linecap="round"/>
  <path d="M 184 470 L 196 480 L 184 490" fill="none" stroke="${BRAND.brown}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 400 480 L 340 480" stroke="${BRAND.brown}" stroke-width="5" stroke-linecap="round"/>
  <path d="M 346 470 L 334 480 L 346 490" fill="none" stroke="${BRAND.brown}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
  ${emoji(272, 505, "&#129504;", 60)}
  <text x="320" y="552" text-anchor="middle" font-family="Georgia, serif" font-size="17" font-style="italic" fill="${BRAND.muted}">feels easy. trains nothing.</text>

  <rect x="600" y="290" rx="24" width="480" height="290" fill="#FFFFFF" opacity="0.75" stroke="${BRAND.hairline}" stroke-width="2"/>
  ${emoji(630, 380, "&#10067;", 46)}
  <text x="695" y="372" font-family="Georgia, serif" font-size="26" font-weight="700" fill="${BRAND.amber}">Retrieval</text>
  <text x="695" y="404" font-family="Georgia, serif" font-size="19" fill="${BRAND.soft}">pulling it back out</text>
  <!-- outward arrows -->
  <path d="M 330 480 L 250 480" stroke="${BRAND.amber}" stroke-width="0"/>
  <path d="M 690 480 L 750 480" stroke="url(#amber)" stroke-width="6" stroke-linecap="round"/>
  <path d="M 744 470 L 756 480 L 744 490" fill="none" stroke="${BRAND.amber}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
  ${emoji(820, 505, "&#129504;", 60)}
  <text x="840" y="552" text-anchor="middle" font-family="Georgia, serif" font-size="17" font-style="italic" fill="${BRAND.muted}">feels hard. that's the learning.</text>
`);

// ---------- 2. active-recall-loop (A3 inline) ----------
images["active-recall-loop"] = frame(`
  ${kicker(80, 120, "THE PRACTICE LOOP")}
  ${title(80, 182, "One honest loop beats five passes of reading.")}
  <!-- circular loop, 5 nodes -->
  <circle cx="600" cy="430" r="150" fill="none" stroke="url(#amber)" stroke-width="5" stroke-dasharray="2 14" stroke-linecap="round"/>
  <g font-family="Segoe UI, Arial, sans-serif" font-size="17" font-weight="700" fill="${BRAND.ink}" text-anchor="middle">
    <circle cx="600" cy="280" r="46" fill="#FFFFFF" stroke="${BRAND.gold}" stroke-width="3"/>
    <text x="600" y="270" font-size="26">&#128214;</text>
    <text x="600" y="292" font-size="14">read</text>
    <circle cx="742" cy="430" r="46" fill="#FFFFFF" stroke="${BRAND.gold}" stroke-width="3"/>
    <text x="742" y="426" font-size="24">&#128278;</text>
    <text x="742" y="450" font-size="13">close it</text>
    <circle cx="600" cy="580" r="46" fill="#FFFFFF" stroke="${BRAND.gold}" stroke-width="3"/>
    <text x="600" y="576" font-size="24">&#128483;</text>
    <text x="600" y="600" font-size="13">explain</text>
    <circle cx="458" cy="430" r="46" fill="#FFFFFF" stroke="${BRAND.gold}" stroke-width="3"/>
    <text x="458" y="426" font-size="24">&#128269;</text>
    <text x="458" y="450" font-size="13">find gaps</text>
  </g>
  <!-- arrows on the ring -->
  <path d="M 672 300 L 692 322" stroke="${BRAND.amber}" stroke-width="6" stroke-linecap="round"/>
  <path d="M 700 520 L 680 544" stroke="${BRAND.amber}" stroke-width="6" stroke-linecap="round"/>
  <path d="M 500 544 L 480 520" stroke="${BRAND.amber}" stroke-width="6" stroke-linecap="round"/>
  <path d="M 460 320 L 480 296" stroke="${BRAND.amber}" stroke-width="6" stroke-linecap="round"/>
  ${emoji(960, 350, "&#128221;", 40)}
  <text x="870" y="420" font-family="Georgia, serif" font-size="20" font-style="italic" fill="${BRAND.soft}">the gaps you find</text>
  <text x="870" y="450" font-family="Georgia, serif" font-size="20" font-style="italic" fill="${BRAND.soft}">are the real syllabus.</text>
`);

// ---------- 3. recall-week (A2 inline) ----------
images["recall-week"] = frame(`
  ${kicker(80, 120, "A CURVE-AWARE WEEK")}
  ${title(80, 182, "Four short touchpoints. That's the whole trick.")}
  <!-- timeline -->
  <line x1="130" y1="420" x2="1070" y2="420" stroke="${BRAND.axis}" stroke-width="3" stroke-linecap="round"/>
  <g font-family="Segoe UI, Arial, sans-serif" text-anchor="middle">
    <circle cx="200" cy="420" r="13" fill="${BRAND.brown}"/>
    <text x="200" y="380" font-size="18" font-weight="700" fill="${BRAND.ink}">Monday</text>
    <text x="200" y="466" font-family="Georgia, serif" font-style="italic" font-size="16" fill="${BRAND.muted}">learn it, then</text>
    <text x="200" y="488" font-family="Georgia, serif" font-style="italic" font-size="16" fill="${BRAND.muted}">explain out loud</text>
    ${emoji(178, 330, "&#128221;", 36)}

    <circle cx="430" cy="420" r="13" fill="${BRAND.amber}"/>
    <text x="430" y="380" font-size="18" font-weight="700" fill="${BRAND.ink}">Tuesday</text>
    <text x="430" y="466" font-family="Georgia, serif" font-style="italic" font-size="16" fill="${BRAND.muted}">10 min of questions</text>
    ${emoji(408, 330, "&#10067;", 36)}

    <circle cx="660" cy="420" r="13" fill="${BRAND.amber}"/>
    <text x="660" y="380" font-size="18" font-weight="700" fill="${BRAND.ink}">Thursday</text>
    <text x="660" y="466" font-family="Georgia, serif" font-style="italic" font-size="16" fill="${BRAND.muted}">audio on the walk,</text>
    <text x="660" y="488" font-family="Georgia, serif" font-style="italic" font-size="16" fill="${BRAND.muted}">questions cold</text>
    ${emoji(638, 330, "&#127911;", 36)}

    <circle cx="890" cy="420" r="13" fill="${BRAND.amber}"/>
    <text x="890" y="380" font-size="18" font-weight="700" fill="${BRAND.ink}">Next week</text>
    <text x="890" y="466" font-family="Georgia, serif" font-style="italic" font-size="16" fill="${BRAND.muted}">one final self-test.</text>
    <text x="890" y="488" font-family="Georgia, serif" font-style="italic" font-size="16" fill="${BRAND.muted}">if you can rebuild it, it's yours</text>
    ${emoji(868, 330, "&#127919;", 36)}
  </g>
  <text x="130" y="580" font-family="Georgia, serif" font-size="19" font-style="italic" fill="${BRAND.soft}">Same material, four touchpoints, increasingly far apart.</text>
  <text x="130" y="610" font-family="Georgia, serif" font-size="19" font-style="italic" fill="${BRAND.soft}">Less total time than one six-hour cram. Just better placed.</text>
`);

// ---------- 4. illusion-banner (A1 featured) ----------
images["illusion-banner"] = frame(`
  ${kicker(80, 120, "THE SCIENCE OF STUDYING · PART 1")}
  ${title(80, 182, "Watching is not")}
  ${titleGrad(80, 242, "studying.")}
  ${sub(80, 292, "The fluency belongs to the video, not to you.")}
  <!-- video player -->
  <rect x="620" y="150" rx="20" width="480" height="300" fill="#FFFFFF" opacity="0.85" stroke="${BRAND.hairline}" stroke-width="2"/>
  <rect x="640" y="170" rx="12" width="440" height="220" fill="#F2E8D5"/>
  <circle cx="860" cy="280" r="44" fill="url(#amber)"/>
  <path d="M 848 258 L 888 280 L 848 302 Z" fill="#FFFFFF"/>
  <rect x="640" y="402" width="440" height="6" rx="3" fill="${BRAND.hairline}"/>
  <rect x="640" y="402" width="290" height="6" rx="3" fill="${BRAND.amber}"/>
  <!-- thought bubble -->
  <rect x="640" y="470" rx="16" width="220" height="52" fill="#FFFFFF" stroke="${BRAND.hairline}" stroke-width="2"/>
  <text x="750" y="503" text-anchor="middle" font-family="Georgia, serif" font-size="20" font-style="italic" fill="${BRAND.brown}">"I totally get this now" &#10003;</text>
  ${emoji(890, 512, "&#10060;", 40)}
  <text x="950" y="505" font-family="Georgia, serif" font-size="20" fill="${BRAND.brown}">the exam:</text>
  <text x="950" y="533" font-family="Georgia, serif" font-size="20" font-weight="700" fill="${BRAND.amber}">"rebuild it from nothing."</text>
`);

// ---------- 5. chatbot-banner (B1 featured) ----------
images["chatbot-banner"] = frame(`
  ${kicker(80, 120, "AI AND EDUCATION")}
  ${title(80, 182, "Beyond the")}
  ${titleGrad(80, 242, "chatbot.")}
  ${sub(80, 292, "A text box can't show you how a system moves.")}
  <!-- chat bubble with text bars -->
  <rect x="600" y="150" rx="18" width="260" height="260" fill="#FFFFFF" opacity="0.85" stroke="${BRAND.hairline}" stroke-width="2"/>
  <g fill="${BRAND.hairline}">
    <rect x="624" y="178" width="212" height="14" rx="7"/>
    <rect x="624" y="208" width="190" height="14" rx="7"/>
    <rect x="624" y="238" width="205" height="14" rx="7"/>
    <rect x="624" y="268" width="150" height="14" rx="7"/>
    <rect x="624" y="298" width="190" height="14" rx="7"/>
    <rect x="624" y="328" width="120" height="14" rx="7"/>
  </g>
  <text x="730" y="388" text-anchor="middle" font-family="Georgia, serif" font-size="17" font-style="italic" fill="${BRAND.muted}">five paragraphs, zero motion</text>
  <!-- arrow -->
  <path d="M 880 280 L 950 280" stroke="url(#amber)" stroke-width="7" stroke-linecap="round"/>
  <path d="M 942 268 L 958 280 L 942 292" fill="none" stroke="${BRAND.amber}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
  <!-- chalkboard -->
  <rect x="970" y="150" rx="18" width="200" height="260" fill="#2F3B34"/>
  <rect x="970" y="150" rx="18" width="200" height="260" fill="none" stroke="${BRAND.gold}" stroke-width="6"/>
  <path d="M 995 340 C 1030 260 1070 240 1140 200" stroke="#E8D9BC" stroke-width="4" fill="none" stroke-linecap="round"/>
  <circle cx="1070" cy="270" r="10" fill="none" stroke="#E8D9BC" stroke-width="3"/>
  <path d="M 1100 320 L 1130 290 L 1145 305" fill="none" stroke="${BRAND.amber}" stroke-width="4" stroke-linecap="round"/>
  ${emoji(1052, 392, "&#9654;&#65039;", 30)}
  <text x="1070" y="430" text-anchor="middle" font-family="Georgia, serif" font-size="17" font-style="italic" fill="${BRAND.muted}">a board you can interrupt</text>
`);

// ---------- 6. what-is-banner (What Is EulaIQ featured) ----------
images["what-is-banner"] = frame(`
  ${kicker(80, 120, "MEET THE LESSON TEACHER")}
  ${title(80, 182, "What is")}
  ${titleGrad(80, 242, "EulaIQ?")}
  ${sub(80, 292, "Your notes, turned into a live class.")}
  <!-- chalkboard with owl + geometry -->
  <rect x="600" y="140" rx="18" width="500" height="330" fill="#2F3B34" stroke="${BRAND.gold}" stroke-width="7"/>
  ${emoji(660, 230, "&#129417;", 54)}
  <path d="M 780 300 L 830 220 L 880 300 Z" fill="none" stroke="#E8D9BC" stroke-width="4" stroke-linejoin="round"/>
  <path d="M 910 300 C 940 240 1000 240 1030 300" stroke="${BRAND.amber}" stroke-width="4" fill="none" stroke-linecap="round"/>
  <line x1="770" y1="330" x2="1060" y2="330" stroke="#E8D9BC" stroke-width="3" stroke-linecap="round"/>
  <text x="850" y="370" text-anchor="middle" font-family="Georgia, serif" font-size="18" fill="#E8D9BC">upload &#8594; prompt &#8594; export</text>
  <!-- steps -->
  <g font-family="Segoe UI, Arial, sans-serif" font-size="18" fill="${BRAND.ink}">
    <text x="620" y="530">&#128194;</text>
    <text x="660" y="530" font-family="Georgia, serif" fill="${BRAND.soft}">1. Upload your notes or lecture recording</text>
    <text x="620" y="572">&#10024;</text>
    <text x="660" y="572" font-family="Georgia, serif" fill="${BRAND.soft}">2. It becomes a whiteboard-style animated class</text>
    <text x="620" y="614">&#127919;</text>
    <text x="660" y="614" font-family="Georgia, serif" fill="${BRAND.soft}">3. It stops, quizzes you, answers your questions</text>
  </g>
`);

// ---------- 7. broken-banner (The Day I Realized featured) ----------
images["broken-banner"] = frame(`
  ${kicker(80, 120, "A FOUNDER'S STORY")}
  ${title(80, 182, "The day I realized")}
  ${title(80, 242, "education was")}
  ${titleGrad(80, 302, "broken.")}
  <!-- heavy book stack with crack -->
  <rect x="680" y="180" rx="10" width="340" height="52" fill="#FFFFFF" stroke="${BRAND.hairline}" stroke-width="2"/>
  <rect x="700" y="244" rx="10" width="340" height="52" fill="#FFFFFF" stroke="${BRAND.hairline}" stroke-width="2"/>
  <rect x="660" y="308" rx="10" width="340" height="52" fill="#FFFFFF" stroke="${BRAND.hairline}" stroke-width="2"/>
  <rect x="720" y="372" rx="10" width="340" height="52" fill="#FFFFFF" stroke="${BRAND.hairline}" stroke-width="2"/>
  <text x="850" y="214" text-anchor="middle" font-family="Georgia, serif" font-size="17" fill="${BRAND.muted}">800 pages, week 1</text>
  <text x="870" y="278" text-anchor="middle" font-family="Georgia, serif" font-size="17" fill="${BRAND.muted}">800 pages, week 2</text>
  <text x="830" y="342" text-anchor="middle" font-family="Georgia, serif" font-size="17" fill="${BRAND.muted}">800 pages, week 3</text>
  <text x="890" y="406" text-anchor="middle" font-family="Georgia, serif" font-size="17" fill="${BRAND.muted}">unread, piling up</text>
  <!-- crack -->
  <path d="M 1000 170 L 972 240 L 1005 300 L 968 380" stroke="${BRAND.amber}" stroke-width="5" fill="none" stroke-linecap="round" stroke-dasharray="14 10"/>
  ${emoji(1050, 440, "&#129488;", 44)}
  <text x="700" y="480" font-family="Georgia, serif" font-size="20" font-style="italic" fill="${BRAND.soft}">Read. Cram. Forget. Repeat.</text>
  <text x="700" y="512" font-family="Georgia, serif" font-size="20" font-style="italic" fill="${BRAND.soft}">Nobody designed it to stick.</text>
`);

// ---------- 8. free-banner (Why We Made EulaIQ Free featured) ----------
images["free-banner"] = frame(`
  ${kicker(80, 120, "OUR BUSINESS MODEL")}
  ${title(80, 182, "Free,")}
  ${titleGrad(80, 242, "on purpose.")}
  ${sub(80, 292, "Every barrier between a student and progress has to go.")}
  <!-- big price tag -->
  <g transform="rotate(-8 850 340)">
    <path d="M 700 240 L 950 240 L 1000 290 L 1000 420 L 700 420 L 700 240" fill="#FFFFFF" stroke="${BRAND.gold}" stroke-width="5" stroke-linejoin="round"/>
    <circle cx="735" cy="275" r="8" fill="${BRAND.gold}"/>
    <text x="850" y="360" text-anchor="middle" font-family="Georgia, serif" font-size="120" font-weight="700" fill="url(#amber)">$0</text>
  </g>
  ${emoji(1050, 250, "&#127881;", 40)}
  <!-- checklist -->
  <g font-family="Segoe UI Emoji" font-size="24">
    <text x="700" y="500">&#10060;</text>
    <text x="700" y="545">&#10060;</text>
    <text x="700" y="590">&#10060;</text>
  </g>
  <g font-family="Georgia, serif" font-size="21" fill="${BRAND.soft}">
    <text x="745" y="500">no paywalls</text>
    <text x="745" y="545">no artificial limits</text>
    <text x="745" y="590">no "try premium for 3 days" nonsense</text>
  </g>
`);

// ---------- 9. dropout-banner (Why I Dropped Out featured) ----------
images["dropout-banner"] = frame(`
  ${kicker(80, 120, "A FOUNDER'S STORY")}
  ${title(80, 182, "The leap.")}
  ${sub(80, 232, "Pharmacy school to building the teacher I never had.")}
  <!-- cap -> builder -->
  ${emoji(640, 330, "&#127891;", 130)}
  <path d="M 820 330 L 900 330" stroke="url(#amber)" stroke-width="9" stroke-linecap="round"/>
  <path d="M 890 315 L 908 330 L 890 345" fill="none" stroke="${BRAND.amber}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
  ${emoji(960, 330, "&#128187;", 120)}
  <!-- trail under -->
  <text x="700" y="450" font-family="Georgia, serif" font-size="21" font-style="italic" fill="${BRAND.soft}">podcasts of my pharmacy notes, recorded at 1am</text>
  <text x="700" y="484" font-family="Georgia, serif" font-size="21" font-style="italic" fill="${BRAND.soft}">questions written by hand, hundreds of them</text>
  <text x="700" y="518" font-family="Georgia, serif" font-size="21" font-style="italic" fill="${BRAND.soft}">one tool to automate all of it: EulaIQ</text>
`);

// ---------- 10. built-banner (Why We Built EulaIQ featured) ----------
images["built-banner"] = frame(`
  ${kicker(80, 120, "THE MANIFESTO")}
  ${title(80, 182, "Why we built")}
  ${titleGrad(80, 242, "EulaIQ.")}
  ${sub(80, 292, "And what comes next.")}
  <!-- blueprint board: upload -> class -> outputs -->
  <rect x="600" y="150" rx="18" width="500" height="300" fill="#FFFFFF" opacity="0.85" stroke="${BRAND.hairline}" stroke-width="2"/>
  <circle cx="700" cy="300" r="52" fill="none" stroke="${BRAND.gold}" stroke-width="4"/>
  ${emoji(673, 315, "&#128194;", 46)}
  <text x="700" y="392" text-anchor="middle" font-family="Georgia, serif" font-size="17" fill="${BRAND.muted}">your material</text>
  <path d="M 760 300 L 830 300" stroke="url(#amber)" stroke-width="7" stroke-linecap="round"/>
  <path d="M 822 288 L 840 300 L 822 312" fill="none" stroke="${BRAND.amber}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
  <rect x="840" y="230" rx="14" width="220" height="140" fill="#2F3B34"/>
  <rect x="840" y="230" rx="14" width="220" height="140" fill="none" stroke="${BRAND.gold}" stroke-width="5"/>
  <path d="M 865 335 C 890 280 930 265 1035 250" stroke="#E8D9BC" stroke-width="4" fill="none" stroke-linecap="round"/>
  ${emoji(940, 300, "&#127918;", 40)}
  <text x="950" y="392" text-anchor="middle" font-family="Georgia, serif" font-size="17" fill="${BRAND.muted}">a live class</text>
  <g font-family="Segoe UI Emoji" font-size="34">
    <text x="660" y="510">&#127909;</text>
    <text x="790" y="510">&#10067;</text>
    <text x="920" y="510">&#129504;</text>
    <text x="1040" y="510">&#128218;</text>
  </g>
  <g font-family="Georgia, serif" font-size="18" fill="${BRAND.soft}" text-anchor="middle">
    <text x="677" y="556">video</text>
    <text x="807" y="556">quizzes</text>
    <text x="937" y="556">tutor</text>
    <text x="1057" y="556">library</text>
  </g>
`);

for (const [name, svg] of Object.entries(images)) {
  fs.writeFileSync(`${OUT}/${name}.svg`, svg);
  console.log(`wrote ${name}.svg`);
}
console.log("done");
