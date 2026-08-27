import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  BarChart3,
  Building2,
  LayoutDashboard,
  Plus,
  TrendingUp,
  Users,
  Youtube,
} from "lucide-react";
import "../styles/proui.css";
import { PALETTE_CSS_KEYS } from "../config/palettes";
import { applyPaletteOverrides } from "../utils/applyPaletteOverrides";

const RANGES = ["week", "month", "quarter"];
const VIEWS = ["dashboard", "analytics", "brands"];
const PLATFORMS = ["youtube", "tiktok", "all"];

const RANGE_MULTIPLIERS = { week: 1, month: 4.2, quarter: 12.8 };

const CHART_DATA = [
  {
    label: "Mon",
    income: { youtube: 4200, tiktok: 2800 },
    expenses: { youtube: 1200, tiktok: 900 },
  },
  {
    label: "Tue",
    income: { youtube: 5100, tiktok: 3200 },
    expenses: { youtube: 1400, tiktok: 1100 },
  },
  {
    label: "Wed",
    income: { youtube: 4800, tiktok: 4100 },
    expenses: { youtube: 1300, tiktok: 1050 },
  },
  {
    label: "Thu",
    income: { youtube: 6200, tiktok: 3600 },
    expenses: { youtube: 1500, tiktok: 1200 },
  },
  {
    label: "Fri",
    income: { youtube: 5800, tiktok: 4800 },
    expenses: { youtube: 1600, tiktok: 1300 },
  },
  {
    label: "Sat",
    income: { youtube: 7200, tiktok: 5400 },
    expenses: { youtube: 1100, tiktok: 950 },
  },
  {
    label: "Sun",
    income: { youtube: 6500, tiktok: 4900 },
    expenses: { youtube: 1000, tiktok: 850 },
  },
];

const PAYMENTS = [
  {
    id: "p1",
    brand: "Nike",
    color: "#E8458A",
    amount: 4200,
    date: "Sep 02",
    platform: "youtube",
  },
  {
    id: "p2",
    brand: "Spotify",
    color: "#1DB954",
    amount: 2800,
    date: "Sep 05",
    platform: "tiktok",
  },
  {
    id: "p3",
    brand: "Adobe",
    color: "#FF0000",
    amount: 6500,
    date: "Sep 08",
    platform: "youtube",
  },
  {
    id: "p4",
    brand: "Notion",
    color: "#0A0A0A",
    amount: 1900,
    date: "Sep 12",
    platform: "tiktok",
  },
  {
    id: "p5",
    brand: "Figma",
    color: "#A259FF",
    amount: 3400,
    date: "Sep 15",
    platform: "all",
  },
];

const BRANDS = [
  {
    id: "nike",
    name: "Nike",
    color: "#E8458A",
    deals: 3,
    revenue: 18400,
    platform: "youtube",
  },
  {
    id: "spotify",
    name: "Spotify",
    color: "#1DB954",
    deals: 2,
    revenue: 9200,
    platform: "tiktok",
  },
  {
    id: "adobe",
    name: "Adobe",
    color: "#FF0000",
    deals: 4,
    revenue: 24600,
    platform: "youtube",
  },
  {
    id: "notion",
    name: "Notion",
    color: "#787774",
    deals: 1,
    revenue: 5600,
    platform: "tiktok",
  },
  {
    id: "figma",
    name: "Figma",
    color: "#A259FF",
    deals: 2,
    revenue: 11200,
    platform: "all",
  },
];

function pointValue(point, key, platform) {
  if (platform === "all") {
    return point[key].youtube + point[key].tiktok;
  }
  return point[key][platform];
}

function formatMoney(value) {
  return value.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

function LedAmount({ value }) {
  const formatted = `$${formatMoney(value)}`;
  const chars = formatted.split("");

  return (
    <div className="proui-led-row" aria-label={`Total balance ${formatted}`}>
      {chars.map((char, i) => (
        <span
          key={`${char}-${i}`}
          className={`proui-led-cell${/[,.]/.test(char) ? " proui-led-cell--dim" : ""}`}
        >
          {char}
        </span>
      ))}
    </div>
  );
}

function DotMatrix({ pattern }) {
  return (
    <div className="proui-dot-matrix" aria-hidden="true">
      {pattern.flat().map((on, i) => (
        <span key={i} className={`proui-dot${on ? " proui-dot--on" : ""}`} />
      ))}
    </div>
  );
}

function TikTokIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.76a4.85 4.85 0 0 1-1.01-.07z" />
    </svg>
  );
}

