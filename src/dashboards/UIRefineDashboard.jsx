import { useEffect, useMemo, useRef, useState } from "react";
import {
  Activity,
  AlertTriangle,
  BarChart3,
  Bell,
  LayoutDashboard,
  Search,
  Server,
  Settings,
  Users,
  Zap,
} from "lucide-react";
import "../styles/ui-refine.css";
import { PALETTE_CSS_KEYS } from "../config/palettes";
import { applyPaletteOverrides } from "../utils/applyPaletteOverrides";

const NAV_ITEMS = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "metrics", label: "Metrics", icon: BarChart3 },
  { id: "services", label: "Services", icon: Server },
  { id: "alerts", label: "Alerts", icon: AlertTriangle },
  { id: "settings", label: "Settings", icon: Settings },
];

const RANGES = ["24h", "7d", "30d"];
const ENVIRONMENTS = ["Production", "Staging", "All"];

const BASE_METRICS = {
  "24h": {
    Production: { revenue: 124500, users: 8420, errorRate: 0.12, uptime: 99.97 },
    Staging: { revenue: 18200, users: 1240, errorRate: 0.45, uptime: 99.82 },
    All: { revenue: 142700, users: 9660, errorRate: 0.18, uptime: 99.94 },
  },
  "7d": {
    Production: { revenue: 842300, users: 42100, errorRate: 0.09, uptime: 99.98 },
    Staging: { revenue: 98400, users: 6800, errorRate: 0.38, uptime: 99.85 },
    All: { revenue: 940700, users: 48900, errorRate: 0.14, uptime: 99.96 },
  },
  "30d": {
    Production: { revenue: 3240000, users: 168400, errorRate: 0.08, uptime: 99.99 },
    Staging: { revenue: 412000, users: 28400, errorRate: 0.32, uptime: 99.88 },
    All: { revenue: 3652000, users: 196800, errorRate: 0.11, uptime: 99.97 },
  },
};

const CHART_DATA = {
  "24h": [42, 48, 45, 52, 58, 55, 62, 68, 64, 72, 78, 74, 82, 88, 85, 92, 96, 94, 98, 102, 108, 104, 112, 118],
  "7d": [820, 840, 880, 860, 920, 940, 980, 960, 1020, 1040, 1080, 1120, 1100, 1160],
  "30d": [2800, 2920, 3100, 3050, 3200, 3380, 3450, 3520, 3680, 3750, 3820, 3900],
};

const ALERTS = [
  { id: 1, service: "api-gateway", message: "Latency spike detected (>450ms p99)", status: "warning", time: "2m ago" },
  { id: 2, service: "auth-service", message: "Failed login rate above threshold", status: "error", time: "8m ago" },
  { id: 3, service: "payment-processor", message: "Webhook delivery delayed", status: "warning", time: "14m ago" },
  { id: 4, service: "cdn-edge", message: "Cache hit ratio recovered", status: "success", time: "22m ago" },
  { id: 5, service: "db-replica", message: "Replication lag normalized", status: "success", time: "35m ago" },
];

const SERVICES = [
  { name: "API Gateway", status: "healthy", latency: "42ms", uptime: "99.99%" },
  { name: "Auth Service", status: "degraded", latency: "128ms", uptime: "99.92%" },
  { name: "Payment Processor", status: "healthy", latency: "86ms", uptime: "99.98%" },
  { name: "CDN Edge", status: "healthy", latency: "18ms", uptime: "100%" },
  { name: "DB Primary", status: "healthy", latency: "12ms", uptime: "99.99%" },
];

function formatCurrency(value) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

function formatNumber(value) {
  return new Intl.NumberFormat("en-US").format(value);
}

function SparklineChart({ data, className = "" }) {
  const width = 640;
  const height = 160;
  const padding = 8;

  const points = useMemo(() => {
    if (!data.length) return "";
    const max = Math.max(...data);
    const min = Math.min(...data);
    const range = max - min || 1;
    return data
      .map((v, i) => {
        const x = padding + (i / (data.length - 1)) * (width - padding * 2);
        const y = height - padding - ((v - min) / range) * (height - padding * 2);
        return `${x},${y}`;
      })
      .join(" ");
  }, [data]);

  const areaPath = useMemo(() => {
    if (!data.length) return "";
    const coords = points.split(" ").map((p) => p.split(",").map(Number));
    const first = coords[0];
    const last = coords[coords.length - 1];
    return `M ${first[0]},${height - padding} L ${points.replace(/ /g, " L ")} L ${last[0]},${height - padding} Z`;
  }, [points, data.length]);

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className={`w-full h-[160px] md:h-[200px] ${className}`}
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="uirefine-chart-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--color-accent-primary)" stopOpacity="0.25" />
          <stop offset="100%" stopColor="var(--color-accent-primary)" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={areaPath} fill="url(#uirefine-chart-fill)" />
      <polyline
        points={points}
        fill="none"
        stroke="var(--color-accent-primary)"
        strokeWidth="2"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </svg>
  );
}

