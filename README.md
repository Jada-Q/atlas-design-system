# ATLAS Design System

![ATLAS Mobile UI Kit — List · Map · Detail](assets/preview-mobile.png)

**Project ATLAS — Automated Township Lifecycle Advisory System**
A demographic forecasting dashboard that predicts settlement (集落) extinction in rural Japan using cohort-component projection over census data. Phase 1 covers Akita Prefecture only.

## Sources

| Source | Where it lives | Notes |
|---|---|---|
| Codebase | `Projects/atlas/` (locally mounted) | Next.js 16 dashboard + Python pipeline |
| Dashboard app | `Projects/atlas/dashboard/` | App Router, Tailwind v4, Leaflet, Recharts |
| Data pipeline | `Projects/atlas/scripts/` | pandas + numpy cohort projection |
| Raw data | `Projects/atlas/data/` | e-Stat Census 2015 & 2020 (Shift-JIS originals) |
| Figma | — | Not provided |

The dashboard is the entire user surface today. There is no mobile app, marketing site, or docs site in the source — the **Mobile** UI kit in this system is therefore an extension of the visual language onto a phone form factor, not a recreation of an existing surface.

## Index

```
.
├── README.md                  ← this file
├── SKILL.md                   ← prompt for Agent Skills / Claude Code
├── colors_and_type.css        ← all design tokens (vars) + base elements
├── assets/                    ← logo marks, map data, illustrations
├── fonts/                     ← (Geist + Noto Sans JP loaded from Google CDN)
├── preview/                   ← cards rendered into the Design System tab
└── ui_kits/
    ├── dashboard/             ← pixel-fidelity recreation of the web app
    │   ├── README.md
    │   ├── index.html
    │   └── *.jsx
    └── mobile/                ← ATLAS, projected onto a phone
        ├── README.md
        ├── index.html
        └── *.jsx
```

---

## Content fundamentals

ATLAS is a **government-research / data-journalism** product. The copy reflects that — quiet, factual, bilingual, never marketing.

### Language
- **Japanese-first** for all in-product copy. The UI ships in `lang="ja"`.
- **English subtitles** sit alongside Japanese titles to signal method or provenance: e.g. `秋田県 集落消滅予測ダッシュボード` paired with the muted-grey `Cohort-Component Method | 2015-2020 Census`.
- The product *name* "Project ATLAS" stays English (acronym).

### Tone
- Neutral, technical, never alarmist even when the data is. "2050年消滅予測" is set in red badges but written without exclamation, no warning glyphs.
- **No emoji.** Never.
- **No first or second person.** Copy is descriptive ("分析対象", "全市区町村"), not conversational. There is no "you" or "we".
- **No marketing verbs.** No "discover", "explore", "unlock", "empower".
- Sentence-style and run-on-style mixed freely in Japanese; English uses short noun phrases ("Cohort-Component Method", "Loading data...", "Settlement Extinction Predictor").

### Specific copy examples (verbatim from the app)
- Page title: `Project ATLAS`
- Subtitle: `秋田県 集落消滅予測ダッシュボード`
- Method line: `Cohort-Component Method | 2015-2020 Census`
- Stat labels: `集落数`, `2020年人口`, `人口変化率`, `限界集落`, `2050年消滅予測`
- Filter chips: `全て`, `限界集落`, `消滅予測`
- Result count: `247 / 1,832 件`
- Footer attribution: `Data: e-Stat National Census 2015, 2020 (Ministry of Internal Affairs and Communications) | Model: Cohort-Component Population Projection`

### Casing
- Japanese: no special casing.
- English in headers: **Title Case** sparingly (the product name, doc title in `<title>`).
- English elsewhere: lowercase sentence style ("Loading data...", "Loading map...").
- Acronyms (ATLAS, JSON, CSV) stay uppercase.

### Numbers
- Always `.toLocaleString()` — `1,832 件`, not `1832件`.
- Percentages: one decimal, `13.4%`, ascii `%`.
- Year ranges in arrows: `2020→2050`, halfwidth → with no spaces.
- Counts get the Japanese counter `件` glued to the number.

### Vibe
**Quiet civic dashboard.** Think MIAC white papers, BLS, or a thesis defense — not a Vercel landing page. Information density is high; nothing wiggles; trust comes from sources cited in the footer.

---

## Visual foundations

### Mood in one line
*Quiet, dense, monochrome — with a single severity-gradient that does all the emotional work.*

### Color
- **Spine = Tailwind zinc.** Body text `zinc-900`, secondary `zinc-700`, captions `zinc-500`, hints `zinc-400`. The app is essentially black-on-near-white with grey detail.
- **One thematic gradient** — the *severity scale*, green→red, runs across the map polygons, table cells, badge tints, and chart bars. It is the brand: a quantitative reading of population health.
  - `#22c55e #84cc16 #eab308 #f59e0b #ea580c #dc2626`
- **Data-viz blues** (`#3b82f6`, `#93c5fd`) are reserved for "now vs future" comparison bars, never decorative.
- No purples, no pinks, **no gradients used as backgrounds.** Every gradient in the system is *quantitative*.