export default function ProUIDashboard({
  theme: themeProp,
  paletteOverrides = {},
}) {
  const rootRef = useRef(null);
  const chartRef = useRef(null);

  const [theme, setTheme] = useState(() => {
    if (themeProp === "light" || themeProp === "dark") return themeProp;
    const stored = localStorage.getItem("proui-theme");
    if (stored === "light" || stored === "dark") return stored;
    return matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
  });

  const [view, setView] = useState("dashboard");
  const [range, setRange] = useState("month");
  const [platform, setPlatform] = useState("all");
  const [series, setSeries] = useState({ income: true, expenses: true });
  const [brand, setBrand] = useState(null);
  const [pinnedPeriod, setPinnedPeriod] = useState(null);
  const [tooltip, setTooltip] = useState(null);
  const [chartColors, setChartColors] = useState({ income: "#4A6CFF", expense: "#E8458A" });

  const multiplier = RANGE_MULTIPLIERS[range];

  const dotPattern = useMemo(() => {
    const seed = range === "week" ? 1 : range === "month" ? 2 : 3;
    return Array.from({ length: 3 }, (_, r) =>
      Array.from({ length: 5 }, (_, c) => ((r + c + seed) % 3 !== 0))
    );
  }, [range]);

  const totalBalance = useMemo(() => {
    let sum = 0;
    for (const point of CHART_DATA) {
      sum += pointValue(point, "income", platform);
      sum -= pointValue(point, "expenses", platform);
    }
    sum *= multiplier;
    if (brand) {
      const b = BRANDS.find((x) => x.id === brand);
      if (b) sum = b.revenue * (range === "week" ? 0.25 : range === "month" ? 1 : 3);
    }
    return Math.max(0, sum);
  }, [platform, range, brand, multiplier]);

  const kpiStats = useMemo(() => {
    let income = 0;
    let expenses = 0;
    for (const point of CHART_DATA) {
      income += pointValue(point, "income", platform);
      expenses += pointValue(point, "expenses", platform);
    }
    income *= multiplier;
    expenses *= multiplier;
    return {
      income,
      expenses,
      net: income - expenses,
      growth: range === "week" ? 8.2 : range === "month" ? 14.6 : 22.1,
    };
  }, [platform, range, multiplier]);

  const filteredPayments = useMemo(() => {
    return PAYMENTS.filter((p) => {
      if (brand && p.brand.toLowerCase() !== brand) return false;
      if (platform === "all") return true;
      return p.platform === platform || p.platform === "all";
    }).map((p) => ({
      ...p,
      amount: Math.round(p.amount * (range === "week" ? 0.25 : range === "month" ? 1 : 2.8)),
    }));
  }, [platform, range, brand]);

  const filteredBrands = useMemo(() => {
    return BRANDS.filter((b) => {
      if (brand && b.id !== brand) return false;
      if (platform === "all") return true;
      return b.platform === platform || b.platform === "all";
    }).map((b) => ({
      ...b,
      revenue: Math.round(b.revenue * (range === "week" ? 0.25 : range === "month" ? 1 : 2.8)),
    }));
  }, [platform, range, brand]);

  const chartMax = useMemo(() => {
    let max = 0;
    for (const point of CHART_DATA) {
      if (series.income) max = Math.max(max, pointValue(point, "income", platform));
      if (series.expenses) max = Math.max(max, pointValue(point, "expenses", platform));
    }
    return max * 1.15;
  }, [platform, series]);

  const toggleSeries = useCallback((key) => {
    setSeries((prev) => {
      const next = { ...prev, [key]: !prev[key] };
      if (!next.income && !next.expenses) return prev;
      return next;
    });
  }, []);

  useEffect(() => {
    if (themeProp === "light" || themeProp === "dark") setTheme(themeProp);
  }, [themeProp]);

  useEffect(() => {
    localStorage.setItem("proui-theme", theme);
  }, [theme]);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    el.dataset.theme = theme;
    applyPaletteOverrides(el, paletteOverrides, PALETTE_CSS_KEYS.proui);
  }, [theme, paletteOverrides]);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const styles = getComputedStyle(el);
    setChartColors({
      income: styles.getPropertyValue("--chart-income").trim() || "#4A6CFF",
      expense: styles.getPropertyValue("--chart-expense").trim() || "#E8458A",
    });
  }, [theme, paletteOverrides]);

  const navItems = [
    { id: "dashboard", icon: LayoutDashboard, label: "Dashboard" },
    { id: "analytics", icon: BarChart3, label: "Analytics" },
    { id: "brands", icon: Building2, label: "Brands" },
  ];

  const showHero = view !== "analytics";
  const showChart = view !== "brands";

  return (
    <div ref={rootRef} className="proui-root">
      <div className="proui-canvas">
        <div className="proui-shell">
          {/* Sidebar */}
          <aside className="proui-sidebar">
            {navItems.map(({ id, icon: Icon, label }) => (
              <button
                key={id}
                type="button"
                className={`proui-nav-pill${view === id ? " proui-nav-pill--active" : ""}`}
                onClick={() => setView(id)}
                aria-label={label}
                title={label}
              >
                <Icon size={18} strokeWidth={1.75} />
              </button>
            ))}
            <button type="button" className="proui-fab" aria-label="Create">
              <Plus size={18} strokeWidth={2.5} />
            </button>
          </aside>

          <div className="proui-main">
            {/* Header */}
            <header
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                flexWrap: "wrap",
                gap: 12,
              }}
            >
              <div className="proui-pill-group">
                {VIEWS.map((v) => (
                  <button
                    key={v}
                    type="button"
                    className={`proui-pill${view === v ? " proui-pill--active" : ""}`}
                    onClick={() => setView(v)}
                  >
                    {v.charAt(0).toUpperCase() + v.slice(1)}
                  </button>
                ))}
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div className="proui-pill-group">
                  {RANGES.map((r) => (
                    <button
                      key={r}
                      type="button"
                      className={`proui-pill${range === r ? " proui-pill--active" : ""}`}
                      onClick={() => setRange(r)}
                    >
                      {r.charAt(0).toUpperCase() + r.slice(1)}
                    </button>
                  ))}
                </div>
              </div>
            </header>

            {/* Hero row */}
            {showHero && (
              <div className="proui-hero-row">
                <div
                  className="proui-glass proui-material"
                  style={{ padding: "28px 32px", display: "flex", flexDirection: "column", justifyContent: "center" }}
                >
                  <span className="proui-caption">Total Balance</span>
                  <DotMatrix pattern={dotPattern} />
                  <LedAmount value={totalBalance} />
                </div>

                <div
                  className="proui-glass proui-material"
                  style={{ padding: "24px 28px", display: "flex", flexDirection: "column", gap: 14 }}
                >
                  <span className="proui-card-title">Key Metrics</span>
                  <div className="proui-frost-chip" style={{ padding: "16px 18px", display: "flex", flexDirection: "column", gap: 12 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span className="proui-caption">Net Revenue</span>
                      <span className="proui-mono" style={{ fontSize: 18, fontWeight: 600 }}>
                        ${formatMoney(kpiStats.net)}
                      </span>
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span className="proui-caption">Income</span>
                      <span className="proui-mono" style={{ fontSize: 14, color: chartColors.income }}>
                        +${formatMoney(kpiStats.income)}
                      </span>
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span className="proui-caption">Expenses</span>
                      <span className="proui-mono" style={{ fontSize: 14, color: chartColors.expense }}>
                        −${formatMoney(kpiStats.expenses)}
                      </span>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 4 }}>
                      <TrendingUp size={14} style={{ color: chartColors.income }} />
                      <span className="proui-mono" style={{ fontSize: 12 }}>
                        +{kpiStats.growth}% vs last {range}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Platform row — separate capsule */}
            <div className="proui-platform-capsule">
              {PLATFORMS.map((p) => (
                <button
                  key={p}
                  type="button"
                  className={`proui-pill${platform === p ? " proui-pill--active" : ""}`}
                  onClick={() => setPlatform(p)}
                  style={{ display: "flex", alignItems: "center", gap: 6 }}
                >
                  {p === "youtube" && <Youtube size={14} />}
                  {p === "tiktok" && <TikTokIcon size={14} />}
                  {p === "all" && <Users size={14} />}
                  {p === "youtube" ? "YouTube" : p === "tiktok" ? "TikTok" : "All"}
                </button>
              ))}
            </div>

            {/* Analytics row */}
            {showChart && (
              <div className="proui-analytics-row">
                <div
                  className="proui-glass proui-material"
                  style={{ padding: "24px 28px" }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
                    <span className="proui-card-title">Revenue Mix</span>
                    <div style={{ display: "flex", gap: 6 }}>
                      <button
                        type="button"
                        className={`proui-pill${series.income ? " proui-pill--active" : ""}`}
                        onClick={() => toggleSeries("income")}
                        style={{ fontSize: 11, padding: "4px 10px" }}
                      >
                        Income
                      </button>
                      <button
                        type="button"
                        className={`proui-pill${series.expenses ? " proui-pill--active" : ""}`}
                        onClick={() => toggleSeries("expenses")}
                        style={{ fontSize: 11, padding: "4px 10px" }}
                      >
                        Expenses
                      </button>
                    </div>
                  </div>

                  <div ref={chartRef} style={{ position: "relative" }}>
                    <svg
                      viewBox="0 0 560 200"
                      width="100%"
                      height="200"
                      role="img"
                      aria-label="Revenue chart"
                    >
                      {CHART_DATA.map((point, i) => {
                        const groupW = 560 / CHART_DATA.length;
                        const cx = groupW * i + groupW / 2;
                        const barW = 18;
                        const gap = 4;
                        const incomeH = series.income
                          ? (pointValue(point, "income", platform) / chartMax) * 160
                          : 0;
                        const expenseH = series.expenses
                          ? (pointValue(point, "expenses", platform) / chartMax) * 160
                          : 0;
                        const isPinned = pinnedPeriod === point.label;

                        return (
                          <g key={point.label}>
                            {series.income && (
                              <rect
                                x={cx - barW - gap / 2}
                                y={180 - incomeH}
                                width={barW}
                                height={incomeH}
                                rx={6}
                                fill={chartColors.income}
                                opacity={isPinned ? 1 : 0.85}
                                style={{
                                  cursor: "pointer",
                                  transition: "opacity 220ms cubic-bezier(0.22, 1, 0.36, 1)",
                                }}
                                onMouseEnter={(e) => {
                                  const rect = chartRef.current?.getBoundingClientRect();
                                  if (!rect) return;
                                  setTooltip({
                                    x: e.clientX - rect.left,
                                    y: e.clientY - rect.top - 40,
                                    text: `${point.label} Income: $${formatMoney(pointValue(point, "income", platform) * (range === "week" ? 0.25 : range === "month" ? 1 : 2.8))}`,
                                  });
                                }}
                                onMouseLeave={() => setTooltip(null)}
                                onClick={() => setPinnedPeriod(isPinned ? null : point.label)}
                              />
                            )}
                            {series.expenses && (
                              <rect
                                x={cx + gap / 2}
                                y={180 - expenseH}
                                width={barW}
                                height={expenseH}
                                rx={6}
                                fill={chartColors.expense}
                                opacity={isPinned ? 1 : 0.85}
                                style={{
                                  cursor: "pointer",
                                  transition: "opacity 220ms cubic-bezier(0.22, 1, 0.36, 1)",
                                }}
                                onMouseEnter={(e) => {
                                  const rect = chartRef.current?.getBoundingClientRect();
                                  if (!rect) return;
                                  setTooltip({
                                    x: e.clientX - rect.left,
                                    y: e.clientY - rect.top - 40,
                                    text: `${point.label} Expenses: $${formatMoney(pointValue(point, "expenses", platform) * (range === "week" ? 0.25 : range === "month" ? 1 : 2.8))}`,
                                  });
                                }}
                                onMouseLeave={() => setTooltip(null)}
                                onClick={() => setPinnedPeriod(isPinned ? null : point.label)}
                              />
                            )}
                            <text
                              x={cx}
                              y={196}
                              textAnchor="middle"
                              fill="currentColor"
                              opacity={0.45}
                              fontSize={11}
                              fontFamily="JetBrains Mono, monospace"
                            >
                              {point.label}
                            </text>
                          </g>
                        );
                      })}
                    </svg>
                    {tooltip && (
                      <div
                        className="proui-chart-tooltip"
                        style={{ left: tooltip.x, top: tooltip.y, transform: "translateX(-50%)" }}
                      >
                        {tooltip.text}
                      </div>
                    )}
                  </div>
                </div>

                <div
                  className="proui-glass proui-material"
                  style={{ padding: "24px 24px" }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                    <span className="proui-card-title">Upcoming Payments</span>
                    <span className="proui-count-badge">{filteredPayments.length}</span>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                    {filteredPayments.map((p) => (
                      <div key={p.id} className="proui-list-row">
                        <span
                          className="proui-brand-initial"
                          style={{ background: `${p.color}22`, color: p.color }}
                        >
                          {p.brand[0]}
                        </span>
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ fontSize: 13, fontWeight: 500 }}>{p.brand}</div>
                          <div className="proui-caption" style={{ textTransform: "none", letterSpacing: 0 }}>
                            {p.date}
                          </div>
                        </div>
                        <span className="proui-mono" style={{ fontSize: 13, fontWeight: 600 }}>
                          ${formatMoney(p.amount)}
                        </span>
                      </div>
                    ))}
                    {filteredPayments.length === 0 && (
                      <p className="proui-caption" style={{ padding: 12, textTransform: "none" }}>
                        No payments for this filter
                      </p>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Brands row */}
            <div className="proui-brands-row">
              <div
                className="proui-glass proui-material"
                style={{ padding: "24px 28px" }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                  <span className="proui-card-title">Brand Partners</span>
                  {brand && (
                    <button
                      type="button"
                      className="proui-pill"
                      onClick={() => setBrand(null)}
                      style={{ fontSize: 11, padding: "4px 10px" }}
                    >
                      Clear filter
                    </button>
                  )}
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                  {filteredBrands.map((b) => (
                    <div
                      key={b.id}
                      role="button"
                      tabIndex={0}
                      className={`proui-list-row${brand === b.id ? " proui-list-row--active" : ""}`}
                      onClick={() => setBrand(brand === b.id ? null : b.id)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setBrand(brand === b.id ? null : b.id);
                        }
                      }}
                    >
                      <span
                        className="proui-brand-initial"
                        style={{ background: `${b.color}22`, color: b.color }}
                      >
                        {b.name[0]}
                      </span>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: 13, fontWeight: 500 }}>{b.name}</div>
                        <div className="proui-caption" style={{ textTransform: "none", letterSpacing: 0 }}>
                          {b.deals} active deal{b.deals !== 1 ? "s" : ""}
                        </div>
                      </div>
                      <span className="proui-mono" style={{ fontSize: 13, fontWeight: 600 }}>
                        ${formatMoney(b.revenue)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div
                className="proui-glass proui-material"
                style={{ padding: "24px 28px" }}
              >
                <span className="proui-card-title" style={{ display: "block", marginBottom: 12 }}>
                  Tasks
                </span>
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  {[
                    "Review Nike contract draft",
                    "Upload TikTok deliverables",
                    "Send Adobe analytics report",
                  ].map((task, i) => (
                    <div key={task} className="proui-frost-chip" style={{ padding: "12px 16px", fontSize: 13 }}>
                      <span className="proui-caption" style={{ marginRight: 8 }}>
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      {task}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
