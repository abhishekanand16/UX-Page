import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Copy, Moon, Palette, Sun, X } from "lucide-react";
import { ACCENT_PALETTES, BG_PALETTES, CUSTOM_PALETTE_ID } from "../config/palettes";

const PAGES = [
  { id: "glass-ui", label: "Glass-UI" },
  { id: "proui", label: "ProUI" },
  { id: "ui-refine", label: "UI-refine" },
];

function PaletteChip({ label, swatch, active, onClick }) {
  return (
    <button
      type="button"
      className={`showcase-palette-chip${active ? " showcase-palette-chip-active" : ""}`}
      onClick={onClick}
      aria-pressed={active}
    >
      <span
        className="showcase-palette-chip-swatch"
        style={{ background: swatch }}
        aria-hidden="true"
      />
      <span className="showcase-palette-chip-label">{label}</span>
    </button>
  );
}

function CustomColorPicker({ label, value, active, onSelect, onChange }) {
  const inputRef = useRef(null);

  return (
    <div
      className={`showcase-custom-color${active ? " showcase-custom-color-active" : ""}`}
    >
      <button
        type="button"
        className="showcase-custom-color-trigger"
        onClick={() => {
          onSelect();
          inputRef.current?.click();
        }}
        aria-pressed={active}
      >
        <span
          className="showcase-palette-chip-swatch"
          style={{ background: value }}
          aria-hidden="true"
        />
        <span className="showcase-palette-chip-label">{label}</span>
      </button>
      <input
        ref={inputRef}
        type="color"
        className="showcase-color-input"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label={`${label} color picker`}
      />
      <span className="showcase-custom-color-value">{value.toUpperCase()}</span>
    </div>
  );
}

function useIsMobile(breakpoint = 768) {
  const [isMobile, setIsMobile] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia(`(max-width: ${breakpoint}px)`).matches
  );

  useEffect(() => {
    const mq = window.matchMedia(`(max-width: ${breakpoint}px)`);
    const handler = (event) => setIsMobile(event.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, [breakpoint]);

  return isMobile;
}

export default function ShowcaseHeader({
  activePage,
  onPageChange,
  theme,
  onThemeChange,
  accentId,
  bgId,
  customAccent,
  customBg,
  onAccentChange,
  onBgChange,
  onCustomAccentChange,
  onCustomBgChange,
  onCopyConfig,
  settingsOpen,
  onSettingsToggle,
  copyFeedback,
}) {
  const panelRef = useRef(null);
  const isMobile = useIsMobile();
  const accentPresets = ACCENT_PALETTES[activePage] ?? {};
  const bgPresets = BG_PALETTES[activePage] ?? {};
  const isDark = theme === "dark";

  useEffect(() => {
    if (!settingsOpen || isMobile) return;
    const handleClick = (e) => {
      if (panelRef.current && !panelRef.current.contains(e.target)) {
        onSettingsToggle(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [settingsOpen, onSettingsToggle, isMobile]);

  useEffect(() => {
    if (!settingsOpen || !isMobile) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [settingsOpen, isMobile]);

  const panelContent = settingsOpen ? (
    <>
      <div
        className="showcase-panel-backdrop"
        aria-hidden="true"
        onClick={() => onSettingsToggle(false)}
      />
      <div className="showcase-panel" role="dialog" aria-label="Color palettes">
        <div className="showcase-panel-header">
          <div>
            <h3 className="showcase-panel-title">Color Palettes</h3>
            <p className="showcase-panel-subtitle">
              Pick accent and background for {PAGES.find((p) => p.id === activePage)?.label}
            </p>
          </div>
          <button
            type="button"
            className="showcase-icon-btn showcase-icon-btn-sm"
            aria-label="Close palettes"
            onClick={() => onSettingsToggle(false)}
          >
            <X size={14} />
          </button>
        </div>

        <p className="showcase-panel-label">Accent</p>
        <div className="showcase-palette-chips">
          {Object.entries(accentPresets).map(([id, preset]) => (
            <PaletteChip
              key={id}
              label={preset.label}
              swatch={preset.swatch}
              active={accentId === id}
              onClick={() => onAccentChange(id)}
            />
          ))}
        </div>
        <CustomColorPicker
          label="Custom accent"
          value={customAccent}
          active={accentId === CUSTOM_PALETTE_ID}
          onSelect={() => onAccentChange(CUSTOM_PALETTE_ID)}
          onChange={onCustomAccentChange}
        />

        <p className="showcase-panel-label">Background</p>
        <div className="showcase-palette-chips">
          {Object.entries(bgPresets).map(([id, preset]) => (
            <PaletteChip
              key={id}
              label={preset.label}
              swatch={preset.swatch}
              active={bgId === id}
              onClick={() => onBgChange(id)}
            />
          ))}
        </div>
        <CustomColorPicker
          label="Custom background"
          value={customBg}
          active={bgId === CUSTOM_PALETTE_ID}
          onSelect={() => onBgChange(CUSTOM_PALETTE_ID)}
          onChange={onCustomBgChange}
        />
      </div>
    </>
  ) : null;

  return (
    <header className="showcase-header">
      <div className="showcase-header-brand">
        <span className="showcase-brand-mark" aria-hidden="true" />
        <span className="showcase-brand-text">UI Skills</span>
      </div>

      <div className="showcase-header-center">
        <div className="showcase-tab-group" role="tablist" aria-label="Dashboard themes">
          {PAGES.map((page) => (
            <button
              key={page.id}
              type="button"
              role="tab"
              aria-selected={activePage === page.id}
              className={`showcase-tab ${
                activePage === page.id
                  ? "showcase-tab-active"
                  : "showcase-tab-inactive"
              }`}
              onClick={() => onPageChange(page.id)}
            >
              {page.label}
            </button>
          ))}
        </div>

        <div className="showcase-header-divider showcase-header-divider-desktop" aria-hidden="true" />

        <button
          type="button"
          className="showcase-theme-toggle showcase-theme-toggle-desktop"
          onClick={() => onThemeChange(isDark ? "light" : "dark")}
          aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
        >
          {isDark ? <Sun size={16} strokeWidth={2} /> : <Moon size={16} strokeWidth={2} />}
        </button>
      </div>

      <div className="showcase-header-actions" ref={panelRef}>
        <button
          type="button"
          className="showcase-theme-toggle showcase-theme-toggle-mobile"
          onClick={() => onThemeChange(isDark ? "light" : "dark")}
          aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
        >
          {isDark ? <Sun size={16} strokeWidth={2} /> : <Moon size={16} strokeWidth={2} />}
        </button>

        <button
          type="button"
          className="showcase-icon-btn"
          aria-label="Color palettes"
          aria-expanded={settingsOpen}
          onClick={() => onSettingsToggle(!settingsOpen)}
        >
          <Palette size={18} />
        </button>

        <button
          type="button"
          className="showcase-icon-btn"
          aria-label="Copy page config for agent replication"
          onClick={onCopyConfig}
        >
          <Copy size={18} />
        </button>

        {!isMobile && panelContent}

        {copyFeedback && (
          <span className="showcase-copy-hint">Copied!</span>
        )}
      </div>

      {isMobile && settingsOpen && createPortal(panelContent, document.body)}
    </header>
  );
}
