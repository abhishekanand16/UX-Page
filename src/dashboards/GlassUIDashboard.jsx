import { useEffect, useMemo, useRef, useState } from "react";
import {
  BarChart3,
  Bell,
  LayoutDashboard,
  Search,
  Settings,
  FileText,
  TrendingUp,
  Users,
  MousePointerClick,
  Activity,
} from "lucide-react";
import "../styles/glass-ui.css";
import { PALETTE_CSS_KEYS } from "../config/palettes";
import { applyPaletteOverrides } from "../utils/applyPaletteOverrides";

const NAV_ITEMS = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "analytics", label: "Analytics", icon: BarChart3 },
  { id: "reports", label: "Reports", icon: FileText },
  { id: "settings", label: "Settings", icon: Settings },
];

const RANGES = ["week", "month", "quarter"];
const PLATFORMS = ["all", "web", "mobile"];

const METRICS = {
  week: {
    all: { revenue: 48200, users: 1240, conversion: 3.8, sessions: 8920, delta: 2.4 },
    web: { revenue: 31200, users: 820, conversion: 4.1, sessions: 5400, delta: 3.1 },
    mobile: { revenue: 17000, users: 420, conversion: 3.2, sessions: 3520, delta: 1.6 },
  },
  month: {
    all: { revenue: 198400, users: 4820, conversion: 4.2, sessions: 36400, delta: 5.8 },
    web: { revenue: 128600, users: 3100, conversion: 4.5, sessions: 22800, delta: 6.2 },
    mobile: { revenue: 69800, users: 1720, conversion: 3.6, sessions: 13600, delta: 4.1 },
  },
  quarter: {
    all: { revenue: 612000, users: 14800, conversion: 4.6, sessions: 112000, delta: 12.3 },
    web: { revenue: 398000, users: 9600, conversion: 4.9, sessions: 72000, delta: 13.1 },
    mobile: { revenue: 214000, users: 5200, conversion: 3.9, sessions: 40000, delta: 9.8 },
  },
};

const CHART_SERIES = {
  week: {
    all: [32, 38, 35, 42, 48, 44, 52],
    web: [20, 24, 22, 28, 30, 27, 33],
    mobile: [12, 14, 13, 14, 18, 17, 19],
  },
  month: {
    all: [28, 32, 36, 34, 40, 44, 48, 46, 52, 50, 55, 58],
    web: [18, 20, 22, 21, 26, 28, 30, 29, 33, 32, 35, 37],
    mobile: [10, 12, 14, 13, 14, 16, 18, 17, 19, 18, 20, 21],
  },
  quarter: {
    all: [22, 26, 30, 34, 38, 42, 46, 50, 54, 58, 62, 66],
    web: [14, 16, 19, 21, 24, 26, 29, 31, 34, 36, 39, 41],
    mobile: [8, 10, 11, 13, 14, 16, 17, 19, 20, 22, 23, 25],
  },
};

const ACTIVITY = [
  { id: 1, user: "Sarah Chen", action: "Upgraded to Pro plan", time: "2m ago", type: "success" },
  { id: 2, user: "Marcus Webb", action: "Exported Q3 report", time: "18m ago", type: "neutral" },
  { id: 3, user: "Elena Rossi", action: "New team member invited", time: "1h ago", type: "success" },
  { id: 4, user: "System", action: "Conversion spike detected (+12%)", time: "2h ago", type: "alert" },
  { id: 5, user: "James Park", action: "Dashboard shared externally", time: "4h ago", type: "neutral" },
];

function formatCurrency(n) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(n);
}

function formatNumber(n) {
  return new Intl.NumberFormat("en-US").format(n);
}