function StatusPill({ status, label }) {
  const statusClass =
    status === "success" || status === "healthy"
      ? "uirefine-pill-success"
      : status === "warning" || status === "degraded"
        ? "uirefine-pill-warning"
        : "uirefine-pill-error";

  const text =
    label ??
    (status === "success" || status === "healthy"
      ? "Healthy"
      : status === "warning" || status === "degraded"
        ? "Degraded"
        : "Critical");

  return (
    <span
      className={`uirefine-pill ${statusClass}`}
      style={{
        backgroundColor: "var(--color-bg-surface-elevated)",
        color: "var(--color-text-secondary)",
      }}
    >
      <span className="uirefine-pill-dot" aria-hidden="true" />
      {text}
    </span>
  );
}

function DeltaBadge({ value, positive = true }) {
  return (
    <span
      className="text-sm font-medium px-2 py-1 rounded-full tabular-nums"
      style={{
        backgroundColor: positive ? "oklch(55% 0.14 155 / 15%)" : "oklch(55% 0.18 25 / 15%)",
        color: positive ? "var(--color-status-success)" : "var(--color-status-error)",
      }}
    >
      {positive ? "+" : ""}
      {value}%
    </span>
  );
}

export default function UIRefineDashboard({
  paletteOverrides = {},
}) {
  const rootRef = useRef(null);
  const [activeNav, setActiveNav] = useState("overview");
  const [range, setRange] = useState("24h");
  const [environment, setEnvironment] = useState("Production");
  const [searchQuery, setSearchQuery] = useState("");
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  const metrics = BASE_METRICS[range][environment];
  const chartData = CHART_DATA[range];

  const filteredAlerts = useMemo(() => {
    if (!searchQuery.trim()) return ALERTS;
    const q = searchQuery.toLowerCase();
    return ALERTS.filter(
      (a) => a.service.toLowerCase().includes(q) || a.message.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  useEffect(() => {
    applyPaletteOverrides(
      rootRef.current,
      paletteOverrides,
      PALETTE_CSS_KEYS["ui-refine"],
      "--color-"
    );
  }, [paletteOverrides]);

  const revenueDelta = range === "24h" ? 14 : range === "7d" ? 8 : 22;
  const usersDelta = range === "24h" ? 6 : range === "7d" ? 12 : 18;

  return (
    <div ref={rootRef} className="uirefine-dashboard min-h-[calc(100vh-60px)]">
      <header
        className="sticky top-0 z-20 border-b"
        style={{
          backgroundColor: "var(--color-bg-surface)",
          borderColor: "var(--color-border-default)",
        }}
      >
        <div className="mx-auto flex max-w-[1280px] flex-col gap-4 px-3 py-4 sm:px-5">
          <div className="grid grid-cols-1 items-center gap-4 md:grid-cols-[1fr_minmax(200px,360px)_auto]">
            <div className="flex items-center gap-3 min-w-0">
              <div
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                style={{ backgroundColor: "var(--color-accent-subtle)" }}
              >
                <Zap size={18} style={{ color: "var(--color-accent-primary)" }} />
              </div>
              <div className="min-w-0">
                <h1
                  className="text-lg font-semibold tracking-tight truncate"
                  style={{ color: "var(--color-text-primary)" }}
                >
                  Observability
                </h1>
                <p className="text-sm truncate hidden sm:block" style={{ color: "var(--color-text-muted)" }}>
                  B2B SaaS metrics · {environment} · {range}
                </p>
              </div>
            </div>

            <div className="relative hidden md:block">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                style={{ color: "var(--color-text-muted)" }}
                aria-hidden="true"
              />
              <input
                type="search"
                className="uirefine-search"
                placeholder="Search alerts, services…"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search dashboard"
              />
            </div>

            <div className="flex items-center gap-2 justify-end">
              <div className="relative">
                <button
                  type="button"
                  className="uirefine-icon-btn"
                  onClick={() => setNotificationsOpen((o) => !o)}
                  aria-label="Notifications"
                  aria-expanded={notificationsOpen}
                >
                  <Bell size={20} />
                </button>
                {notificationsOpen && (
                  <div
                    className="absolute right-0 top-[calc(100%+8px)] w-72 p-4 rounded-2xl z-50"
                    style={{
                      backgroundColor: "var(--color-bg-surface-elevated)",
                      border: "1px solid var(--color-border-default)",
                      boxShadow: "var(--color-shadow-card)",
                    }}
                  >
                    <p
                      className="text-xs font-semibold uppercase tracking-wider mb-3"
                      style={{ color: "var(--color-text-muted)" }}
                    >
                      Notifications
                    </p>
                    <p className="text-sm" style={{ color: "var(--color-text-secondary)" }}>
                      3 unread alerts in {environment}
                    </p>
                  </div>
                )}
              </div>

              <button
                type="button"
                className="w-11 h-11 rounded-full flex items-center justify-center text-sm font-semibold"
                style={{
                  backgroundColor: "var(--color-accent-subtle)",
                  color: "var(--color-accent-primary)",
                }}
                aria-label="User account"
              >
                AR
              </button>
            </div>
          </div>

          <nav className="uirefine-nav-scroll flex items-center gap-2" aria-label="Dashboard sections">
            {NAV_ITEMS.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => setActiveNav(id)}
                className={`uirefine-nav-item ${activeNav === id ? "uirefine-nav-item-active" : ""}`}
                aria-current={activeNav === id ? "page" : undefined}
              >
                <Icon size={18} aria-hidden="true" />
                <span>{label}</span>
              </button>
            ))}
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-[1280px] w-full px-3 pb-8 pt-4 sm:px-5 sm:pt-6">
        <div className="flex flex-wrap items-center justify-center gap-3 mb-6 sm:justify-start">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Time range">
            {RANGES.map((r) => (
              <button
                key={r}
                type="button"
                className={`uirefine-filter-btn ${range === r ? "uirefine-filter-btn-active" : ""}`}
                onClick={() => setRange(r)}
                aria-pressed={range === r}
              >
                {r}
              </button>
            ))}
          </div>
          <div
            className="hidden sm:block w-px h-6"
            style={{ backgroundColor: "var(--color-border-default)" }}
            aria-hidden="true"
          />
          <div className="flex flex-wrap gap-2" role="group" aria-label="Environment">
            {ENVIRONMENTS.map((env) => (
              <button
                key={env}
                type="button"
                className={`uirefine-filter-btn ${environment === env ? "uirefine-filter-btn-active" : ""}`}
                onClick={() => setEnvironment(env)}
                aria-pressed={environment === env}
              >
                {env}
              </button>
            ))}
          </div>

          <div
            className="ml-auto hidden lg:flex items-center gap-2 rounded-2xl px-4 py-2.5"
            style={{
              backgroundColor: "var(--color-bg-surface-elevated)",
              border: "1px solid var(--color-border-subtle)",
            }}
          >
            <Activity size={16} style={{ color: "var(--color-status-success)" }} />
            <span className="text-sm font-medium" style={{ color: "var(--color-text-primary)" }}>
              All systems operational
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          <div className="uirefine-card col-span-1 md:col-span-5 p-6 md:p-7">
            <p
              className="text-xs font-semibold uppercase tracking-wider mb-2"
              style={{ color: "var(--color-text-muted)" }}
            >
              Total Revenue
            </p>
            <div className="flex items-baseline gap-3 flex-wrap">
              <span
                className="text-4xl md:text-5xl font-semibold tracking-tighter tabular-nums"
                style={{ color: "var(--color-text-primary)" }}
              >
                {formatCurrency(metrics.revenue)}
              </span>
              <DeltaBadge value={revenueDelta} positive />
            </div>
            <p className="text-sm mt-3" style={{ color: "var(--color-text-secondary)" }}>
              vs previous {range} in {environment}
            </p>
          </div>

          <div className="uirefine-card col-span-1 md:col-span-3 p-6">
            <div className="flex items-center gap-2 mb-2">
              <Users size={18} style={{ color: "var(--color-accent-primary)" }} aria-hidden="true" />
              <p
                className="text-xs font-semibold uppercase tracking-wider"
                style={{ color: "var(--color-text-muted)" }}
              >
                Active Users
              </p>
            </div>
            <div className="flex items-baseline gap-2">
              <span
                className="text-3xl font-semibold tracking-tighter tabular-nums"
                style={{ color: "var(--color-text-primary)" }}
              >
                {formatNumber(metrics.users)}
              </span>
              <DeltaBadge value={usersDelta} positive />
            </div>
          </div>

          <div className="uirefine-card col-span-1 md:col-span-2 p-6">
            <p
              className="text-xs font-semibold uppercase tracking-wider mb-2"
              style={{ color: "var(--color-text-muted)" }}
            >
              Error Rate
            </p>
            <span
              className="text-3xl font-semibold tracking-tighter tabular-nums"
              style={{ color: "var(--color-status-error)" }}
            >
              {metrics.errorRate.toFixed(2)}%
            </span>
          </div>

          <div className="uirefine-card col-span-1 md:col-span-2 p-6">
            <p
              className="text-xs font-semibold uppercase tracking-wider mb-2"
              style={{ color: "var(--color-text-muted)" }}
            >
              Uptime
            </p>
            <span
              className="text-3xl font-semibold tracking-tighter tabular-nums"
              style={{ color: "var(--color-status-success)" }}
            >
              {metrics.uptime}%
            </span>
          </div>

          <div className="uirefine-card col-span-1 md:col-span-8 p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p
                  className="text-xs font-semibold uppercase tracking-wider"
                  style={{ color: "var(--color-text-muted)" }}
                >
                  Request Volume
                </p>
                <p className="text-sm font-medium" style={{ color: "var(--color-text-secondary)" }}>
                  {range} trend · {environment}
                </p>
              </div>
              <StatusPill status="success" label="Live" />
            </div>
            <SparklineChart data={chartData} />
          </div>

          <div className="uirefine-card col-span-1 md:col-span-4 p-6">
            <p
              className="text-xs font-semibold uppercase tracking-wider mb-4"
              style={{ color: "var(--color-text-muted)" }}
            >
              Service Health
            </p>
            <ul className="space-y-2.5" role="list">
              {SERVICES.map((svc) => (
                <li
                  key={svc.name}
                  className="flex items-center justify-between gap-3 py-2.5 px-3 rounded-xl transition-colors duration-200"
                  style={{ backgroundColor: "var(--color-bg-surface-elevated)" }}
                >
                  <div className="min-w-0">
                    <p
                      className="text-sm font-medium truncate"
                      style={{ color: "var(--color-text-primary)" }}
                    >
                      {svc.name}
                    </p>
                    <p className="text-xs tabular-nums" style={{ color: "var(--color-text-muted)" }}>
                      {svc.latency} · {svc.uptime}
                    </p>
                  </div>
                  <StatusPill status={svc.status} />
                </li>
              ))}
            </ul>
          </div>

          <div className="uirefine-card col-span-1 md:col-span-12 p-4 sm:p-6 overflow-x-auto">
            <p
              className="text-xs font-semibold uppercase tracking-wider mb-4"
              style={{ color: "var(--color-text-muted)" }}
            >
              Recent Alerts
            </p>
            {filteredAlerts.length === 0 ? (
              <p className="text-sm py-8 text-center" style={{ color: "var(--color-text-secondary)" }}>
                No alerts match your search.
              </p>
            ) : (
              <>
                <div className="uirefine-alerts-cards flex-col gap-3">
                  {filteredAlerts.map((alert) => (
                    <div key={alert.id} className="uirefine-alert-card">
                      <div className="uirefine-alert-card-header">
                        <span className="uirefine-alert-card-service">{alert.service}</span>
                        <time className="uirefine-alert-card-time">{alert.time}</time>
                      </div>
                      <p className="uirefine-alert-card-message">{alert.message}</p>
                      <StatusPill status={alert.status} />
                    </div>
                  ))}
                </div>
                <table className="uirefine-alerts-table w-full text-left border-collapse">
                  <thead>
                    <tr
                      className="text-xs font-semibold uppercase tracking-wider"
                      style={{ color: "var(--color-text-muted)" }}
                    >
                      <th className="pb-3 pr-4 font-semibold">Service</th>
                      <th className="pb-3 pr-4 font-semibold">Message</th>
                      <th className="pb-3 pr-4 font-semibold">Status</th>
                      <th className="pb-3 font-semibold text-right">Time</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredAlerts.map((alert) => (
                      <tr
                        key={alert.id}
                        className="border-t transition-colors duration-200 hover:opacity-90"
                        style={{ borderColor: "var(--color-border-subtle)" }}
                      >
                        <td
                          className="py-3 pr-4 text-sm font-medium whitespace-nowrap"
                          style={{ color: "var(--color-text-primary)" }}
                        >
                          {alert.service}
                        </td>
                        <td
                          className="py-3 pr-4 text-sm"
                          style={{ color: "var(--color-text-secondary)" }}
                        >
                          {alert.message}
                        </td>
                        <td className="py-3 pr-4">
                          <StatusPill status={alert.status} />
                        </td>
                        <td
                          className="py-3 text-sm text-right tabular-nums whitespace-nowrap"
                          style={{ color: "var(--color-text-muted)" }}
                        >
                          {alert.time}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
