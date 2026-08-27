import { useCallback, useEffect, useMemo, useState } from "react";
import ShowcaseHeader from "./components/ShowcaseHeader";
import GlassUIDashboard from "./dashboards/GlassUIDashboard";
import ProUIDashboard from "./dashboards/ProUIDashboard";
import UIRefineDashboard from "./dashboards/UIRefineDashboard";
import {
  normalizePaletteState,
  PALETTE_DEFAULTS,
  resolvePaletteOverrides,
} from "./config/palettes";
import {
  buildCopyPayload,
  formatCopyText,
} from "./utils/buildCopyPayload";

const PAGE_KEY = "showcase-active-page";
const PALETTE_KEY = "showcase-palette";
const THEME_KEY = "showcase-theme";

function readStored(key, fallback) {
  try {
    const val = localStorage.getItem(key);
    return val ? JSON.parse(val) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [activePage, setActivePage] = useState(() =>
    localStorage.getItem(PAGE_KEY) || "glass-ui"
  );
  const [paletteByPage, setPaletteByPage] = useState(() =>
    normalizePaletteState(readStored(PALETTE_KEY, PALETTE_DEFAULTS))
  );
  const [theme, setTheme] = useState(() => {
    const stored = localStorage.getItem(THEME_KEY);
    if (stored === "light" || stored === "dark") return stored;
    return matchMedia("(prefers-color-scheme: light)").matches
      ? "light"
      : "dark";
  });
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [copyFeedback, setCopyFeedback] = useState(false);
  const [mounted, setMounted] = useState(false);

  const pagePalette = paletteByPage[activePage] ?? PALETTE_DEFAULTS[activePage];
  const { accent: accentId, bg: bgId, customAccent, customBg } = pagePalette;

  const paletteOverrides = useMemo(
    () =>
      resolvePaletteOverrides(activePage, accentId, bgId, theme, {
        accent: customAccent,
        bg: customBg,
      }),
    [activePage, accentId, bgId, theme, customAccent, customBg]
  );

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    localStorage.setItem(PAGE_KEY, activePage);
  }, [activePage]);

  useEffect(() => {
    localStorage.setItem(PALETTE_KEY, JSON.stringify(paletteByPage));
  }, [paletteByPage]);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    document.documentElement.style.colorScheme = theme;
    localStorage.setItem(THEME_KEY, theme);
  }, [theme]);

  const handlePageChange = useCallback((pageId) => {
    setActivePage(pageId);
    setSettingsOpen(false);
  }, []);

  const updatePagePalette = useCallback(
    (patch) => {
      setPaletteByPage((prev) => ({
        ...prev,
        [activePage]: { ...prev[activePage], ...patch },
      }));
    },
    [activePage]
  );

  const handleAccentChange = useCallback(
    (id) => updatePagePalette({ accent: id }),
    [updatePagePalette]
  );

  const handleBgChange = useCallback(
    (id) => updatePagePalette({ bg: id }),
    [updatePagePalette]
  );

  const handleCustomAccentChange = useCallback(
    (color) => updatePagePalette({ customAccent: color, accent: "custom" }),
    [updatePagePalette]
  );

  const handleCustomBgChange = useCallback(
    (color) => updatePagePalette({ customBg: color, bg: "custom" }),
    [updatePagePalette]
  );

  const handleCopyConfig = useCallback(async () => {
    const payload = buildCopyPayload({
      pageId: activePage,
      accentId,
      bgId,
      customAccent,
      customBg,
      paletteOverrides,
      theme,
    });
    const text = formatCopyText(payload);

    try {
      await navigator.clipboard.writeText(text);
      setCopyFeedback(true);
      setTimeout(() => setCopyFeedback(false), 2000);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopyFeedback(true);
      setTimeout(() => setCopyFeedback(false), 2000);
    }
  }, [activePage, accentId, bgId, customAccent, customBg, paletteOverrides, theme]);

  const dashboardProps = useMemo(
    () => ({
      theme,
      paletteOverrides,
      onThemeChange: setTheme,
    }),
    [theme, paletteOverrides]
  );

  return (
    <div className="showcase-shell">
      <ShowcaseHeader
        activePage={activePage}
        onPageChange={handlePageChange}
        theme={theme}
        onThemeChange={setTheme}
        accentId={accentId}
        bgId={bgId}
        customAccent={customAccent}
        customBg={customBg}
        onAccentChange={handleAccentChange}
        onBgChange={handleBgChange}
        onCustomAccentChange={handleCustomAccentChange}
        onCustomBgChange={handleCustomBgChange}
        onCopyConfig={handleCopyConfig}
        settingsOpen={settingsOpen}
        onSettingsToggle={setSettingsOpen}
        copyFeedback={copyFeedback}
      />

      <div className="showcase-dashboard-viewport">
        {mounted && activePage === "glass-ui" && (
          <GlassUIDashboard {...dashboardProps} />
        )}
        {mounted && activePage === "proui" && (
          <ProUIDashboard {...dashboardProps} />
        )}
        {mounted && activePage === "ui-refine" && (
          <UIRefineDashboard {...dashboardProps} />
        )}
      </div>

      {copyFeedback && (
        <div className="showcase-toast" role="status">
          Config copied — paste to an agent to replicate this view
        </div>
      )}
    </div>
  );
}
