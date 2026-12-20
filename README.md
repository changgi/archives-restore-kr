<p align="center">
  <img src="https://img.shields.io/badge/Next.js-16-black?logo=next.js" alt="Next.js 16"/>
  <img src="https://img.shields.io/badge/TypeScript-5-blue?logo=typescript" alt="TypeScript 5"/>
  <img src="https://img.shields.io/badge/Supabase-PostgreSQL-green?logo=supabase" alt="Supabase"/>
  <img src="https://img.shields.io/badge/Tailwind-4-38bdf8?logo=tailwindcss" alt="Tailwind 4"/>
  <img src="https://img.shields.io/badge/Vercel-Deployed-black?logo=vercel" alt="Vercel"/>
  <img src="https://img.shields.io/badge/i18n-13_languages-gold" alt="13 Languages"/>
  <img src="https://img.shields.io/badge/PWA-Installable-purple" alt="PWA"/>
  <img src="https://img.shields.io/badge/a11y-WCAG_2.2-green" alt="Accessibility"/>
</p>

<h1 align="center">
  <br/>
  <span style="color: #D4A853">&#x1F3DB;</span> Archives Restoration Korea
  <br/>
  <sub>&#xAE30;&#xB85D;&#xC720;&#xC0B0; &#xBCF5;&#xC6D0; &#xC544;&#xCE74;&#xC774;&#xBE0C;</sub>
</h1>

<p align="center">
  <strong>An interactive reimagining of Korea's National Archives restoration data</strong>
  <br/>
  <em>Bringing damaged records back through technology</em>
</p>

<p align="center">
  <a href="https://projectrestore.vercel.app"><strong>Live Demo</strong></a> &middot;
  <a href="https://changgi.github.io/archives-restore-kr/"><strong>Showcase</strong></a> &middot;
  <a href="https://github.com/changgi/archives-restore-kr"><strong>GitHub</strong></a> &middot;
  <a href="docs/PLAN.md"><strong>Plan</strong></a> &middot;
  <a href="docs/TECHNICAL.md"><strong>Technical Docs</strong></a> &middot;
  <a href="docs/BUILD.md"><strong>Build Guide</strong></a> &middot;
  <a href="docs/SOCIAL_CAROUSEL.md"><strong>Social Kit</strong></a>
</p>

---

## What is this?

The National Archives of Korea publicly shares restoration case data across static HTML tables.

