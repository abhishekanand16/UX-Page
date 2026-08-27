import {
  buildCustomAccentOverrides,
  buildCustomBgOverrides,
} from "../utils/paletteColors";

export const ACCENT_PALETTES = {
  "glass-ui": {
    default: {
      label: "Oceanic",
      swatch: "linear-gradient(135deg, oklch(60% 0.2 240), oklch(70% 0.1 220))",
      overrides: {},
    },
    violet: {
      label: "Violet",
      swatch: "linear-gradient(135deg, oklch(58% 0.22 290), oklch(68% 0.14 280))",
      overrides: {
        "--glass-accent-primary": "oklch(58% 0.22 290)",
        "--glass-accent-primary-end": "oklch(68% 0.14 280)",
        "--glass-chart-stroke": "oklch(65% 0.18 290)",
        "--glass-chart-fill-start": "oklch(58% 0.22 290 / 0.35)",
        "--glass-chart-fill-end": "oklch(58% 0.22 290 / 0)",
      },
    },
    emerald: {
      label: "Emerald",
      swatch: "linear-gradient(135deg, oklch(62% 0.18 155), oklch(72% 0.12 145))",
      overrides: {
        "--glass-accent-primary": "oklch(62% 0.18 155)",
        "--glass-accent-primary-end": "oklch(72% 0.12 145)",
        "--glass-chart-stroke": "oklch(65% 0.18 145)",
        "--glass-chart-fill-start": "oklch(62% 0.18 155 / 0.35)",
        "--glass-chart-fill-end": "oklch(62% 0.18 155 / 0)",
      },
    },
    sunset: {
      label: "Sunset",
      swatch: "linear-gradient(135deg, oklch(62% 0.2 35), oklch(72% 0.14 55))",
      overrides: {
        "--glass-accent-primary": "oklch(62% 0.2 35)",
        "--glass-accent-primary-end": "oklch(72% 0.14 55)",
        "--glass-chart-stroke": "oklch(65% 0.18 35)",
        "--glass-chart-fill-start": "oklch(62% 0.2 35 / 0.35)",
        "--glass-chart-fill-end": "oklch(62% 0.2 35 / 0)",
      },
    },
  },
  proui: {
    default: {
      label: "Creator",
      swatch: "linear-gradient(135deg, #4a78ff, #2a5bff)",
      overrides: {},
    },
    neon: {
      label: "Neon",
      swatch: "linear-gradient(135deg, #00E5FF, #FF4081)",
      overrides: {
        "--chart-income": "#00E5FF",
        "--chart-expense": "#FF4081",
      },
    },
    earth: {
      label: "Earth",
      swatch: "linear-gradient(135deg, #8BC34A, #FF7043)",
      overrides: {
        "--chart-income": "#8BC34A",
        "--chart-expense": "#FF7043",
      },
    },
    mono: {
      label: "Mono",
      swatch: "linear-gradient(135deg, #B0BEC5, #78909C)",
      overrides: {
        "--chart-income": "#B0BEC5",
        "--chart-expense": "#78909C",
      },
    },
  },
  "ui-refine": {
    default: {
      label: "Teal",
      swatch: "linear-gradient(135deg, oklch(52% 0.12 195), oklch(72% 0.11 195))",
      overrides: {},
    },
    cobalt: {
      label: "Cobalt",
      swatch: "linear-gradient(135deg, oklch(58% 0.14 250), oklch(65% 0.15 250))",
      overrides: {
        "accent-primary": "oklch(58% 0.14 250)",
        "accent-hover": "oklch(65% 0.15 250)",
        "accent-subtle": "oklch(28% 0.06 250)",
      },
    },
    sage: {
      label: "Sage",
      swatch: "linear-gradient(135deg, oklch(58% 0.12 145), oklch(65% 0.13 145))",
      overrides: {
        "accent-primary": "oklch(58% 0.12 145)",
        "accent-hover": "oklch(65% 0.13 145)",
        "accent-subtle": "oklch(28% 0.06 145)",
      },
    },
    rose: {
      label: "Rose",
      swatch: "linear-gradient(135deg, oklch(58% 0.14 15), oklch(65% 0.15 15))",
      overrides: {
        "accent-primary": "oklch(58% 0.14 15)",
        "accent-hover": "oklch(65% 0.15 15)",
        "accent-subtle": "oklch(28% 0.06 15)",
      },
    },
  },
};

