// Batch 3 banners + inline diagrams: the five data-picked posts
import fs from "node:fs";

const OUT = "C:/Users/pharm victor/AppData/Local/Temp/opencode/banners3";
fs.mkdirSync(OUT, { recursive: true });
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

const images = {};

// 1. Highlighting while studying
images["highlighting-banner"] = frame(`
  ${kicker(80, 120, "THE COMFORT METHOD")}
  ${title(80, 182, "Highlighting while")}
  ${titleG(80, 242, "studying.")}
  ${sub(80, 292, "The marker moves. The memory doesn't.")}
  <rect x="80" y="340" rx="18" width="440" height="240" fill="#FFFFFF" opacity="0.85" stroke="${BRAND.hairline}" stroke-width="2"/>
  <g fill="#D8D2C8">
    <rect x="112" y="380" width="380" height="13" rx="6"/>
    <rect x="112" y="412" width="330" height="13" rx="6"/>
    <rect x="112" y="444" width="370" height="13" rx="6"/>
    <rect x="112" y="476" width="300" height="13" rx="6"/>
    <rect x="112" y="508" width="350" height="13" rx="6"/>
  </g>
  <rect x="104" y="372" rx="7" width="290" height="22" fill="${BRAND.amber}" opacity="0.35"/>
  <rect x="104" y="436" rx="7" width="250" height="22" fill="${BRAND.gold}" opacity="0.4"/>
  <rect x="104" y="500" rx="7" width="200" height="22" fill="${BRAND.amber}" opacity="0.3"/>
  <path d="M 550 460 L 600 460" stroke="url(#amber)" stroke-width="8" stroke-linecap="round"/>
  <path d="M 588 444 L 608 460 L 588 476" fill="none" stroke="${BRAND.amber}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
  <rect x="630" y="360" rx="18" width="400" height="200" fill="#FFFFFF" stroke="${BRAND.gold}" stroke-width="3"/>
  <text x="660" y="420" font-family="Georgia, serif" font-size="22" font-weight="700" fill="${BRAND.ink}">Q: what did that</text>
  <text x="660" y="450" font-family="Georgia, serif" font-size="22" font-weight="700" fill="${BRAND.ink}">paragraph say?</text>
  <text x="660" y="505" font-family="Georgia, serif" font-size="21" fill="${BRAND.soft}">A: no idea. it's yellow.</text>
`);

// 2. Spaced repetition
images["spaced-repetition-banner"] = frame(`
  ${kicker(80, 120, "THE SCHEDULE, NOT THE GRIND")}
  ${title(80, 182, "Spaced repetition:")}
  ${titleG(80, 242, "forget on purpose.")}
  ${sub(80, 292, "The gap between reviews is where memory grows.")}
  <line x1="90" y1="540" x2="1120" y2="540" stroke="${BRAND.axis}" stroke-width="3"/>
  <line x1="90" y1="340" x2="90" y2="540" stroke="${BRAND.axis}" stroke-width="3"/>
  <path d="M 120 370 C 180 450 200 480 250 500 C 270 508 280 505 290 470
           C 340 520 370 530 420 520 C 440 516 450 510 460 470
           C 520 525 590 535 660 525 C 685 521 695 515 705 485
           C 780 530 880 540 980 532 C 1010 530 1020 525 1030 505"
        fill="none" stroke="${BRAND.amber}" stroke-width="6" stroke-linecap="round"/>
  <g stroke="${BRAND.hairline}" stroke-width="3" stroke-dasharray="4 8">
    <line x1="250" y1="360" x2="250" y2="540"/><line x1="420" y1="360" x2="420" y2="540"/>
    <line x1="660" y1="360" x2="660" y2="540"/><line x1="980" y1="360" x2="980" y2="540"/>
  </g>
  <g fill="${BRAND.ink}" font-family="Georgia, serif" font-size="18" text-anchor="middle">
    <text x="250" y="580">day 1</text><text x="420" y="580">day 3</text>
    <text x="660" y="580">day 7</text><text x="980" y="580">day 14</text>
  </g>
  <g fill="${BRAND.amber}">
    <circle cx="250" cy="470" r="8"/><circle cx="420" cy="470" r="8"/>
    <circle cx="660" cy="485" r="8"/><circle cx="980" cy="505" r="8"/>
  </g>
  <text x="1120" y="580" text-anchor="end" font-family="Georgia, serif" font-size="17" font-style="italic" fill="${BRAND.muted}">each review lands just before the drop</text>
`);

