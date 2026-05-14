# ATLAS · Mobile UI Kit (proposal)

> **Flag:** No mobile app exists in the ATLAS source. This kit is a
> **design proposal** that takes ATLAS's visual language — flat civic
> dashboard, monochrome zinc, severity-gradient signature — and projects
> it onto iOS. Treat it as a hypothesis, not a recreation.

## What it shows

Three side-by-side iPhone frames, each demonstrating a primary screen:

| Screen | Mirrors |
|---|---|
| **List** (`ScreenList.jsx`) | the desktop's KPI row + sortable settlement table, restructured for a phone (search → KPI grid → severity-sorted list) |
| **Map** (`ScreenMap.jsx`) | the desktop's Leaflet choropleth, with a sticky top header card and a bottom-sheet that slides up when you tap a municipality |
| **Detail** (`ScreenDetail.jsx`) | a new screen — no analog in source — for one settlement's stats, age bands, and predicted timeline |

A custom bottom tab bar (一覧 · マップ · データ) is mocked on each phone.

## Visual rules used

Everything is sourced from `colors_and_type.css`:

- Cards: white, 1 px `zinc-200` border, **10 px** radius (1 step up from desktop's 8 px — feels right at touch density), tight padding.
- KPIs use the desktop's stat-card vocabulary: tiny label, 22 px bold numeral, muted sub-line.
- Severity dot in the list = the brand's signature gradient, miniaturized.
- No shadows on cards. The only shadow in the system (besides the leaflet tooltip) is on the map's sticky panels, which need to lift off OSM tiles.
- Bilingual: JP titles, English captions on the stage only.

## Substitutions flagged

- **Lucide icons** (`icons.jsx`) — 1.5 px stroke, currentColor. ATLAS has no icon system; this is a flagged default.
- **iOS frame** from the design-system starter; status bar / dynamic-island / home indicator are decorative.

## Data fix

The source's `akita_municipalities.geojson` was decoded from a TopoJSON
without a working `transform`, so the polygon coordinates aren't real
WGS84 lat/lng. We've remapped them linearly to Akita's true bounding
box (`38.87°N–40.55°N`, `139.69°E–141.05°E`) so the choropleth lines up
with OSM tiles. The fixed file lives at `assets/data/akita_municipalities.geojson`.

## Files

- `index.html` — stage with three iOS frames
- `MobileApp.jsx` — orchestrator + tab bar
- `ScreenList.jsx` / `ScreenMap.jsx` / `ScreenDetail.jsx`
- `icons.jsx` — Lucide-style glyph set
- `ios-frame.jsx` — copied from the design-system starter
- `styles.css` — mobile-specific layout against the shared tokens
