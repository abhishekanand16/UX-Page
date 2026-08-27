export function toCssKey(key, prefix = "") {
  if (key.startsWith("--")) return key;
  if (prefix) return `${prefix}${key}`;
  return key;
}

export function applyPaletteOverrides(el, overrides, keysToClear = [], prefix = "") {
  if (!el) return;

  keysToClear.forEach((key) => {
    el.style.removeProperty(toCssKey(key, prefix));
  });

  Object.entries(overrides).forEach(([key, value]) => {
    el.style.setProperty(toCssKey(key, prefix), value);
  });
}