The **[showcase page](https://changgi.github.io/archives-restore-kr/)** (GitHub Pages) is a lightweight, dependency-free version of the experience: a draggable before/after slider over real restoration records with a 2.6× loupe and side-by-side view, a 2009–2025 timeline with multi-filter search, a filter-aware **era · material · treatment distribution bar** above it (100% stacked bars with counts and shares, recalculated on every filter change), UTF-8 CSV and three Word-compatible `.doc` exports — a public-document report (overview, damage statistics, per-case table), a **case summary report** (metrics, era/material/treatment distribution, case list, key treatment techniques with cited wording, preservation significance) and a one-click **A4 one-page preservation brief** that summarises the current filter and diagnosis as key treatment criteria, procurement checkpoints and reference cases — all generated in the browser with nothing sent to a server, a damage-type conservation guide (insect, water, acidification, backing detachment) pairing traditional treatment steps with AI reading and digital restoration, a pre-treatment diagnosis panel that turns record format, damage types, urgency and quantity into a recommended treatment sequence, duration and cautions with an A4 `.doc` treatment specification, a restoration man-day and budget worksheet that allocates labor across processes and prices materials by reference unit-price ranges (editable daily wage, totals as ranges, no official cost estimate claimed) with an A4 `.doc` purchase budget sheet, a **start-of-treatment and handover inspection checklist** that carries the same diagnosis into a printable A4 `.doc` (ten conservation-science checks, per-process start and completion criteria, materials, storage environment, photographic records, verdict and approval block) — also exportable case by case from the featured cards, which now summarise each record's material and documented damage, treatment and recommended storage environment — a **treatment comparison for six materials &times; six damage types** with per-item cost ranges and lead times plus a **procurement Q&amp;A `.doc`** (material comparison, quantity conversion, fourteen Q&amp;A entries, quotation table, sign-off), and treatment-type breakdowns — no build step required. This project transforms that data into a **museum-grade interactive experience** with before/after comparisons, exhibition-style storytelling, AI-analyzed video education, and real-time multilingual dubbing.

> **45** restoration cases &middot; **4** curated exhibitions &middot; **8** educational videos &middot; **88** before/after images &middot; **13** languages &middot; **0** cost

---

## Features

### Core Experience
- **Before/After Drag Slider** &mdash; Compare restoration results with keyboard, touch, and mouse support
- **Exhibition Storytelling** &mdash; 4 curated stories with parallax scroll, item galleries, and original document viewers
- **Timeline Visualization** &mdash; Horizontal scroll rail with proportional volume indicators per year
- **Gallery** &mdash; Masonry grid with Before/After tabs, fullscreen lightbox, touch-swipe navigation
- **Smart Search & Filters** &mdash; Instant debounced search + category/year/organization filters with active chips
- **Damage Pre-Diagnosis &amp; Treatment Spec** &mdash; Format, damage types, urgency and quantity produce a recommended treatment sequence (cleaning, deacidification, mending, backing, digitization), estimated duration, cautions and storage targets; exports an A4 Word-compatible `.doc` diagnosis and treatment specification with sign-off fields
- **Restoration Man-Day &amp; Budget Worksheet** &mdash; The same diagnosis is costed: treatment man-days split across processes, material and equipment volumes at reference unit-price ranges, an editable daily wage, and direct cost, overhead and total shown as ranges (VAT excluded); exports an A4 `.doc` purchase budget sheet with itemized table, totals, basis and limitations, and sign-off fields
- **Start &amp; Handover Inspection Checklist** &mdash; The diagnosis continues into treatment: ten conservation-science checks before work starts, per-process start and completion criteria, material and storage-environment inspection, photographic record checks, a final verdict and an approval block, exported as an A4 Word-compatible `.doc` (UTF-8 BOM, generated in the browser, nothing sent anywhere); each featured case card exports its own copy
- **Material Storage Standards** &mdash; A post-treatment environment panel for eight materials (hanji paper, modern acidic paper, maps, silk and textiles, woodblock and wood, metal, photographs and glass plates, film): temperature, relative humidity, illuminance and UV, container, display limits and inspection cycle, instantly selectable and linked to the diagnosis format and featured cases
- **Post-Treatment Preservation Manual** &mdash; The selected material becomes an A4 Word-compatible `.doc` manual: environment criteria with measurement methods, a material comparison table, 30-day stabilisation checks, storage/display/handling rules, a four-quarter inspection sheet, emergency responses, annual review and sign-off — generated in the browser with UTF-8 BOM and nothing sent anywhere; exportable from the diagnosis, the panel and each featured case card
- **Treatment Comparison & Procurement Q&A** &mdash; Six materials (paper and hanji, leather, metal, photographs, textiles, film) &times; six damage types (insects, mould, acidification, tearing, discolouration, loss): recommended treatment, per-item cost range, lead time and what to confirm before ordering, with a 36-cell matrix across all materials; exports an A4 Word-compatible `.doc` procurement brief — material comparison, quantity conversion, fourteen procurement Q&amp;A entries, checklist, three-vendor quotation table and sign-off — generated in the browser with UTF-8 BOM and nothing sent anywhere
- **Korean / English switch** &mdash; A KO/EN toggle in the header switches the whole showcase: all 44 case titles, descriptions, institutions and quantities, the six-material &times; six-damage 36-method comparison, the diagnosis (formats, damage types, recommended processes, cautions, budget) and the eight preservation-environment standards are translated; every generated `.doc` (case report, brief, summary, specification, budget, methods Q&amp;A, checklist, manual, package summary) follows the screen language, with no Korean left in English documents apart from record names the user typed. The choice is remembered and can be linked directly with `?lang=en`; both languages audit at 100.0 A+ with 0 px horizontal overflow from 320 to 1920 px
- **Procurement dashboard &amp; package summary** &mdash; One screen ties every `.doc` generator together — the public-document case report, the A4 preservation brief and the summary report (current filter), treatment specification, budget breakdown, method comparison &amp; procurement Q&amp;A, start/completion checklist and post-treatment manual: live readiness from the current diagnosis and selected material, with the same figures across documents. Adds a ninth **package summary `.doc`** (document list and numbers, order of issue, ten pre-order checks, sign-off) and an **A4 print preview** that follows the KO/EN language and prints only the package sheets
- **Case Change Summary** &mdash; Every featured case card shows the before/after essentials — material and documented damage &rarr; treatment &rarr; recommended storage environment — and says plainly when the public description does not state a damage type
- **Related Cases** &mdash; Auto-recommended cases by organization and category

### AI & Media
- **8 Educational Videos** &mdash; Self-hosted 480p (49 MB total) with HD toggle to original 1080p
- **AI Video Analysis** &mdash; Summary + key points per video, extracted via content analysis
- **192 Transcript Segments** &mdash; Generated via Whisper (narrated) + Tesseract OCR (on-screen subtitles)
- **YouTube-style Sidebar** &mdash; Timeline / Transcript / Related tabs with click-to-seek
- **Buffering Intelligence** &mdash; Preload detection, seek-ahead spinner, long-buffer messaging

### Multilingual (13 Languages)
- **UI Translation** &mdash; Every button, heading, filter, tooltip, error, and loading state translated
- **Auto-Translate** &mdash; Chrome-style DOM walker translates ALL remaining Korean text (DB content, titles, descriptions) via Google Translate public endpoint with localStorage cache
- **Real-Time Voice Dubbing** &mdash; Browser SpeechSynthesis reads each subtitle segment in the user's language, synchronized to video playback
- **Predictive TTS-Video Sync** &mdash; Video pauses at exact frame boundaries when dubbed speech runs longer than the original segment, then resumes automatically
- **Karaoke Subtitle Overlay** &mdash; Currently-spoken text overlaid on the video with backdrop-blur
- **SRT Subtitle Export** &mdash; Download translated subtitles for offline use
- **Dub Settings** &mdash; Voice on/off, subtitles on/off, speed control (0.75x-1.5x), sync pausing toggle
- **RTL Support** &mdash; Arabic layout automatically mirrors, with proper `dir="rtl"` and Arabic system fonts
- **Voice Availability Markers** &mdash; Language switcher shows which languages have native browser voices

**Supported**: Korean, English, Japanese, Chinese (Simplified), Chinese (Traditional/HK), Russian, Spanish, French, Arabic, Vietnamese, Afrikaans, Quechua, Fijian

### Design System
- **Museum-style headers** &mdash; Consistent pattern across all pages: English eyebrow, gold dividers, dot pattern background, vertical gold accent
- **Dark/Gold theme** &mdash; `#0F0F0F` background, `#D4A853` gold accent, `#C53030` red for "before" states
- **Light mode** &mdash; Full light theme via toggle
- **Pretendard font** &mdash; Korean-optimized variable font with CJK/Arabic/Cyrillic system fallbacks

### Performance & SEO
- **next/image** &mdash; AVIF/WebP auto-conversion with responsive srcset on 6 major components
- **Preconnect hints** &mdash; DNS/TLS preflight for archives.go.kr and Supabase
- **Dynamic OG Image** &mdash; Branded 1200x630 card via next/og ImageResponse
- **JSON-LD** &mdash; CreativeWork + ExhibitionEvent + BreadcrumbList schemas
- **Sitemap** &mdash; 60 URLs (7 static + 45 cases + 8 story routes)
- **Security Headers** &mdash; XFO, XCTO, Referrer-Policy, Permissions-Policy
- **Vercel Analytics** &mdash; Real-user page views + Core Web Vitals (LCP, CLS, INP)

### Accessibility
- **Focus-visible rings** &mdash; Gold outline + glow on keyboard focus
- **Skip-to-content** &mdash; Translated link hidden until Tab focus
- **prefers-reduced-motion** &mdash; All animations collapse to 0.01ms
- **Keyboard shortcuts** &mdash; `/` search, `?` help, `g+h/c/s/l/t/a` navigation
- **ARIA** &mdash; role="slider", aria-current, aria-label, aria-expanded throughout
- **Semantic HTML** &mdash; nav, main, footer, heading hierarchy

### PWA
- **Installable** &mdash; Standalone mode, portrait orientation
- **Custom icons** &mdash; 192px Android + 180px iOS via next/og ImageResponse

## Showcase quality (GitHub Pages)

The single-file showcase at [changgi.github.io/archives-restore-kr](https://changgi.github.io/archives-restore-kr/) (`docs/index.html`) is audited against 「AI 디자인 · UI/UX 레퍼런스 17선」 with [`scripts/design_17_audit.py`](scripts/design_17_audit.py) — Playwright Chromium at 1920×1080 and 390×844 (Mobbin).

| Date | Score | H-overflow | Contrast (WCAG AA) | Touch 44px | Body text |
|---|---|---|---|---|---|
| 2026-12-06 (v2.3.0) | **100.0 / 100 · A+** | 0 / 0 px | 872 / 872 (100%) | 173 targets (99.4% at 44 px) | 15 px |
| 2026-12-06 (v2.1.0) | **100.0 / 100 · A+** | 0 / 0 px | 639 / 639 (100%) | 136 / 136 (100%) | 15 px |
| 2026-12-05 (v2.0.0) | **100.0 / 100 · A+** | 0 / 0 px | 582 / 582 (100%) | 129 / 129 (100%) | 15 px |
| 2026-12-05 (before) | 74.0 / 100 · C | 0 / 0 px | 384 / 576 (66.7%) | 72 / 130 (55.4%) | 12.5 px |

Narrow widths are checked separately in both languages: horizontal overflow is 0 px at 320 / 360 / 390 / 430 / 768 / 1024 / 1100 / 1180 / 1321 / 1440 / 1920. The English audit (`?lang=en`) also scores 100.0 A+; the header collapses to a menu below 1321 px so longer English navigation labels never collide.

```bash
python3 scripts/design_17_audit.py https://changgi.github.io/archives-restore-kr/ --out-dir reports/design-17 --shots --fail-under 95
```
- **App shortcuts** &mdash; Cases, Exhibitions, Timeline from home screen long-press
- **Theme color** &mdash; Gold `#D4A853` status bar

---

## Tech Stack

| Layer | Technology | Version |
|-------|-----------|---------|
| Framework | Next.js (App Router, RSC, Turbopack) | 16.2 |
| Language | TypeScript (strict) | 5.x |
| UI | React | 19.2 |
| Styling | Tailwind CSS | 4.x |
| Database | Supabase (PostgreSQL + RLS) | 2.102 |
| Hosting | Vercel (Edge + Image Opt) | - |
| Icons | lucide-react | 1.7 |
| Analytics | @vercel/analytics + @vercel/speed-insights | 2.x |
| i18n | Custom (13 locales + AutoTranslate + VideoDub) | - |

---

## Data

| Table | Rows | Description |
|-------|------|-------------|
| organizations | 34 | Requesting institutions |
| restoration_cases | 45 | Paper (39) + audiovisual (6) cases |
| case_images | 88 | Before/after comparison photos |
| featured_stories | 4 | Curated exhibition narratives |
| story_items | 8 | Exhibition artifacts |
| story_item_images | 130 | High-res artifact photos |
| original_documents | 7 | Archival document sets |
| document_pages | 31 | Individual scanned pages |
| related_videos | 8 | Educational clips (~45 min total) |
| video_frames | 40 | Key scene thumbnails |
| video_transcripts | 192 | Korean subtitles (Whisper + OCR) |

Source: [National Archives of Korea](https://www.archives.go.kr/) (public data, non-profit use)

---

## Quick Start

```bash
git clone https://github.com/changgi/archives-restore-kr.git
cd archives-restore-kr
npm install

# Set up environment
cp .env.example .env.local
# Edit with your Supabase URL + anon key

npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

See [docs/BUILD.md](docs/BUILD.md) for the complete step-by-step reproduction guide including database schema, data pipelines, and deployment.

---

## Documentation

| Document | Audience | Contents |
|----------|----------|----------|
| [PLAN.md](docs/PLAN.md) | Decision-makers | Goals, KPIs, personas, scope, risks, milestones |
| [TECHNICAL.md](docs/TECHNICAL.md) | Engineers | Architecture, schema, queries, features, performance, a11y, security |
| [BUILD.md](docs/BUILD.md) | Developers | Full reproduction guide, cost estimates, troubleshooting |
| [SOCIAL_CAROUSEL.md](docs/SOCIAL_CAROUSEL.md) | Marketers | 9-slide Instagram carousel, Twitter thread, LinkedIn post, Threads hooks |

---

## Scripts

| Script | Purpose |
|--------|---------|
| `scripts/translate-transcripts.mjs` | Translate 192 Korean subtitles to 12 languages via OpenAI (~$0.03) |
| `scripts/translate-transcripts-free.mjs` | Same but via free Google Translate endpoint |
| `scripts/generate-tts.mjs` | Generate dubbed audio files via edge-tts (free) or OpenAI TTS |
| `scripts/rerun-whisper.mjs` | Fill transcript tail gaps via Whisper large-v3 |

---

## 🚦 게이트 (자기시험 · 문서 수치)

`.github/workflows/ci.yml` — push·PR `master` 마다 `npm ci` → 타입체크(`tsc --noEmit`) → 시험(`node --test`) → 게이트 두 단계를 돌립니다.

- i18n·정적 가드 시험 — `node --test tests/i18n.test.mjs tests/static-guards.test.mjs` (의존성 0, Node 24 타입 스트리핑으로 `.ts` 직접 읽기): 19검사 — 13개 로케일 설정·RTL(아랍어 1)·`matchLocale`/`getLocaleDef`·13개 언어 메시지 키 196개 빠짐없음·선택 키 `beginJourneyDescMid` · `next.config.ts` 보안 헤더 5종·이미지 호스트(archives.go.kr 만)·`supabase.ts` 공개 키만·`.env.example` 자리표시자·비밀 리터럴 금지·`robots.ts`/`sitemap.ts`(정적 7경로)·쇼케이스 내장 사례 44건·외부 스크립트 0
- 게이트 자기시험 — `python3 scripts/gate_selftest.py`: 게이트에 결함을 넣어 실제로 멈추는지 4케이스(깨끗한 상태 1 + `X-Frame-Options` 헤더 제거 · 일본어 번역 키 제거 · 아랍어 RTL 뒤집기 3)
- 문서–코드 수치 동기화 — `python3 scripts/verify_doc_sync.py --gate`: README 수치 3가지를 저장소 실물과 대조 — 지원 언어 **13개** · 교육 영상 **8개** · 쇼케이스 사례 **44건**

---

## Contributing

Contributions welcome! Feel free to open issues or submit PRs.

## License

MIT

## Acknowledgments

- **Data source**: [National Archives of Korea](https://www.archives.go.kr/) (public data)
- **Built with**: [Next.js](https://nextjs.org/) &middot; [Supabase](https://supabase.com/) &middot; [Vercel](https://vercel.com/) &middot; [Tailwind CSS](https://tailwindcss.com/)
- **Translation**: Google Translate public API &middot; Web Speech API
- **AI analysis**: OpenAI Whisper &middot; Tesseract OCR
