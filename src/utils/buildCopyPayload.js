import { glassUIConfig } from "../config/glass-ui-config";
import { proUIConfig } from "../config/proui-config";
import { uiRefineConfig } from "../config/ui-refine-config";
import { ACCENT_PALETTES, BG_PALETTES } from "../config/palettes";

const CONFIG_MAP = {
  "glass-ui": glassUIConfig,
  proui: proUIConfig,
  "ui-refine": uiRefineConfig,
};

function mergeTokens(baseTokens, overrides, pageId) {
  if (pageId === "ui-refine") {
    const merged = {};
    for (const [key, val] of Object.entries(baseTokens)) {
      merged[key] = {
        light: overrides[key] ?? val.light,
        dark: overrides[key] ?? val.dark,
      };
    }
    return merged;
  }

  return { ...baseTokens, ...overrides };
}

export function buildCopyPayload({
  pageId,
  accentId,
  bgId,
  customAccent,
  customBg,
  paletteOverrides,
  theme,
}) {
  const config = CONFIG_MAP[pageId];
  const accentPreset = ACCENT_PALETTES[pageId]?.[accentId];
  const bgPreset = BG_PALETTES[pageId]?.[bgId];

  const payload = {
    _meta: {
      generated: new Date().toISOString(),
      purpose:
        "Paste this block to an AI agent to replicate the visible dashboard. This is a curated snippet — not the full skill document.",
      activePage: pageId,
      accentPalette:
        accentId === "custom" ? `Custom (${customAccent})` : accentPreset?.label ?? accentId,
      backgroundPalette:
        bgId === "custom" ? `Custom (${customBg})` : bgPreset?.label ?? bgId,
      theme,
    },
    skill: config.skill,
    profile: config.profile,
    replicationSnippet: config.snippet,
    layout: config.layout,
    shell: config.shell ?? undefined,
    materials: config.materials ?? undefined,
    interactions: config.interactions,
    activeTokens: mergeTokens(
      config.tokens,
      paletteOverrides,
      pageId
    ),
    paletteOverrides,
    agentInstructions: [
      `Build a ${config.skill} dashboard matching profile "${config.profile}".`,
      "Use the replicationSnippet as the primary design contract — do not invent a second token system.",
      "Apply activeTokens and paletteOverrides to CSS variables / theme surfaces.",
      `Respect layout: ${JSON.stringify(config.layout)}.`,
      "Implement all listed interactions with working state — no dead controls.",
      "Dual theme (light/dark) required; touch targets ≥44px for icon buttons.",
    ].join("\n"),
  };

  return payload;
}

export function formatCopyText(payload) {
  const header = `# UI Skill Showcase — Agent Replication Pack
# Skill: ${payload.skill} | Profile: ${payload.profile}
# Theme: ${payload._meta.theme} | Accent: ${payload._meta.accentPalette} | Background: ${payload._meta.backgroundPalette}
# Generated: ${payload._meta.generated}

`;
  const instructions = `## Agent Instructions
${payload.agentInstructions}

`;
  const snippet = `## Replication Snippet (curated — not full skill)
${payload.replicationSnippet}

`;
  const tokens = `## Active Tokens
${JSON.stringify(payload.activeTokens, null, 2)}

`;
  const overrides =
    Object.keys(payload.paletteOverrides).length > 0
      ? `## Palette Overrides
${JSON.stringify(payload.paletteOverrides, null, 2)}

`
      : "";
  const layout = `## Layout
${JSON.stringify(payload.layout, null, 2)}

`;
  const interactions = `## Required Interactions
${payload.interactions.map((i) => `- ${i}`).join("\n")}
`;

  return header + instructions + snippet + tokens + overrides + layout + interactions;
}
