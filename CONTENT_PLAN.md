# EulaIQ Blog — Content Plan

> Blog: https://blog.eulaiq.com · Hugo (PaperMod) on Netlify
> Tagline: "Insights on AI, Animation & Education — Stories, updates, and ideas from the team turning lectures into animated videos."
> Research backing this plan lives in `research/` (framework-sweep.json, framework-fulltext.json, keyword-sweep.json) — gathered via Exa, Dec 4 2026.

---

## 1. Where we are today (audit of all 7 live posts)

| # | Date | Title | Pillar | Notes |
|---|------|-------|--------|-------|
| 1 | Jun 7, 2025 | Why We Built EulaIQ — And What Comes Next | Founder / Vision | Product manifesto, feature roadmap |
| 2 | Jun 8, 2025 | Why I Dropped Out of Pharmacy School to Build EulaIQ | Founder story | Personal narrative |
| 3 | Jun 9, 2025 | Why We Made EulaIQ Free (Even Though It's Hard to Scale) | Philosophy | Business-model story |
| 4 | Jun 15, 2025 | The Day I Realized Education Was Broken | Origin story | The problem, from the founder's POV |
| 5 | Sep 20, 2025 | What Is EulaIQ and Why Everyone's Talking About It | Product explainer | Written in "Euladipa" voice |
| 6 | Apr 21, 2026 | Beyond the Chatbot: Why Real Learning Needs More Than Just a Text Box | AI / Education thought leadership | Tags: AI, Education, EulaIQ, Learning |
| 7 | Nov 30, 2026 | The Illusion of Learning: Why Watching Videos Isn't Studying | Learning science | Tags: AI, Education, Learning, Study Tips. Our best-formatted post: hook → science → practice → CTA "Start a Free Class", internal link to #6 |

**What the audit tells us:**

- **5 of 7 posts are "why we exist" content.** The founder story is fully told — we don't need more of it for a while.
- **Only 1 true learning-science/SEO post** (Nov 30) — and it's also our strongest format. That's the direction to double down on.
- **Zero how-to content, zero creator/educator content, zero use-case content** — even though "turning lectures into animated videos" is literally the blog's tagline. Biggest gap.
- **Posting was bursty** (4 posts in 9 days, then months of silence). From here on: a steady rhythm, alternating pillars.
- Existing tag vocabulary to stay consistent with: `AI`, `Education`, `EulaIQ`, `Learning`, `Study Tips`. New tags we'll introduce gradually: `Animation`, `How-To`, `Memory`, `Exams`, `Creators`, `Product Updates`, `Tools`.

---

## 2. The Blog Post Effectiveness Framework

*Built from Google's people-first content self-assessment, Ten Speed's content rubric, 8bitcontent's 5-factor quality framework, Grow & Convert's SaaS signup strategy, BlogBowl's post anatomy, and Animalz's 360Learning edtech-SEO case study (all in `research/`).*

**Discovery direction (Victor-corrected, 2026-12-07): topics are DISCOVERED from Search Console, never ideated first.** The loop lives in `research/gsc-discover.mjs`: Search Console queries → opportunity tiers (striking distance, hidden demand, CTR rework) → `research/topic-queue.md` → Exa validates winnability of the specific SERP → the gates below finish the job. The keyword-sweep method is for pillar-level landscape research and SERP validation only; it never starts the loop.

Every post must pass **Gate 1** (before we pick it) and **Gate 2** (while writing it). **Gate 3** is the checklist after publishing.

### Gate 1 — Topic criteria (does this post deserve to exist?)

| # | Criterion | The question we ask | Evidence it's real |
|---|-----------|--------------------|--------------------|
| 1 | **Demand** | Are real people searching/asking this? | Established pages rank for it; competitors write about it repeatedly (see keyword-sweep.json) |
| 2 | **Winnable** | Can a young domain rank for it? | Avoid head terms owned by .edu sites (Berkeley, CMU, Cornell own "how to study"); win *emotional long-tail* queries (where product blogs like Kenhub & Goodnotes already rank) and *bottom-funnel* comparisons (where thin competitor landing pages rank — beatable with genuinely useful content) |
| 3 | **Audience fit** | Is the reader one of our personas? | Two personas: 🎓 the overwhelmed student; 👩‍🏫 the educator/creator with content to teach |
| 4 | **Product bridge** | Does a EulaIQ feature honestly solve the problem described? | If the CTA feels bolted on, the topic is wrong — the post should describe the exact pain EulaIQ removes |
| 5 | **Original angle** | What do we add that the current top results don't? | Opinion, founder experience, product data, or a synthesis the SERP lacks. Never a rewrite of what already ranks |

### Gate 2 — Content criteria (does the draft do its job?)

| # | Criterion | Standard |
|---|-----------|----------|
| 6 | **Intent match** | The searcher's core question is answered on the first screen; follow-up questions covered |
| 7 | **Evidence / trust (E-E-A-T)** | Claims backed by named research (papers, meta-analyses) or first-hand experience. No unverifiable stats |
| 8 | **Structure** | Hook in 3–5 sentences → descriptive H2/H3s → paragraphs of 2–4 lines → at least one comparison/feature grid shortcode → 4–6 min read |
| 9 | **Actionability** | Reader leaves with a method they can apply today, not just facts |
| 10 | **Guidance / CTA** | One clear next step (usually "Start a Free Class" / "Get Started"), placed at momentum peak, plus ≥2 internal links |

### Gate 3 — Publish & measurement checklist

- [ ] Title ≤ 60 chars, keyword early, no clickbait exaggeration (Google guideline)
- [ ] Slug = short keyword-based version of title
- [ ] Summary/description filled (shows in cards & search)
- [ ] Featured image in `static/images/uploads/`, referenced as `/images/uploads/...`
- [ ] Tags from our controlled vocabulary
- [ ] 2+ internal links to existing posts
- [ ] Post appears in `blog.eulaiq.com/index.json` after rebuild
- [ ] Track after 2–4 weeks: Search Console impressions/CTR, studio signups from post CTA

**Rule of thumb per batch:** ~5 posts, mixing pillars — 2 learning-science (SEO spine), 1–2 creator/educator, 1–2 bottom-funnel product posts. Middle/bottom-funnel topics get priority over broad top-of-funnel ones (Grow & Convert: broad educational queries increasingly get answered by AI engines without a click; product-adjacent queries convert).

---

## 3. The four content pillars (categories)

| Pillar | Purpose | Audience | Cadence |
|--------|---------|----------|---------|
| **1. The Science of Studying** (Learning science / Study Tips) | SEO traffic + authority. Evidence-based study advice that always ties back to a EulaIQ feature | Students, exam takers | Every batch — the backbone |
| **2. From Lecture to Lesson** (Creators & Educators) | Speak to teachers, lecturers, ed-YouTubers — the people whose content EulaIQ animates | Educators, creators | Every batch |
| **3. Product & Bottom-Funnel** (How-To / Tools) | How-tos and honest comparisons that capture people already looking for a solution | Ready-to-try users | Every batch |
| **4. Build in Public / Founder** | Ship logs, community questions; the founder story is told — use sparingly | Users, followers | Occasional |

---

## 4. The series roadmap

### Series A — The Science of Studying (SEO backbone)

| # | Working title | Core idea | Status |
|---|---------------|-----------|--------|
| A1 | The Illusion of Learning: Why Watching Videos Isn't Studying | Fluency illusion, recognition ≠ recall | ✅ **LIVE Nov 30** (anchor) |
| A2 | Why Can't I Remember What I Study? The Truth About the Forgetting Curve | Emotional long-tail query; forgetting curve; review loops | ✅ **LIVE Dec 5** at /posts/why-cant-i-remember-what-i-study/ |
| A3 | Active Recall: Why Testing Yourself Beats Rereading (Even When It Feels Wrong) | Retrieval practice; desirable difficulty. SERP proof: Goodnotes (a product blog) ranks | ✅ **LIVE Dec 7** at /posts/active-recall-why-testing-yourself-beats-rereading/ |
| A4 | Spaced Repetition: Why Forgetting Is Part of Learning | Forgetting curve follow-up; 2357 method; spacing | ✅ **LIVE Dec 9** at /posts/spaced-repetition-the-schedule-that-beats-cramming/ |
| A5 | Highlighters Are Lying to You | The two most popular methods are the two weakest | ✅ **LIVE Dec 9** at /posts/highlighting-while-studying-why-it-fails-you/ |
| A6 | Why Cramming Works — Right Up Until It Doesn't | Massed vs. distributed practice | ✅ **LIVE Dec 8** at /posts/cramming-for-an-exam-does-it-actually-work/ |
| A7 | Why Sleep Is a Study Technique | Consolidation, all-nighter myth | Parked: .edu wall in SERP, do not retry blind |
| A8 | The Feynman Technique, Upgraded | Learning by teaching; explain-it-back loops | Parked (.edu wall); the explain-back method shipped as /posts/how-to-explain-a-concept/ |

### Series B — From Lecture to Lesson (creators & educators)

| # | Working title | Core idea | Status |
|---|---------------|-----------|--------|
| B1 | The Animated Advantage: Why Your Brain Learns Better When Ideas Move | Thesis post — cite the animation meta-analyses (Berney & Bétrancourt 2016, Mayer's multimedia learning) | ✅ **LIVE Dec 7** at /posts/the-animated-advantage-why-your-brain-learns-better-when-ideas-move/ |
| B2 | How to Turn Lecture Notes into an Animated Video (Without Learning to Animate) | Bottom-funnel how-to; beat the thin competitor landing pages currently ranking | ✅ **LIVE Dec 7** at /posts/how-to-turn-lecture-notes-into-an-animated-video-without-learning-to-animate/ |
| B3 | What Educators Can Learn from YouTube's Best Explainers | What Kurzgesagt, 3Blue1Brown, TED-Ed do that textbooks don't | ✅ **LIVE Dec 8** as /posts/how-to-make-educational-videos-without-an-editor/ |
| B4 | You Already Have the Content — Turning Old Slides & Recordings into New Lessons | Repurposing existing teaching material | ✅ **LIVE Dec 9** at /posts/turn-slides-into-video-without-a-slideshow-feel/ |

### Series C — Product & Bottom-Funnel (comparisons, tools)

| # | Working title | Core idea | Status |
|---|---------------|-----------|--------|
| C1 | Best AI Study Tools for Students (2026) — Honest Comparison | High-traffic comparison keyword; listicle including EulaIQ honestly + competitor landscape; gets us cited by AI answer engines | ✅ **LIVE Dec 7** at /posts/best-ai-study-tools-for-students-in-2026/ |
| C2 | AI Tutor vs YouTube: Learn It or Watch It | Comparison SERP exists (thin comparison-site pages — beatable) | ✅ **LIVE Dec 8** at /posts/ai-tutor-vs-youtube-which-one-actually-teaches-you/ |
| C3 | How to Study with AI (Without Letting It Think for You) | Middle-funnel, addresses AI-cheating anxiety | Parked: .edu wall in SERP |
| C4 | Turn Notes into Audio / Make Notes into Flashcards (new bottom-funnel how-tos) | Capture "turn notes into audio" and "make notes into flashcards" searches | ✅ **LIVE Dec 8**: /posts/turn-notes-into-audio-study-on-the-move/ and /posts/make-notes-into-flashcards-the-smart-way/ |

### Series D — Build in Public (as we ship)

- Monthly "What We Shipped" posts
- "The Questions You Ask Us Most" FAQ posts

**Internal-linking rule:** every new post links to at least two earlier posts, matching what the Nov 30 post already does.

---

## 5. TODAY'S FIVE POSTS — direction for your drafts

### Post 1 (Series A2 — Science of Studying)

**Title:** *Why Can't I Remember What I Study? The Truth About the Forgetting Curve*

- **Target keyword:** "why can't I remember what I study" (emotional long-tail; Kenhub — an anatomy learning platform — ranks #1, proving a product blog can own this)
- **Target reader:** the student who reads for hours and retains nothing; already anxious about it.
- **Angle:** It's not your memory, it's the curve. Ebbinghaus's forgetting curve, plain-language: forgetting is a feature, not a malfunction — the fix is *scheduled re-exposure*, not more willpower.
- **Structure to record against:**
  1. Hook: "You read it. You understood it. Three days later — gone." (validation, not blame)
  2. The forgetting curve — how fast memory decays without review
  3. Why *how you studied* (single-pass, passive) guaranteed the loss
  4. What interrupts the curve: re-exposure at expanding intervals + active retrieval
  5. What that looks like in a real week (concrete schedule)
  6. Friction: doing this manually is a planning nightmare on top of studying
  7. CTA: EulaIQ re-serves your own material as audio + questions on a smart loop → "Start a Free Class"
- **Tags:** `AI`, `Education`, `Learning`, `Memory`, `Study Tips` · **Internal links:** The Illusion of Learning; Why We Made EulaIQ Free

### Post 2 (Series A3 — Science of Studying)

**Title:** *Active Recall: Why Testing Yourself Beats Rereading (Even When It Feels Wrong)*

- **Target keyword:** "active recall" / "how to use active recall when studying" (Goodnotes' blog ranks — product blogs win here)
- **Target reader:** the student whose only tools are rereading and highlighting.
- **Angle:** The direct sequel to our anchor post (it ended pointing at retrieval practice). Rereading feels effective because it's easy; testing feels bad *because it's working* (desirable difficulty). Recognition ≠ recall — the exam demands recall.
- **Structure to record against:**
  1. Hook: the closed-book moment in the exam hall on a topic you "knew" yesterday
  2. Why rereading & highlighting are the comfort food of studying (weak evidence, strong feelings)
  3. The science in plain words: retrieval practice, testing effect, desirable difficulty
  4. What it looks like: closed-book self-explaining, question-first study, the blank-page method
  5. The catch: writing your own questions for 800 pages of material is exhausting — that's the gap
  6. CTA: EulaIQ auto-generates questions from your own material → "Start a Free Class"
- **Tags:** `AI`, `Education`, `Learning`, `Study Tips` · **Internal links:** The Illusion of Learning; Post 1 (forgetting curve)

### Post 3 (Series B1 — From Lecture to Lesson)

**Title:** *The Animated Advantage: Why Your Brain Learns Better When Ideas Move*

- **Target keywords:** "does animation enhance learning", "why animation is better than text for teaching"
- **Target reader:** lecturers, teachers, ed-creators who still deliver walls of text and static slides.
- **Angle:** The thesis post for the whole product, evidence-first (this is what the thin competitor pages don't have). Cite the real meta-analyses: animation outperforms static pictures for *processes* (Berney & Bétrancourt, *Computers & Education* 2016) and Mayer's multimedia learning principles / dual coding.
- **Structure to record against:**
  1. Hook: the same chemistry topic taught two ways — paragraph vs. animated reaction — and how differently each sticks
  2. Dual coding: words + moving pictures = two memory channels
  3. Why static media fails anything with steps, flow, or change (mitosis, mechanisms, proofs, timelines)
  4. What the meta-analyses actually found (in plain words)
  5. What YouTube's best explainers already proved (Kurzgesagt, 3Blue1Brown, TED-Ed effect)
  6. The catch: great animation was locked behind 84-hour edit jobs — until it's generated from your script
  7. CTA: EulaIQ turns your lecture into an animated lesson → "Get Started"
- **Tags:** `AI`, `Education`, `Animation`, `Learning` · **Internal links:** Beyond the Chatbot; What Is EulaIQ

### Post 4 (Series B2/C — bottom-funnel how-to)

**Title:** *How to Turn Lecture Notes into an Animated Video (Without Learning to Animate)*

- **Target keywords:** "how to turn lecture notes into a video", "AI lecture video generator" — competitor landing pages (Frametell, Lecturly, DistilBook) rank thin; we win with a genuinely useful how-to
- **Target reader:** educator/creator with material but no editing skills or time.
- **Angle:** The honest, complete how-to that the tool landing pages pretend to be. Walk the actual workflow (Upload → Prompt → Export → edit with the time machine), including what to put in the prompt, what to expect, and where the rough edges are. Transparency converts.
- **Structure to record against:**
  1. Hook: "your material is already a video — it's just stuck in text"
  2. The old way: 84 hours of editing per hour of video (creator pain math)
  3. The new way, step by step, with a real worked example (pick a topic you know — e.g. a pharmacy lecture)
  4. What makes a good prompt for a lesson video (concrete example prompt)
  5. Fixing mistakes without re-editing (the time machine / regenerate a section)
  6. What it costs in time now vs. before — honest comparison
  7. CTA: "Get Started" + invite code
- **Tags:** `AI`, `Animation`, `How-To`, `Creators`, `Education` · **Internal links:** What Is EulaIQ; Post 3 (Animated Advantage)

### Post 5 (Series C1 — comparison/bottom-funnel)

**Title:** *Best AI Study Tools for Students in 2026: An Honest Comparison*

- **Target keyword:** "best AI study tools for students" (multiple 2026 listicles rank — proven demand; also the query AI answer engines pull from when students ask ChatGPT "what's the best AI study tool")
- **Target reader:** student actively shopping for tools.
- **Angle:** Honest comparison including EulaIQ *and* real competitors (NotebookLM, Quizlet, Anki, ChatGPT-as-tutor, etc.). Group by what they're actually for: turn material into X. Say plainly where a competitor beats us and where we win (free, animation, audio). Honesty is the differentiator vs. the existing affiliate-style listicles.
- **Structure to record against:**
  1. Hook: "every listicle is written to sell you something. Here's the version written by people building one of the tools."
  2. How we judged them (criteria — audio, questions, video, price, offline)
  3. Tool-by-tool, honest: what each is genuinely best for
  4. Where EulaIQ wins, where it doesn't (yet) — credibility first
  5. How to combine 2–3 of them (real workflow)
  6. CTA: try EulaIQ free alongside whatever else you keep
- **Tags:** `AI`, `Education`, `Learning`, `Study Tips`, `Tools` · **Internal links:** Why We Made EulaIQ Free; Beyond the Chatbot

---

## 6. Publishing mechanics (how a post actually goes live)

1. **Create:** `POST https://blog.eulaiq.com/.netlify/functions/create-post` with header `Authorization: Bearer $BLOG_API_KEY` and JSON: `title`, `content` (Markdown, supports `{{< comparison-grid >}}`, `{{< feature-grid >}}`, `{{< custom-button >}}` shortcodes), `description`, `tags`, `categories`, `image`, `draft`.
2. **Slug** is generated from the title → live at `blog.eulaiq.com/posts/<slug>/` in ~1–2 minutes (Netlify rebuild).
3. **Images:** drop the file into `static/images/uploads/` in this repo, then reference it as `/images/uploads/<file>` — or pass any absolute image URL.
4. **Edit/fix:** `PUT .../edit-post` with the `slug` and only the fields to change.
5. ⚠️ `BLOG_API_KEY` is **not set** in the current shell — we need it (from the Netlify dashboard) before publishing today's drafts.

---

*Plan last updated: Dec 9, 2026. The A series (A1-A6) is fully live, the B series (B1-B4) is fully live, and the C series has C1, C2, and C4 live. Batch 3 added Highlighting, Spaced Repetition, Turn Slides into Video, How to Remember Drug Names, and How to Explain a Concept. The .edu-walled topics (sleep, Feynman, interleaving, study-with-AI) are parked until the domain is stronger. Next discovery run starts with `research/gsc-discover.mjs --api`.*