// 3. Turn slides into video
images["slides-to-video-banner"] = frame(`
  ${kicker(80, 120, "FROM SLIDE DECK TO LESSON")}
  ${title(80, 182, "Turn slides into video")}
  ${titleG(80, 242, "that actually teaches.")}
  ${sub(80, 292, "Not a slideshow with music. A class that draws.")}
  <g transform="rotate(-4 240 450)">
    <rect x="90" y="365" rx="14" width="250" height="170" fill="#FFFFFF" stroke="${BRAND.hairline}" stroke-width="2"/>
    <g fill="#D8D2C8">
      <rect x="118" y="400" width="180" height="11" rx="5"/><rect x="118" y="428" width="150" height="11" rx="5"/>
      <rect x="118" y="456" width="170" height="11" rx="5"/>
    </g>
  </g>
  <path d="M 370 460 L 425 460" stroke="url(#amber)" stroke-width="8" stroke-linecap="round"/>
  <path d="M 413 444 L 433 460 L 413 476" fill="none" stroke="${BRAND.amber}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
  <rect x="460" y="350" rx="20" width="620" height="240" fill="#2F3B34"/>
  <rect x="460" y="350" rx="20" width="620" height="240" fill="none" stroke="${BRAND.gold}" stroke-width="4"/>
  <path d="M 500 470 C 540 420 580 500 630 450 C 670 412 710 500 760 460" fill="none" stroke="${BRAND.gold}" stroke-width="5" stroke-linecap="round"/>
  <circle cx="630" cy="450" r="10" fill="${BRAND.amber}"/>
  <circle cx="760" cy="460" r="7" fill="#FFFFFF"/>
  <g stroke="${BRAND.amber}" stroke-width="6" stroke-linecap="round">
    <line x1="820" y1="440" x2="820" y2="490"/><line x1="845" y1="420" x2="845" y2="510"/>
    <line x1="870" y1="445" x2="870" y2="485"/><line x1="895" y1="415" x2="895" y2="515"/>
    <line x1="920" y1="435" x2="920" y2="495"/>
  </g>
  <text x="500" y="560" font-family="Georgia, serif" font-size="18" font-style="italic" fill="#E8DFD2">your deck, explained and drawn instead of read aloud</text>
`);

// 4. How to remember drug names
images["drug-names-banner"] = frame(`
  ${kicker(80, 120, "PHARMACOLOGY, SURVIVED")}
  ${title(80, 182, "How to remember")}
  ${titleG(80, 242, "drug names.")}
  ${sub(80, 292, "Suffixes first. Stories second. Cards on a schedule.")}
  <rect x="80" y="345" rx="18" width="420" height="235" fill="#FFFFFF" opacity="0.85" stroke="${BRAND.hairline}" stroke-width="2"/>
  <g fill="#D8D2C8">
    <rect x="112" y="382" width="330" height="11" rx="5"/><rect x="112" y="410" width="300" height="11" rx="5"/>
    <rect x="112" y="438" width="345" height="11" rx="5"/><rect x="112" y="466" width="280" height="11" rx="5"/>
    <rect x="112" y="494" width="320" height="11" rx="5"/>
  </g>
  <rect x="108" y="376" rx="6" width="210" height="18" fill="${BRAND.amber}" opacity="0.35"/>
  <rect x="108" y="432" rx="6" width="180" height="18" fill="${BRAND.gold}" opacity="0.4"/>
  <rect x="108" y="488" rx="6" width="150" height="18" fill="${BRAND.amber}" opacity="0.3"/>
  <path d="M 530 460 L 575 460" stroke="url(#amber)" stroke-width="8" stroke-linecap="round"/>
  <path d="M 563 444 L 583 460 L 563 476" fill="none" stroke="${BRAND.amber}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
  <g font-family="Georgia, serif" font-size="24" font-weight="700" text-anchor="middle">
    <rect x="610" y="355" rx="26" width="180" height="62" fill="#FFFFFF" stroke="${BRAND.gold}" stroke-width="3"/>
    <text x="700" y="395" fill="${BRAND.amber}">-olol</text>
    <rect x="820" y="355" rx="26" width="180" height="62" fill="#FFFFFF" stroke="${BRAND.hairline}" stroke-width="2"/>
    <text x="910" y="395" fill="${BRAND.brown}">-pril</text>
    <rect x="1030" y="355" rx="26" width="150" height="62" fill="#FFFFFF" stroke="${BRAND.hairline}" stroke-width="2"/>
    <text x="1105" y="395" fill="${BRAND.brown}">-statin</text>
    <rect x="610" y="445" rx="26" width="240" height="62" fill="#FFFFFF" stroke="${BRAND.hairline}" stroke-width="2"/>
    <text x="730" y="485" fill="${BRAND.brown}">-mycin</text>
    <rect x="880" y="445" rx="26" width="180" height="62" fill="#FFFFFF" stroke="${BRAND.hairline}" stroke-width="2"/>
    <text x="970" y="485" fill="${BRAND.brown}">-cillin</text>
    <rect x="1090" y="445" rx="26" width="90" height="62" fill="#FFFFFF" stroke="${BRAND.gold}" stroke-width="3"/>
    <text x="1135" y="485" fill="${BRAND.amber}">-pam</text>
  </g>
  <text x="610" y="560" font-family="Georgia, serif" font-size="18" font-style="italic" fill="${BRAND.soft}">the class ending is a free memory hook. use it.</text>
`);