export const BG_PALETTES = {
  "glass-ui": {
    default: {
      label: "Aurora Void",
      swatch: "linear-gradient(135deg, oklch(18% 0.06 260), oklch(12% 0.05 220))",
      overrides: {
        light: {
          "--glass-aurora-1": "oklch(85% 0.08 240)",
          "--glass-aurora-2": "oklch(90% 0.06 280)",
          "--glass-aurora-3": "oklch(88% 0.05 200)",
        },
        dark: {
          "--glass-aurora-1": "oklch(18% 0.06 260)",
          "--glass-aurora-2": "oklch(14% 0.08 280)",
          "--glass-aurora-3": "oklch(12% 0.05 220)",
        },
      },
    },
    midnight: {
      label: "Midnight",
      swatch: "linear-gradient(135deg, oklch(16% 0.04 260), oklch(10% 0.03 280))",
      overrides: {
        light: {
          "--glass-aurora-1": "oklch(82% 0.04 260)",
          "--glass-aurora-2": "oklch(88% 0.03 280)",
          "--glass-aurora-3": "oklch(90% 0.02 260)",
        },
        dark: {
          "--glass-aurora-1": "oklch(16% 0.04 260)",
          "--glass-aurora-2": "oklch(12% 0.05 280)",
          "--glass-aurora-3": "oklch(8% 0.03 260)",
        },
      },
    },
    forest: {
      label: "Forest",
      swatch: "linear-gradient(135deg, oklch(16% 0.06 155), oklch(10% 0.04 145))",
      overrides: {
        light: {
          "--glass-aurora-1": "oklch(88% 0.06 155)",
          "--glass-aurora-2": "oklch(92% 0.04 145)",
          "--glass-aurora-3": "oklch(94% 0.03 160)",
        },
        dark: {
          "--glass-aurora-1": "oklch(16% 0.06 155)",
          "--glass-aurora-2": "oklch(12% 0.05 145)",
          "--glass-aurora-3": "oklch(9% 0.04 160)",
        },
      },
    },
    ember: {
      label: "Ember",
      swatch: "linear-gradient(135deg, oklch(18% 0.08 35), oklch(11% 0.06 25))",
      overrides: {
        light: {
          "--glass-aurora-1": "oklch(90% 0.06 35)",
          "--glass-aurora-2": "oklch(92% 0.05 25)",
          "--glass-aurora-3": "oklch(94% 0.03 40)",
        },
        dark: {
          "--glass-aurora-1": "oklch(18% 0.08 35)",
          "--glass-aurora-2": "oklch(13% 0.07 25)",
          "--glass-aurora-3": "oklch(10% 0.05 40)",
        },
      },
    },
  },
  proui: {
    default: {
      label: "Creator Canvas",
      swatch: "linear-gradient(135deg, #0a0a0c, #1a1a24)",
      overrides: {
        light: {
          "--proui-canvas": "#f3f1ed",
          "--proui-glow-a": "rgba(243, 217, 204, 0.42)",
          "--proui-glow-b": "rgba(217, 228, 240, 0.32)",
          "--proui-glow-c": "rgba(220, 235, 221, 0.28)",
        },
        dark: {
          "--proui-canvas": "#0a0a0c",
          "--proui-glow-a": "rgba(120, 80, 200, 0.42)",
          "--proui-glow-b": "rgba(74, 108, 255, 0.22)",
          "--proui-glow-c": "rgba(80, 40, 120, 0.28)",
        },
      },
    },
    charcoal: {
      label: "Charcoal",
      swatch: "linear-gradient(135deg, #121218, #0c0c10)",
      overrides: {
        light: {
          "--proui-canvas": "#eceef2",
          "--proui-glow-a": "rgba(180, 190, 210, 0.4)",
          "--proui-glow-b": "rgba(150, 165, 190, 0.28)",
          "--proui-glow-c": "rgba(120, 130, 160, 0.22)",
        },
        dark: {
          "--proui-canvas": "#121218",
          "--proui-glow-a": "rgba(90, 100, 140, 0.38)",
          "--proui-glow-b": "rgba(60, 70, 110, 0.26)",
          "--proui-glow-c": "rgba(40, 48, 80, 0.32)",
        },
      },
    },
    sand: {
      label: "Sand",
      swatch: "linear-gradient(135deg, #f5f0e8, #ebe4d8)",
      overrides: {
        light: {
          "--proui-canvas": "#f5f0e8",
          "--proui-glow-a": "rgba(220, 190, 150, 0.38)",
          "--proui-glow-b": "rgba(200, 180, 140, 0.28)",
          "--proui-glow-c": "rgba(180, 160, 120, 0.22)",
        },
        dark: {
          "--proui-canvas": "#1a1814",
          "--proui-glow-a": "rgba(180, 140, 90, 0.32)",
          "--proui-glow-b": "rgba(140, 100, 60, 0.24)",
          "--proui-glow-c": "rgba(100, 70, 40, 0.28)",
        },
      },
    },
    ink: {
      label: "Ink",
      swatch: "linear-gradient(135deg, #080810, #101020)",
      overrides: {
        light: {
          "--proui-canvas": "#eef0f8",
          "--proui-glow-a": "rgba(190, 200, 230, 0.4)",
          "--proui-glow-b": "rgba(160, 175, 220, 0.28)",
          "--proui-glow-c": "rgba(130, 145, 200, 0.22)",
        },
        dark: {
          "--proui-canvas": "#080810",
          "--proui-glow-a": "rgba(40, 50, 120, 0.42)",
          "--proui-glow-b": "rgba(30, 40, 100, 0.3)",
          "--proui-glow-c": "rgba(20, 25, 80, 0.34)",
        },
      },
    },
  },
  "ui-refine": {
    default: {
      label: "Zinc",
      swatch: "linear-gradient(135deg, oklch(14% 0.012 260), oklch(18% 0.014 260))",
      overrides: {
        light: {
          "bg-canvas": "oklch(98% 0.004 260)",
          "bg-surface": "oklch(100% 0 0)",
          "bg-surface-elevated": "oklch(99% 0.003 260)",
        },
        dark: {
          "bg-canvas": "oklch(14% 0.012 260)",
          "bg-surface": "oklch(18% 0.014 260)",
          "bg-surface-elevated": "oklch(22% 0.016 260)",
        },
      },
    },
    slate: {
      label: "Slate",
      swatch: "linear-gradient(135deg, oklch(16% 0.02 250), oklch(20% 0.022 250))",
      overrides: {
        light: {
          "bg-canvas": "oklch(97% 0.008 250)",
          "bg-surface": "oklch(99% 0.004 250)",
          "bg-surface-elevated": "oklch(96% 0.01 250)",
        },
        dark: {
          "bg-canvas": "oklch(16% 0.02 250)",
          "bg-surface": "oklch(20% 0.022 250)",
          "bg-surface-elevated": "oklch(24% 0.024 250)",
        },
      },
    },
    warm: {
      label: "Warm",
      swatch: "linear-gradient(135deg, oklch(16% 0.02 55), oklch(20% 0.018 45))",
      overrides: {
        light: {
          "bg-canvas": "oklch(97% 0.01 55)",
          "bg-surface": "oklch(99% 0.006 55)",
          "bg-surface-elevated": "oklch(96% 0.012 55)",
        },
        dark: {
          "bg-canvas": "oklch(16% 0.02 55)",
          "bg-surface": "oklch(20% 0.018 45)",
          "bg-surface-elevated": "oklch(24% 0.016 50)",
        },
      },
    },
    graphite: {
      label: "Graphite",
      swatch: "linear-gradient(135deg, oklch(12% 0.008 260), oklch(16% 0.01 260))",
      overrides: {
        light: {
          "bg-canvas": "oklch(96% 0.003 260)",
          "bg-surface": "oklch(98% 0.002 260)",
          "bg-surface-elevated": "oklch(94% 0.004 260)",
        },
        dark: {
          "bg-canvas": "oklch(12% 0.008 260)",
          "bg-surface": "oklch(16% 0.01 260)",
          "bg-surface-elevated": "oklch(20% 0.012 260)",
        },
      },
    },
  },
};

