export function hexToRgb(hex) {
  const raw = hex.replace("#", "");
  const normalized =
    raw.length === 3
      ? raw
          .split("")
          .map((c) => c + c)
          .join("")
      : raw.slice(0, 6);
  return {
    r: parseInt(normalized.slice(0, 2), 16),
    g: parseInt(normalized.slice(2, 4), 16),
    b: parseInt(normalized.slice(4, 6), 16),
  };
}

export function rgbaFromHex(hex, alpha) {
  const { r, g, b } = hexToRgb(hex);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

export function adjustHex(hex, amount) {
  const { r, g, b } = hexToRgb(hex);
  const shift = (channel) =>
    Math.round(Math.min(255, Math.max(0, channel + amount * 2.55)));
  const toHex = (n) => n.toString(16).padStart(2, "0");
  return `#${toHex(shift(r))}${toHex(shift(g))}${toHex(shift(b))}`;
}

export function buildCustomAccentOverrides(pageId, hex) {
  switch (pageId) {
    case "glass-ui":
      return {
        "--glass-accent-primary": hex,
        "--glass-accent-primary-end": adjustHex(hex, 8),
        "--glass-chart-stroke": hex,
        "--glass-chart-fill-start": rgbaFromHex(hex, 0.35),
        "--glass-chart-fill-end": rgbaFromHex(hex, 0),
      };
    case "proui":
      return {
        "--chart-income": hex,
        "--chart-expense": adjustHex(hex, -35),
      };
    case "ui-refine":
      return {
        "accent-primary": hex,
        "accent-hover": adjustHex(hex, 10),
        "accent-subtle": rgbaFromHex(hex, 0.18),
      };
    default:
      return {};
  }
}

export function buildCustomBgOverrides(pageId, hex, theme) {
  const isLight = theme === "light";

  switch (pageId) {
    case "glass-ui":
      return {
        "--glass-aurora-3": hex,
        "--glass-aurora-1": adjustHex(hex, isLight ? 12 : -10),
        "--glass-aurora-2": adjustHex(hex, isLight ? 6 : -5),
      };
    case "proui":
      return {
        "--proui-canvas": hex,
        "--proui-glow-a": rgbaFromHex(hex, isLight ? 0.38 : 0.45),
        "--proui-glow-b": rgbaFromHex(hex, isLight ? 0.28 : 0.24),
        "--proui-glow-c": rgbaFromHex(hex, isLight ? 0.22 : 0.3),
      };
    case "ui-refine":
      return {
        "bg-canvas": hex,
        "bg-surface": adjustHex(hex, isLight ? -5 : 8),
        "bg-surface-elevated": adjustHex(hex, isLight ? -10 : 14),
        "glow-accent": rgbaFromHex(hex, isLight ? 0.12 : 0.18),
      };
    default:
      return {};
  }
}
