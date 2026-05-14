# ATLAS · Dashboard UI Kit

Pixel-fidelity recreation of the ATLAS web dashboard
(`Projects/atlas/dashboard/app/components/`).

## Files

| File | Mirrors |
|---|---|
| `index.html`              | the App Router host page |
| `Dashboard.jsx`           | `dashboard.tsx` |
| `StatsCards.jsx`          | `stats-cards.tsx` |
| `AkitaMap.jsx`            | `akita-map.tsx` (vanilla Leaflet instead of react-leaflet) |
| `SettlementTable.jsx`     | `settlement-table.tsx` |
| `ExtinctionChart.jsx`     | `extinction-chart.tsx` (Recharts) |
| `MunicipalityChart.jsx`   | `municipality-chart.tsx` (Recharts) |
| `styles.css`              | a hand-rolled stylesheet that reproduces the Tailwind v4 output |

## Data

Fetches the real product data from `../../assets/data/`:

- `settlements.json` — 2,844 Akita settlements
- `municipalities.json` — 19 municipalities
- `akita_municipalities.geojson` — boundaries + properties for the choropleth

## Differences from source (intentional)

- React + Babel inline instead of Next.js. No build step.
- Vanilla **Leaflet** (1.9.4) used directly instead of `react-leaflet`. The Leaflet bindings reproduce the original `style` and `onEachFeature` behaviour 1:1.
- **Recharts** loaded from the unpkg UMD bundle (2.13.0).
- Tailwind classes replaced by semantic CSS classes against tokens from `../../colors_and_type.css`. All visual values match.
- Font stack now Geist + Noto Sans JP — the source's `globals.css` had a leftover `Arial` fallback that overrode the Geist variables (likely a bug).

## How to view

Open `index.html` directly, or via the design-system preview. JSON paths are relative — it must be served, not opened from `file://`.