// 5. How to explain a concept
images["explain-concept-banner"] = frame(`
  ${kicker(80, 120, "THE EXPLAIN-BACK TEST")}
  ${title(80, 182, "How to explain")}
  ${titleG(80, 242, "a concept.")}
  ${sub(80, 292, "Define it. Show it. Then make them say it back.")}
  <rect x="80" y="345" rx="28" width="470" height="200" fill="#FFFFFF" opacity="0.85" stroke="${BRAND.hairline}" stroke-width="2"/>
  <path d="M 130 545 L 160 590 L 210 545 Z" fill="#FFFFFF" stroke="${BRAND.hairline}" stroke-width="2"/>
  <text x="110" y="410" font-family="Georgia, serif" font-size="21" fill="${BRAND.soft}">"it works like a lock</text>
  <text x="110" y="444" font-family="Georgia, serif" font-size="21" fill="${BRAND.soft}">and a key: only the right</text>
  <text x="110" y="478" font-family="Georgia, serif" font-size="21" fill="${BRAND.soft}">shape opens it."</text>
  <path d="M 570 460 L 620 460" stroke="url(#amber)" stroke-width="8" stroke-linecap="round"/>
  <path d="M 608 444 L 628 460 L 608 476" fill="none" stroke="${BRAND.amber}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
  <rect x="650" y="345" rx="28" width="470" height="200" fill="#FFFFFF" stroke="${BRAND.gold}" stroke-width="3"/>
  <circle cx="720" cy="420" r="26" fill="none" stroke="${BRAND.amber}" stroke-width="5"/>
  <path d="M 746 420 L 820 420" stroke="${BRAND.amber}" stroke-width="5" stroke-linecap="round"/>
  <path d="M 808 408 L 824 420 L 808 432" fill="none" stroke="${BRAND.amber}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
  <rect x="824" y="398" rx="8" width="44" height="44" fill="none" stroke="${BRAND.gold}" stroke-width="5"/>
  <text x="700" y="500" font-family="Georgia, serif" font-size="20" font-style="italic" fill="${BRAND.soft}">then they draw it back, and you see</text>
  <text x="700" y="526" font-family="Georgia, serif" font-size="20" font-style="italic" fill="${BRAND.soft}">exactly where the idea leaked.</text>
`);

