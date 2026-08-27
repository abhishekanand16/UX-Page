export const glassUIConfig = {
  skill: "Glass-UI",
  profile: "Liquid Glass / Apple iOS 26",
  snippet: `# Liquid Glass replication hints (~15 lines)
- Aurora void: radial OKLCH gradients on ::before/::after, never flat bg
- Material ladder: L0 aurora → L1 sidebar (blur 40px, saturate 150%) → L2 cards/topbar (blur 24px) → L3 controls
- Squircle cards: rounded-[32px] + outer border white/20 + inner specular ::after mix-blend-overlay
- OKLCH accents: primary oklch(60% 0.2 240), success oklch(65% 0.18 145), alert oklch(60% 0.2 25)
- Bento grid: grid grid-cols-12 gap-6; hero spans col-span-12 lg:col-span-5
- Shell: sidebar 280px/88px (localStorage glass-sidebar), topbar h-[72px] glass-level-2
- Theme: html.dark class toggle, persist showcase-theme, gate icon swap behind mounted flag
- Charts: SVG fills/strokes via CSS vars (--glass-chart-stroke, --glass-chart-fill-start/end)
- Interactions: filter pills min-h-[44px], glass-icon-btn 44×44, transition-all duration-300 ease-out
- NO animate-in/slide-in-* unless plugin verified; use plain CSS transitions only
- Touch targets ≥44px on all icon-only controls; focus-visible ring on glass surfaces`,
  tokens: {
    accentPrimary: "oklch(60% 0.2 240)",
    accentPrimaryEnd: "oklch(70% 0.1 220)",
    accentSuccess: "oklch(65% 0.18 145)",
    accentAlert: "oklch(60% 0.2 25)",
    textPrimaryLight: "oklch(20% 0 0)",
    textSecondaryLight: "oklch(45% 0 0)",
    textPrimaryDark: "oklch(98% 0 0)",
    textSecondaryDark: "oklch(70% 0 0)",
    cardRadius: "32px",
    sidebarExpanded: "280px",
    sidebarCollapsed: "88px",
    topbarHeight: "72px",
  },
  layout: {
    sidebar: "280/88",
    topbar: "72px",
    grid: "12-col bento",
    cardRadius: "32px",
  },
  materials: {
    auroraVoid: "glass-aurora-void",
    level1: "glass-level-1 backdrop-blur-[40px] saturate-150 border-white/20 dark:border-white/10",
    level2: "glass-level-2 backdrop-blur-[24px] saturate-150 dark:backdrop-blur-[40px] dark:saturate-120",
    level3: "glass-level-3 backdrop-blur-md border-white/30 dark:border-white/15",
    card: "glass-card glass-level-2 rounded-[32px] p-6",
    pill: "glass-pill px-3 py-1 text-xs font-semibold",
    iconBtn: "glass-icon-btn glass-level-3 min-w-[44px] min-h-[44px] rounded-full",
  },
  interactions: [
    "Collapsible sidebar (280px ↔ 88px) persisted in localStorage key glass-sidebar",
    "Theme toggle in topbar (light/dark via html.dark, persisted showcase-theme)",
    "Range filter pills: Week / Month / Quarter — updates KPI metrics",
    "Platform filter: All / Web / Mobile — filters SVG chart series",
    "Sidebar nav with active glow state and tooltip on collapsed hover",
    "Glass activity rows with hover elevation",
    "Search input with inset glass styling",
    "Notifications + avatar icon buttons (44px touch targets)",
  ],
};