### Typography
- **Geist** (Vercel) for Latin, **Noto Sans JP** for Japanese. (Source uses `next/font` for Geist; CSS fallback was `Arial, Helvetica, sans-serif` — we've upgraded the fallback chain in our token file.)
- Sizes used in the app: `text-xs (12)`, `text-sm (14)`, `text-xl (20)`, `text-2xl (24)`. Almost nothing in between, almost nothing larger.
- **Weights**: regular for body, medium for h3, **bold** reserved for the page H1 and the stat numerals.
- **Tabular nums everywhere data lives** — table cells, stat values, axis labels.

### Spacing
- Page padding `p-4` (16). Grid gaps `gap-3` or `gap-4`. Card inner padding `p-4`. Table cells `px-3 py-2`. Header gaps `gap-2`.
- Content is centered under a `max-w-7xl` (1280) container with hard horizontal margins on wider screens.

### Backgrounds
- App background: **flat zinc-50** (`#fafafa`). No images. No patterns. No gradients.
- Card background: pure white.
- Map background: **OpenStreetMap raster tiles** — the only photographic-feeling surface in the entire product.

### Borders & cards
- One radius does the heavy lifting: **`rounded-lg` (8 px)** on every card, the map container, the table, and the chart panels.
- Smaller `rounded` (4 px) on chips, badges, buttons. `rounded-sm` (2 px) only on legend swatches.
- Every card carries a **hairline `1px solid zinc-200` border**. There are *no drop shadows* on the cards — the border is the whole elevation system.
- Internal dividers use `border-zinc-100`; table rows use `border-zinc-50`. Borders fade as they go inward.

### Shadow / elevation
- The product is intentionally flat. The only visible shadow is the Leaflet tooltip's default. Designers should resist adding shadows — reach for a border first.

### Hover & press
- Cards: no hover state.
- Table rows: `hover:bg-zinc-50`.
- Chips: `bg-zinc-100 → bg-zinc-200` on hover; **active state inverts** (`bg-zinc-800 text-white`).
- Buttons: same pattern as chips.
- **No scale, no shadow, no translate.** Only color/opacity.

### Motion
- No entrance animations. No fades, no slides, no stagger.
- Tailwind's default transition timing (150 ms, ease) carries hover color changes — that is the entire motion language.
- Loading states are a single muted line of text ("Loading data...", "Loading map...") inside a neutral box.

### Layering, blur, transparency
- **None.** No `backdrop-filter`, no glass, no overlays except the native browser select dropdown.
- The map's legend is a solid white strip under the map, *not* an overlay floating on top.

### Imagery vibe
- The only "imagery" is the OSM map. Color of the map terrain is cool, muted, neutral — and the GeoJSON polygons painted on top are the severity palette at 0.7 opacity. The visual character of the dashboard is **a flat map plus a flat table**.

### Layout rules
- One column on mobile; `lg:grid-cols-2` for map/table and chart/chart pairs.
- Stats row collapses `grid-cols-2 → lg:grid-cols-5` (5 cards across at desktop).
- The header is a flex row; H1 left, contextual filter "chip" right (only visible when a city is selected).
- Footer is small, centered grey text at the bottom — a citation line, not navigation.

### Density
High by SaaS-app standards, low by spreadsheet standards. The product is meant to be read carefully, not skimmed.

---

## Iconography

- **Almost no icons.** The product ships without an icon library, without an icon font, without SVG sprites. Action affordances come from text labels and color, not glyphs.
- **No emoji.** Anywhere.
- A few **unicode characters** stand in for icons where one is unavoidable:
  - Sort indicators: `↑` `↓` (U+2191 / U+2193) appended after the column label as a string, not a separate element.
  - Range glyph: `→` (U+2192) in `2020→2050`.
  - "Dismiss" affordance on the active-city chip is a literal lowercase **`x`** typed inline, not an ✕ or a close-icon component.
- **Map legend swatches** are tiny coloured `<span>`s (`h-3 w-3 rounded-sm`), not SVGs.
- **Logos**: none. The product name is set in text only — `text-xl font-bold text-zinc-900`. We provide a wordmark and a monogram in `assets/` as the design system's recommended treatment.
- For **anywhere a real icon is required** (e.g. the mobile UI kit), we substitute **Lucide** (stroke: 1.5 px, sharp, no fill) loaded from CDN. This is a substitution we are flagging: ATLAS has no icon system of its own, so picking one establishes a default rather than recreating one.

### CDN substitution notes
- **Lucide icons** — `https://unpkg.com/lucide@latest` — flagged substitute.
- **Geist & Geist Mono** — Google Fonts CDN. The source app uses `next/font` to self-host; static mocks pull from Google.
- **Noto Sans JP** — Google Fonts CDN. The source app falls back to `Arial, Helvetica, sans-serif` in `globals.css` — which renders Japanese in the system default rather than Geist. We've upgraded the fallback chain so JP text gets a real designed face.
- **OpenStreetMap tiles** for any map preview.

---

## What's missing / flagged for follow-up

- No real logo or favicon — only `app/favicon.ico` which is the Next.js default. We've drawn a minimal wordmark + a monogram in `assets/` based on the typographic treatment in the app header. **Please replace with the real mark if one exists.**
- No mobile app exists in source. The mobile UI kit is a **proposal** that projects the visual language onto iOS — flagged in its README.
- The source's `globals.css` sets `font-family: Arial, Helvetica, sans-serif` on `<body>`, overriding the Geist variables loaded by `next/font`. This appears to be a bug — the design tokens here assume Geist is the intended face. Confirm.

---

## Skill usage

If installed as a Claude Code Agent Skill, see `SKILL.md`. Short version: read this README, then check `colors_and_type.css` for tokens and `ui_kits/*/` for ready-made components.
