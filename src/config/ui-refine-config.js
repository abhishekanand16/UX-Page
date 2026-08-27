export const uiRefineConfig = {
  skill: "UI-refine",
  profile: "Deep Node / B2B SaaS Observability",
  snippet: `# UI-refine quick hints
- Map surfaces via semantic tokens (bg-canvas, bg-surface, text-primary) — never raw hex in JSX
- Lock accent hue ~195 (teal); adjust lightness/chroma only between light/dark
- 12-col bento grid with asymmetric spans; hero KPI gets the largest cell
- Shell: sidebar 280px/88px collapsed, topbar 72px fixed, nav items 44px × 12px radius
- Light depth = soft shadows; dark depth = surface ladder + border-white/10, no shadows
- Dual theme via html.dark class; persist preference in localStorage
- Touch targets ≥44px for icon buttons and nav items
- Deep Node: dark-first canvas with subtle teal radial glow on elevated surfaces
- Status pills: dot + label in rounded-full with matched glow shadow
- One padding layer in main content — shell owns outer spacing`,
  tokens: {
    "bg-canvas": {
      light: "oklch(98% 0.004 260)",
      dark: "oklch(14% 0.012 260)",
    },
    "bg-surface": {
      light: "oklch(100% 0 0)",
      dark: "oklch(18% 0.014 260)",
    },
    "bg-surface-elevated": {
      light: "oklch(99% 0.003 260)",
      dark: "oklch(22% 0.016 260)",
    },
    "bg-surface-overlay": {
      light: "oklch(100% 0 0 / 80%)",
      dark: "oklch(26% 0.018 260)",
    },
    "border-default": {
      light: "oklch(90% 0.008 260)",
      dark: "oklch(28% 0.018 260)",
    },
    "border-subtle": {
      light: "oklch(94% 0.006 260)",
      dark: "oklch(22% 0.014 260 / 60%)",
    },
    "text-primary": {
      light: "oklch(22% 0.015 260)",
      dark: "oklch(96% 0.005 260)",
    },
    "text-secondary": {
      light: "oklch(45% 0.012 260)",
      dark: "oklch(72% 0.008 260)",
    },
    "text-muted": {
      light: "oklch(58% 0.010 260)",
      dark: "oklch(55% 0.010 260)",
    },
    "accent-primary": {
      light: "oklch(52% 0.12 195)",
      dark: "oklch(72% 0.11 195)",
    },
    "accent-hover": {
      light: "oklch(58% 0.13 195)",
      dark: "oklch(78% 0.12 195)",
    },
    "accent-subtle": {
      light: "oklch(94% 0.04 195)",
      dark: "oklch(28% 0.06 195)",
    },
    "accent-foreground": {
      light: "oklch(100% 0 0)",
      dark: "oklch(14% 0.02 260)",
    },
    "status-success": {
      light: "oklch(55% 0.14 155)",
      dark: "oklch(72% 0.12 155)",
    },
    "status-warning": {
      light: "oklch(72% 0.14 85)",
      dark: "oklch(80% 0.12 85)",
    },
    "status-error": {
      light: "oklch(55% 0.18 25)",
      dark: "oklch(70% 0.16 25)",
    },
  },
  layout: {
    sidebar: "280/88",
    topbar: "72px",
    grid: "12-col asymmetric bento",
    contentMaxWidth: "1280px",
    contentPadding: "24px",
    sectionGap: "32px",
  },
  shell: {
    sidebarPadding: "16px horizontal, 24px top, 16px bottom",
    navItemHeight: "44px",
    navItemRadius: "12px",
    navItemGap: "4px",
    navGroupGap: "24px",
    iconSize: "20px",
    topbarHeight: "72px",
    topbarPadding: "24px desktop, 16px mobile",
    actionTarget: "44px",
    searchMaxWidth: "400px",
  },
  interactions: [
    "Collapsible sidebar persisted to localStorage (uirefine-sidebar)",
    "Theme toggle with html.dark class and localStorage (uirefine-theme)",
    "Range filter: 24h / 7d / 30d updates KPI metrics and chart",
    "Environment filter: Production / Staging / All scopes data",
    "Nav items: hover, active, focus-visible states",
    "Icon buttons: 44px touch targets with hover and focus rings",
    "Status pills: dot + glow for success/warning/error",
    "300ms ease-out sidebar width transition synced with main offset",
  ],
};
