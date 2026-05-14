---
name: atlas-design
description: Use this skill to generate well-branded interfaces and assets for Project ATLAS (Automated Township Lifecycle Advisory System) — a quiet, civic-research dashboard predicting settlement extinction in rural Japan. Contains the brand's design tokens (zinc neutrals + severity gradient), bilingual JP/EN copy conventions, type system (Geist + Noto Sans JP), preview cards, and pixel-fidelity UI-kit components for both the web dashboard and a mobile proposal.
user-invocable: true
---

Read the `README.md` file within this skill first, then explore the other available files.

## Where things live

- `README.md` — brand context, content fundamentals, visual foundations, iconography
- `colors_and_type.css` — design tokens (CSS vars). Import this; don't redefine.
- `assets/` — wordmark / monogram (proposals) and the real product data (`assets/data/*.json`, `*.geojson`)
- `preview/` — small specimen cards used to populate the Design System tab
- `ui_kits/dashboard/` — pixel-fidelity recreation of the web dashboard
- `ui_kits/mobile/` — mobile proposal (no source mobile app exists)

## When asked to build something for ATLAS

1. Always start by reading `README.md` and importing `colors_and_type.css` — don't re-derive tokens from screenshots.
2. Match the **content fundamentals**: Japanese-first copy, English subtitles in muted grey, no emoji, no first/second person, no marketing verbs. Numbers always `toLocaleString()`-formatted, Japanese counters like `件`.
3. Match the **visual foundations**: flat cards on `zinc-50`, hairline borders (no drop shadows), `rounded-lg` (8 px) the dominant container shape, severity gradient (green → red) reserved for quantitative meaning, `text-xs / sm / xl / 2xl` (almost nothing in between).
4. **Iconography**: lean on Unicode glyphs (↑ ↓ → x —) before reaching for an icon library. If you need real glyphs, use Lucide (1.5 px stroke) and flag the substitution.
5. **No motion** beyond Tailwind's default 150 ms color/opacity transitions. No scale / shadow / translate hovers.

## What kind of output to produce

- **Visual artifacts** (slides, mocks, throwaway prototypes): copy any required assets out of `assets/`, write static HTML files (or a `<deck-stage>` for slides). Pull components from `ui_kits/` rather than re-implementing.
- **Production code** (React / Next.js app changes): read the rules here to become an expert in designing with this brand. Use the token names from `colors_and_type.css` even if the consuming project uses a different file format — the CSS vars are the canonical names.

## If the user invokes this skill without further guidance

Ask what they want to build, ask a few targeted questions (audience, surface, locale priority, fidelity), and then act as an expert ATLAS designer. Default to outputting HTML artifacts unless the user explicitly asks for production code.

## Known caveats

- The source product has **no real logo, no icon system, no mobile app**. Everything labelled "proposal" in `assets/` and `ui_kits/mobile/` is design-system invention based on the brand's typographic and visual vocabulary — not source.
- `assets/data/akita_municipalities.geojson` has been remapped from the source's broken coordinates onto real WGS84 lat/lng for Akita.
- The product's `globals.css` has `font-family: Arial, Helvetica, sans-serif` on `<body>`, which overrides the `next/font` Geist load. The design tokens here assume Geist is the intended face (the layout file loads it).