export const CUSTOM_PALETTE_ID = "custom";

export const DEFAULT_CUSTOM_COLORS = {
  "glass-ui": { accent: "#4a90d9", bg: "#0e1420" },
  proui: { accent: "#4a6cff", bg: "#0a0a0c" },
  "ui-refine": { accent: "#2dd4bf", bg: "#141820" },
};

export const PALETTE_CSS_KEYS = {
  "glass-ui": [
    "--glass-aurora-1",
    "--glass-aurora-2",
    "--glass-aurora-3",
    "--glass-accent-primary",
    "--glass-accent-primary-end",
    "--glass-chart-stroke",
    "--glass-chart-fill-start",
    "--glass-chart-fill-end",
  ],
  proui: [
    "--proui-canvas",
    "--proui-glow-a",
    "--proui-glow-b",
    "--proui-glow-c",
    "--chart-income",
    "--chart-expense",
  ],
  "ui-refine": [
    "--color-bg-canvas",
    "--color-bg-surface",
    "--color-bg-surface-elevated",
    "--color-glow-accent",
    "--color-accent-primary",
    "--color-accent-hover",
    "--color-accent-subtle",
  ],
};

export const PALETTE_DEFAULTS = {
  "glass-ui": {
    accent: "default",
    bg: "default",
    customAccent: DEFAULT_CUSTOM_COLORS["glass-ui"].accent,
    customBg: DEFAULT_CUSTOM_COLORS["glass-ui"].bg,
  },
  proui: {
    accent: "default",
    bg: "default",
    customAccent: DEFAULT_CUSTOM_COLORS.proui.accent,
    customBg: DEFAULT_CUSTOM_COLORS.proui.bg,
  },
  "ui-refine": {
    accent: "default",
    bg: "default",
    customAccent: DEFAULT_CUSTOM_COLORS["ui-refine"].accent,
    customBg: DEFAULT_CUSTOM_COLORS["ui-refine"].bg,
  },
};

