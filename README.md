# UI Skills Showcase

Interactive demo hub comparing three UI skill profiles — **Glass-UI**, **ProUI**, and **UI-refine** — each as a fully interactive analytics dashboard.

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Build

```bash
npm run build
npm run preview
```

## PWA

The app is installable as a Progressive Web App. After building, open the preview or production URL and use **Add to Home Screen** (mobile) or the install prompt (desktop Chrome). Offline caching is handled by the service worker via `vite-plugin-pwa`.

---

## What This Is

A single-page showcase with a central header to switch between three skill-driven dashboards:

| Tab | Skill | Profile |
|-----|-------|---------|
| **Glass-UI** | Liquid Glass / Apple iOS 26 | Aurora void, squircle bento cards, OKLCH accents |
| **ProUI** | Spatial Glass | Clear frosted cards, LED hero money, creator analytics |
| **UI-refine** | Deep Node B2B SaaS | Semantic oklch tokens, asymmetric 12-col bento |

Each dashboard is interactive (filters, charts, sidebar collapse, theme toggle). Preferences persist in `localStorage`.

## Header Controls

- **Page tabs** — Switch between Glass-UI, ProUI, and UI-refine demos
- **Palette icon** — Choose a color palette preset and UI settings (reduced motion, compact density, grid guides)
- **Copy icon** — Copy a curated agent replication pack (skill snippet + active tokens + layout + interactions). This is **not** the full skill document — just enough for an AI agent to rebuild what you see.

## Project Structure

```
src/
├── App.jsx                 # Shell: routing, theme, palette state
├── components/
│   └── ShowcaseHeader.jsx  # Tabs + settings + copy
├── dashboards/
│   ├── GlassUIDashboard.jsx
│   ├── ProUIDashboard.jsx
│   └── UIRefineDashboard.jsx
├── config/
│   ├── glass-ui-config.js  # Exportable config snippets
│   ├── proui-config.js
│   ├── ui-refine-config.js
│   └── palettes.js         # Palette presets per skill
├── styles/
│   ├── globals.css
│   ├── glass-ui.css
│   ├── proui.css
│   └── ui-refine.css
└── utils/
    └── buildCopyPayload.js # Copy-to-clipboard formatter
```

## Copy Config Format

Clicking the copy icon produces a markdown block with:

- Agent instructions
- Curated replication snippet (~15 lines per skill)
- Active tokens with palette overrides applied
- Layout and interaction checklist
- Current UI settings

Paste this into any coding agent to replicate the visible page.

## Tech Stack

- Vite + React 18
- Tailwind CSS 3
- Lucide React icons