// Inline diagram 1: a real review week
images["spaced-repetition-week-diagram"] = frame(`
  ${kicker(80, 110, "THE WEEK, PLANNED")}
  ${title(80, 168, "A real review week", 46)}
  <text x="80" y="212" font-family="Georgia, serif" font-size="20" font-style="italic" fill="${BRAND.soft}">Ten minutes a day. The topic stays alive.</text>
  <g font-family="Georgia, serif">
    <rect x="80" y="260" rx="16" width="245" height="260" fill="#FFFFFF" opacity="0.9" stroke="${BRAND.hairline}" stroke-width="2"/>
    <text x="105" y="305" font-family="Segoe UI, Arial, sans-serif" font-size="15" font-weight="700" letter-spacing="2" fill="${BRAND.amber}">MONDAY</text>
    <text x="105" y="350" font-size="24" font-weight="700" fill="${BRAND.ink}">Learn it</text>
    <text x="105" y="390" font-size="17" fill="${BRAND.soft}">Read, watch, ask</text>
    <text x="105" y="416" font-size="17" fill="${BRAND.soft}">questions, build the</text>
    <text x="105" y="442" font-size="17" fill="${BRAND.soft}">idea once.</text>
    <rect x="345" y="260" rx="16" width="245" height="260" fill="#FFFFFF" opacity="0.9" stroke="${BRAND.hairline}" stroke-width="2"/>
    <text x="370" y="305" font-family="Segoe UI, Arial, sans-serif" font-size="15" font-weight="700" letter-spacing="2" fill="${BRAND.amber}">WEDNESDAY</text>
    <text x="370" y="350" font-size="24" font-weight="700" fill="${BRAND.ink}">Recall it</text>
    <text x="370" y="390" font-size="17" fill="${BRAND.soft}">Close the book.</text>
    <text x="370" y="416" font-size="17" fill="${BRAND.soft}">Write what you</text>
    <text x="370" y="442" font-size="17" fill="${BRAND.soft}">remember. Check.</text>
    <rect x="610" y="260" rx="16" width="245" height="260" fill="#FFFFFF" opacity="0.9" stroke="${BRAND.hairline}" stroke-width="2"/>
    <text x="635" y="305" font-family="Segoe UI, Arial, sans-serif" font-size="15" font-weight="700" letter-spacing="2" fill="${BRAND.amber}">SUNDAY</text>
    <text x="635" y="350" font-size="24" font-weight="700" fill="${BRAND.ink}">Recall again</text>
    <text x="635" y="390" font-size="17" fill="${BRAND.soft}">Same questions.</text>
    <text x="635" y="416" font-size="17" fill="${BRAND.soft}">Whatever fails</text>
    <text x="635" y="442" font-size="17" fill="${BRAND.soft}">gets the next slot.</text>
    <rect x="875" y="260" rx="16" width="245" height="260" fill="#FFFFFF" opacity="0.9" stroke="${BRAND.gold}" stroke-width="3"/>
    <text x="900" y="305" font-family="Segoe UI, Arial, sans-serif" font-size="15" font-weight="700" letter-spacing="2" fill="${BRAND.amber}">NEXT SUNDAY</text>
    <text x="900" y="350" font-size="24" font-weight="700" fill="${BRAND.amber}">Widen the gap</text>
    <text x="900" y="390" font-size="17" fill="${BRAND.soft}">The stuff that held</text>
    <text x="900" y="416" font-size="17" fill="${BRAND.soft}">moves to two weeks.</text>
    <text x="900" y="442" font-size="17" fill="${BRAND.soft}">The rest comes back.</text>
  </g>
  <text x="80" y="590" font-family="Georgia, serif" font-size="18" font-style="italic" fill="${BRAND.muted}">The rule: review right before you would have forgotten, not right after you learned.</text>
`);

// Inline diagram 2: the 3-slide rule
images["slides-to-video-rule-diagram"] = frame(`
  ${kicker(80, 110, "THE 3-SLIDE RULE")}
  ${title(80, 168, "What goes on each slide", 46)}
  <text x="80" y="212" font-family="Georgia, serif" font-size="20" font-style="italic" fill="${BRAND.soft}">A lesson is not a deck read aloud. It is three moves, repeated.</text>
  <g font-family="Georgia, serif">
    <rect x="80" y="260" rx="18" width="330" height="270" fill="#FFFFFF" opacity="0.9" stroke="${BRAND.hairline}" stroke-width="2"/>
    <text x="105" y="315" font-family="Segoe UI, Arial, sans-serif" font-size="54" font-weight="700" fill="${BRAND.amber}">1</text>
    <text x="105" y="370" font-size="24" font-weight="700" fill="${BRAND.ink}">One idea</text>
    <text x="105" y="410" font-size="17" fill="${BRAND.soft}">Not a chapter. One</text>
    <text x="105" y="436" font-size="17" fill="${BRAND.soft}">sentence you could</text>
    <text x="105" y="462" font-size="17" fill="${BRAND.soft}">say out loud.</text>
    <rect x="435" y="260" rx="18" width="330" height="270" fill="#FFFFFF" opacity="0.9" stroke="${BRAND.hairline}" stroke-width="2"/>
    <text x="460" y="315" font-family="Segoe UI, Arial, sans-serif" font-size="54" font-weight="700" fill="${BRAND.amber}">2</text>
    <text x="460" y="370" font-size="24" font-weight="700" fill="${BRAND.ink}">One drawing</text>
    <text x="460" y="410" font-size="17" fill="${BRAND.soft}">The process, moving</text>
    <text x="460" y="436" font-size="17" fill="${BRAND.soft}">step by step, while</text>
    <text x="460" y="462" font-size="17" fill="${BRAND.soft}">the voice explains.</text>
    <rect x="790" y="260" rx="18" width="330" height="270" fill="#FFFFFF" opacity="0.9" stroke="${BRAND.gold}" stroke-width="3"/>
    <text x="815" y="315" font-family="Segoe UI, Arial, sans-serif" font-size="54" font-weight="700" fill="${BRAND.amber}">3</text>
    <text x="815" y="370" font-size="24" font-weight="700" fill="${BRAND.ink}">One question</text>
    <text x="815" y="410" font-size="17" fill="${BRAND.soft}">Before moving on.</text>
    <text x="815" y="436" font-size="17" fill="${BRAND.soft}">If they can answer it,</text>
    <text x="815" y="462" font-size="17" fill="${BRAND.soft}">the slide did its job.</text>
  </g>
  <text x="80" y="590" font-family="Georgia, serif" font-size="18" font-style="italic" fill="${BRAND.muted}">Repeat those three moves until the topic is done. That is the whole format.</text>
`);