/** @deprecated use ACCENT_PALETTES — kept for copy payload compat */
export const PALETTE_PRESETS = ACCENT_PALETTES;

export function resolvePaletteOverrides(
  pageId,
  accentId,
  bgId,
  theme,
  customColors = {}
) {
  const mode = theme === "light" ? "light" : "dark";

  let accent = {};
  if (accentId === CUSTOM_PALETTE_ID && customColors.accent) {
    accent = buildCustomAccentOverrides(pageId, customColors.accent);
  } else {
    accent = ACCENT_PALETTES[pageId]?.[accentId]?.overrides ?? {};
  }

  let bg = {};
  if (bgId === CUSTOM_PALETTE_ID && customColors.bg) {
    bg = buildCustomBgOverrides(pageId, customColors.bg, theme);
  } else {
    const bgPreset = BG_PALETTES[pageId]?.[bgId];
    bg = bgPreset?.overrides?.[mode] ?? bgPreset?.overrides ?? {};
  }

  return { ...bg, ...accent };
}

export function normalizePaletteState(stored) {
  const result = JSON.parse(JSON.stringify(PALETTE_DEFAULTS));
  if (!stored || typeof stored !== "object") return result;

  for (const pageId of Object.keys(PALETTE_DEFAULTS)) {
    const val = stored[pageId];
    if (typeof val === "string") {
      result[pageId] = {
        ...result[pageId],
        accent: val,
        bg: "default",
      };
    } else if (val && typeof val === "object") {
      result[pageId] = {
        accent: val.accent ?? result[pageId].accent,
        bg: val.bg ?? result[pageId].bg,
        customAccent:
          val.customAccent ??
          DEFAULT_CUSTOM_COLORS[pageId]?.accent ??
          result[pageId].customAccent,
        customBg:
          val.customBg ??
          DEFAULT_CUSTOM_COLORS[pageId]?.bg ??
          result[pageId].customBg,
      };
    }
  }
  return result;
}