function buildChartPath(values, width, height, padding) {
  const innerW = width - padding * 2;
  const innerH = height - padding * 2;
  const max = Math.max(...values);
  const min = Math.min(...values);
  const range = max - min || 1;

  const points = values.map((v, i) => {
    const x = padding + (i / (values.length - 1)) * innerW;
    const y = padding + innerH - ((v - min) / range) * innerH;
    return [x, y];
  });

  const line = points.map(([x, y], i) => `${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
  const area = `${line} L ${(padding + innerW).toFixed(1)} ${(padding + innerH).toFixed(1)} L ${padding} ${(padding + innerH).toFixed(1)} Z`;

  return { line, area, points };
}

export default function GlassUIDashboard({
  paletteOverrides = {},
}) {
  const rootRef = useRef(null);
  const [activeNav, setActiveNav] = useState("dashboard");
  const [range, setRange] = useState("week");
  const [platform, setPlatform] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    applyPaletteOverrides(
      rootRef.current,
      paletteOverrides,
      PALETTE_CSS_KEYS["glass-ui"]
    );
  }, [paletteOverrides]);

  const metrics = METRICS[range][platform];
  const chartValues = CHART_SERIES[range][platform];
  const chart = useMemo(() => buildChartPath(chartValues, 600, 200, 16), [chartValues]);

  const filteredActivity = useMemo(() => {
    if (!searchQuery.trim()) return ACTIVITY;
    const q = searchQuery.toLowerCase();
    return ACTIVITY.filter(
      (a) => a.user.toLowerCase().includes(q) || a.action.toLowerCase().includes(q),
    );
  }, [searchQuery]);

  const rangeLabel = { week: "Week", month: "Month", quarter: "Quarter" };
  const platformLabel = { all: "All", web: "Web", mobile: "Mobile" };

  return (
    <div ref={rootRef} className="glass-aurora-void font-sans text-[var(--glass-text-primary)]">
      <div className="relative z-10 flex min-h-[calc(100vh-60px)] flex-col">
        <header className="glass-level-2 sticky top-0 z-30 mx-3 mt-3 flex min-h-[var(--glass-topbar-height)] flex-wrap items-center gap-3 rounded-[20px] px-3 py-3 sm:mx-5 sm:mt-5 sm:flex-nowrap sm:gap-4 sm:rounded-[24px] sm:px-5">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[var(--glass-accent-primary)] to-[var(--glass-accent-primary-end)] shadow-lg">
            <TrendingUp className="h-5 w-5 text-white" strokeWidth={2} />
          </div>

          <div className="min-w-0 flex-1 basis-full sm:basis-auto">
            <h1 className="truncate text-lg font-semibold tracking-tight sm:text-xl">Dashboard</h1>
            <p className="truncate text-sm text-[var(--glass-text-secondary)]">
              Analytics overview · {rangeLabel[range]} · {platformLabel[platform]}
            </p>
          </div>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
            {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
              const active = activeNav === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setActiveNav(id)}
                  className={`flex min-h-[40px] items-center gap-2 rounded-2xl px-3 py-2 text-sm font-medium transition-all duration-300 ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--glass-accent-primary)] ${
                    active
                      ? "glass-nav-active text-[var(--glass-text-primary)]"
                      : "text-[var(--glass-text-secondary)] hover:bg-white/20 dark:hover:bg-white/10"
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" strokeWidth={1.75} />
                  <span>{label}</span>
                </button>
              );
            })}
          </nav>

          <div className="relative hidden max-w-xs flex-1 md:block">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--glass-text-secondary)]" />
            <input
              type="search"
              placeholder="Search activity…"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="glass-search h-11 w-full pl-10 pr-4 text-sm text-[var(--glass-text-primary)] placeholder:text-[var(--glass-text-secondary)]"
              aria-label="Search activity"
            />
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Notifications"
              className="glass-icon-btn glass-level-3 relative rounded-full"
            >
              <Bell className="h-5 w-5" strokeWidth={1.75} />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-[var(--glass-accent-alert)] ring-2 ring-white/30" />
            </button>

            <button
              type="button"
              aria-label="User menu"
              className="glass-icon-btn overflow-hidden rounded-full p-0"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-[var(--glass-accent-primary)] to-[var(--glass-accent-primary-end)] text-sm font-semibold text-white">
                AC
              </div>
            </button>
          </div>
        </header>

        <main className="mx-auto grid w-full max-w-[1440px] grid-cols-12 gap-3 p-3 sm:gap-5 sm:p-5">
            {/* Filters row */}
            <div className="col-span-12 flex flex-wrap items-center gap-3">
              <div className="flex flex-wrap gap-2" role="group" aria-label="Date range">
                {RANGES.map((r) => (
                  <button
                    key={r}
                    type="button"
                    data-active={range === r}
                    onClick={() => setRange(r)}
                    className="glass-filter-pill capitalize"
                  >
                    {rangeLabel[r]}
                  </button>
                ))}
              </div>
              <div className="mx-2 hidden h-6 w-px bg-white/20 sm:block" />
              <div className="flex flex-wrap gap-2" role="group" aria-label="Platform">
                {PLATFORMS.map((p) => (
                  <button
                    key={p}
                    type="button"
                    data-active={platform === p}
                    onClick={() => setPlatform(p)}
                    className="glass-filter-pill capitalize"
                  >
                    {platformLabel[p]}
                  </button>
                ))}
              </div>
            </div>

            {/* Hero KPI — Revenue */}
            <div className="glass-card glass-level-2 col-span-12 p-5 sm:p-8 lg:col-span-5">
              <div className="relative z-10 flex flex-col gap-6">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm font-medium text-[var(--glass-text-secondary)]">Revenue</p>
                    <p className="mt-1 text-3xl font-semibold tracking-tight glass-accent-gradient sm:text-4xl">
                      {formatCurrency(metrics.revenue)}
                    </p>
                  </div>
                  <span className="glass-pill px-3 py-1.5 text-xs font-semibold text-[var(--glass-accent-success)]">
                    +{metrics.delta}%
                  </span>
                </div>
                <p className="text-sm text-[var(--glass-text-secondary)]">
                  Total revenue for the selected {rangeLabel[range].toLowerCase()} across{" "}
                  {platform === "all" ? "all platforms" : platformLabel[platform]}.
                </p>
                <div className="flex gap-4">
                  <div className="glass-pill flex items-center gap-2 px-4 py-2 text-xs">
                    <TrendingUp className="h-3.5 w-3.5 text-[var(--glass-accent-success)]" />
                    Trending up
                  </div>
                  <div className="glass-pill flex items-center gap-2 px-4 py-2 text-xs text-[var(--glass-text-secondary)]">
                    vs prior {rangeLabel[range].toLowerCase()}
                  </div>
                </div>
              </div>
            </div>

            {/* Smaller KPIs */}
            {[
              { label: "Users", value: formatNumber(metrics.users), icon: Users, delta: "+8.2%" },
              { label: "Conversion", value: `${metrics.conversion}%`, icon: MousePointerClick, delta: "+0.4%" },
              { label: "Sessions", value: formatNumber(metrics.sessions), icon: Activity, delta: "+11%" },
            ].map(({ label, value, icon: Icon, delta }) => (
              <div key={label} className="glass-card glass-level-2 col-span-12 p-6 sm:col-span-6 lg:col-span-2">
                <div className="relative z-10 flex flex-col gap-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-[var(--glass-text-secondary)]">{label}</span>
                    <Icon className="h-4 w-4 text-[var(--glass-text-secondary)]" strokeWidth={1.75} />
                  </div>
                  <p className="text-2xl font-semibold tracking-tight">{value}</p>
                  <span className="glass-pill w-fit px-2.5 py-1 text-xs font-medium text-[var(--glass-accent-success)]">
                    {delta}
                  </span>
                </div>
              </div>
            ))}

            {/* Chart */}
            <div className="glass-card glass-level-2 col-span-12 p-6 lg:col-span-7">
              <div className="relative z-10 flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-lg font-semibold tracking-tight">Performance</h2>
                    <p className="text-sm text-[var(--glass-text-secondary)]">
                      {platformLabel[platform]} traffic · {rangeLabel[range]}
                    </p>
                  </div>
                </div>
                <div className="min-h-[200px] h-[40vh] max-h-80 w-full">
                  <svg
                    viewBox="0 0 600 200"
                    className="h-full w-full"
                    preserveAspectRatio="none"
                    role="img"
                    aria-label={`Area chart showing ${platform} performance over ${range}`}
                  >
                    <defs>
                      <linearGradient id="glassChartFill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="var(--glass-chart-fill-start)" />
                        <stop offset="100%" stopColor="var(--glass-chart-fill-end)" />
                      </linearGradient>
                    </defs>
                    <path d={chart.area} fill="url(#glassChartFill)" />
                    <path
                      d={chart.line}
                      fill="none"
                      stroke="var(--glass-chart-stroke)"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    {chart.points.map(([x, y], i) => (
                      <circle
                        key={i}
                        cx={x}
                        cy={y}
                        r="3"
                        fill="var(--glass-chart-stroke)"
                        className="opacity-0 transition-opacity duration-200 hover:opacity-100"
                      />
                    ))}
                  </svg>
                </div>
              </div>
            </div>

            {/* Activity */}
            <div className="glass-card glass-level-2 col-span-12 p-6 lg:col-span-5">
              <div className="relative z-10 flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-semibold tracking-tight">Recent Activity</h2>
                  <span className="glass-pill px-2.5 py-1 text-xs text-[var(--glass-text-secondary)]">
                    {filteredActivity.length} events
                  </span>
                </div>
                <ul className="flex flex-col gap-2">
                  {filteredActivity.length === 0 ? (
                    <li className="glass-row px-4 py-6 text-center text-sm text-[var(--glass-text-secondary)]">
                      No activity matches your search.
                    </li>
                  ) : (
                    filteredActivity.map((item) => (
                      <li key={item.id} className="glass-row flex items-center gap-3 px-4 py-3">
                        <div
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                            item.type === "success"
                              ? "bg-[var(--glass-accent-success)]/20 text-[var(--glass-accent-success)]"
                              : item.type === "alert"
                                ? "bg-[var(--glass-accent-alert)]/20 text-[var(--glass-accent-alert)]"
                                : "bg-white/20 text-[var(--glass-text-secondary)] dark:bg-white/10"
                          }`}
                        >
                          {item.type === "success" ? (
                            <TrendingUp className="h-4 w-4" />
                          ) : item.type === "alert" ? (
                            <Bell className="h-4 w-4" />
                          ) : (
                            <Activity className="h-4 w-4" />
                          )}
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-medium">{item.user}</p>
                          <p className="truncate text-xs text-[var(--glass-text-secondary)]">{item.action}</p>
                        </div>
                        <time className="shrink-0 text-xs text-[var(--glass-text-secondary)]">{item.time}</time>
                      </li>
                    ))
                  )}
                </ul>
              </div>
            </div>
          </main>
      </div>
    </div>
  );
}