// Inline diagram 3: the explain-back loop
images["explain-back-loop-diagram"] = frame(`
  ${kicker(80, 110, "THE EXPLAIN-BACK LOOP")}
  ${title(80, 168, "Four moves, one test", 46)}
  <text x="80" y="212" font-family="Georgia, serif" font-size="20" font-style="italic" fill="${BRAND.soft}">You do not know it until the explanation survives contact with someone else.</text>
  <g font-family="Georgia, serif" font-size="21" fill="${BRAND.ink}">
    <rect x="80" y="280" rx="18" width="230" height="150" fill="#FFFFFF" opacity="0.9" stroke="${BRAND.hairline}" stroke-width="2"/>
    <text x="105" y="330" font-family="Segoe UI, Arial, sans-serif" font-size="14" font-weight="700" letter-spacing="2" fill="${BRAND.amber}">STEP 1</text>
    <text x="105" y="370" font-size="23" font-weight="700">Define it plainly</text>
    <text x="105" y="400" font-size="16" fill="${BRAND.soft}">No jargon. One sentence.</text>
    <rect x="355" y="280" rx="18" width="230" height="150" fill="#FFFFFF" opacity="0.9" stroke="${BRAND.hairline}" stroke-width="2"/>
    <text x="380" y="330" font-family="Segoe UI, Arial, sans-serif" font-size="14" font-weight="700" letter-spacing="2" fill="${BRAND.amber}">STEP 2</text>
    <text x="380" y="370" font-size="23" font-weight="700">Give one example</text>
    <text x="380" y="400" font-size="16" fill="${BRAND.soft}">Concrete before abstract.</text>
    <rect x="630" y="280" rx="18" width="230" height="150" fill="#FFFFFF" opacity="0.9" stroke="${BRAND.hairline}" stroke-width="2"/>
    <text x="655" y="330" font-family="Segoe UI, Arial, sans-serif" font-size="14" font-weight="700" letter-spacing="2" fill="${BRAND.amber}">STEP 3</text>
    <text x="655" y="370" font-size="23" font-weight="700">Draw the process</text>
    <text x="655" y="400" font-size="16" fill="${BRAND.soft}">Show what moves and why.</text>
    <rect x="905" y="280" rx="18" width="215" height="150" fill="#FFFFFF" opacity="0.9" stroke="${BRAND.gold}" stroke-width="3"/>
    <text x="930" y="330" font-family="Segoe UI, Arial, sans-serif" font-size="14" font-weight="700" letter-spacing="2" fill="${BRAND.amber}">STEP 4</text>
    <text x="930" y="370" font-size="23" font-weight="700" fill="${BRAND.amber}">They explain back</text>
    <text x="930" y="400" font-size="16" fill="${BRAND.soft}">Every gap is now visible.</text>
  </g>
  <path d="M 105 460 C 250 540 850 540 1040 460" fill="none" stroke="${BRAND.amber}" stroke-width="5" stroke-linecap="round" stroke-dasharray="2 12"/>
  <path d="M 1020 480 L 1044 458 L 1016 448" fill="none" stroke="${BRAND.amber}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="590" y="545" text-anchor="middle" font-family="Georgia, serif" font-size="18" font-style="italic" fill="${BRAND.soft}">What leaks in the retelling is what you actually need to study.</text>
`);

for (const [name, svg] of Object.entries(images)) {
  fs.writeFileSync(`${OUT}/${name}.svg`, svg);
  console.log(`wrote ${name}.svg`);
}
