export const proUIConfig = {
  skill: "ProUI",
  profile: "Spatial Glass / Creator Analytics",
  snippet: [
    "Clear glass cards — no colored fills inside panels; color lives on canvas bloom and chrome.",
    "Dark canvas #0A0A0C + 8px dot mesh; light #F3F1ED with no dots.",
    "Ambient violet/blue radial gradients behind cards so frost refracts bloom.",
    "Active nav/range: inverted pill (dark=white/black text, light=black/white text).",
    "Hero money as LED cells — one cell per $, digit, comma, decimal; 5×3 dot matrix above.",
    "Platform row (YouTube/TikTok/All) in a separate frosted capsule, not inside hero.",
    "Chart fills from CSS vars --chart-income / --chart-expense; read at runtime.",
    "Card radius 44px; sidebar stadium pills 50×50 r30; FAB electric blue (dark) / olive (light).",
    "Motion 220ms cubic-bezier(0.22, 1, 0.36, 1); never use isolation:isolate on glass.",
    "State: view, range, platform, series toggles, brand filter, theme — all must restamp UI.",
  ].join("\n"),
  tokens: {
    canvas: { dark: "#0A0A0C", light: "#F3F1ED" },
    dotMesh: { dark: "8px white micro-dots", light: "none" },
    glass: {
      dark: "blur(56px) saturate(2) + rgba(255,255,255,0.035)",
      light: "blur(44px) saturate(1.85) + rgba(255,255,255,0.18)",
    },
    chart: {
      dark: { income: "#4A6CFF", expense: "#E8458A" },
      light: { income: "#5A6D26", expense: "#C96B5A" },
    },
    cssVars: [
      "--radius-card",
      "--motion-base",
      "--motion-ease",
      "--chart-income",
      "--chart-expense",
    ],
  },
  layout: {
    sidebar: "60px rail + stadium pills",
    cardRadius: "44px",
    hero: "LED + 5×3 dots",
    grid: "60px 1fr shell; hero 1.18fr/0.82fr; analytics 1.35fr/0.65fr",
    maxWidth: "1440px",
    padding: "26px × 34px",
  },
  materials: {
    glass:
      "backdrop-filter blur + saturate + noise ::before + inner rim ::after; no hue in background-color",
    frostChip: "weaker inner chip — rgba(255,255,255,0.06) + blur(12–16px)",
    platformCapsule: "separate frosted pill row outside hero card",
    ledCell: "frosted mono cell per character with dim commas/decimals",
  },
  interactions: [
    "Range pills restamp LED balance, KPIs, chart, and lists",
    "Platform filter (youtube / tiktok / all) narrows series + payment rows",
    "Series pills toggle income/expense bars; at least one must stay on",
    "Brand row/chip isolates brand; Clear filter exits isolation",
    "Chart SVG grouped bars with hover tooltip and click-to-pin period",
    "View tabs: dashboard (all), analytics (hide hero), brands (hide chart)",
    "Theme toggle remaps tokens, chart CSS vars, and persists to localStorage",
  ],
};
