import type { CSSProperties } from "react";
import {
  AlertTriangle,
  ChevronDown,
  Cloud,
  Database,
  FileClock,
  Gauge,
  HardDrive,
  KeyRound,
  LayoutDashboard,
  Network,
  Search,
  Server,
  Settings,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Wrench,
  Zap,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

type SidebarItem = {
  label: string;
  icon: LucideIcon;
  active?: boolean;
};

const sidebarItems: SidebarItem[] = [
  { label: "Dashboard", icon: LayoutDashboard, active: true },
  { label: "AWS Resources", icon: Cloud },
  { label: "Findings", icon: ShieldAlert },
  { label: "Security Score", icon: Gauge },
  { label: "AI Assistant", icon: Sparkles },
  { label: "Remediation", icon: Wrench },
  { label: "Audit Logs", icon: FileClock },
  { label: "Settings", icon: Settings },
];

type StatCard = {
  label: string;
  value: string;
  delta: string;
  deltaColor: string;
  sub: string;
  icon: LucideIcon;
  iconColor: string;
  iconBg: string;
};

const statCards: StatCard[] = [
  {
    label: "Total Resources",
    value: "128",
    delta: "↑ 6%",
    deltaColor: "#22C55E",
    sub: "Across 6 services",
    icon: Server,
    iconColor: "#A78BFA",
    iconBg: "rgba(139, 92, 246, 0.16)",
  },
  {
    label: "Open Findings",
    value: "12",
    delta: "↑ 3%",
    deltaColor: "#F59E0B",
    sub: "Requires attention",
    icon: ShieldAlert,
    iconColor: "#C084FC",
    iconBg: "rgba(192, 132, 252, 0.16)",
  },
  {
    label: "Critical Findings",
    value: "2",
    delta: "↑ 1",
    deltaColor: "#EF4444",
    sub: "Immediate action needed",
    icon: AlertTriangle,
    iconColor: "#EF4444",
    iconBg: "rgba(239, 68, 68, 0.16)",
  },
];

type MapNode = {
  name: string;
  meta: string;
  icon: LucideIcon;
  accent: string;
  dot: string;
  pos: CSSProperties;
  dotSide: "left" | "right";
};

const mapNodes: MapNode[] = [
  {
    name: "EC2",
    meta: "12 instances",
    icon: Server,
    accent: "#F59E0B",
    dot: "#22C55E",
    pos: { left: "6%", top: "12%" },
    dotSide: "right",
  },
  {
    name: "S3",
    meta: "8 buckets",
    icon: HardDrive,
    accent: "#22C55E",
    dot: "#22C55E",
    pos: { right: "6%", top: "12%" },
    dotSide: "left",
  },
  {
    name: "RDS",
    meta: "4 databases",
    icon: Database,
    accent: "#8B5CF6",
    dot: "#A78BFA",
    pos: { left: "2%", top: "44%" },
    dotSide: "right",
  },
  {
    name: "Lambda",
    meta: "6 functions",
    icon: Zap,
    accent: "#F59E0B",
    dot: "#22C55E",
    pos: { right: "2%", top: "44%" },
    dotSide: "left",
  },
  {
    name: "VPC",
    meta: "2 networks",
    icon: Network,
    accent: "#A78BFA",
    dot: "#22C55E",
    pos: { left: "6%", bottom: "10%" },
    dotSide: "right",
  },
  {
    name: "IAM",
    meta: "3 roles",
    icon: KeyRound,
    accent: "#EF4444",
    dot: "#EF4444",
    pos: { right: "6%", bottom: "10%" },
    dotSide: "left",
  },
];

type FindingItem = {
  title: string;
  resource: string;
  severity: string;
  color: string;
  bg: string;
};

const sampleFindings: FindingItem[] = [
  {
    title: "Public S3 bucket detected",
    resource: "S3 / us-east-1",
    severity: "Critical",
    color: "#EF4444",
    bg: "rgba(239, 68, 68, 0.14)",
  },
  {
    title: "EC2 instance without encryption",
    resource: "EC2 / us-east-1",
    severity: "High",
    color: "#F97316",
    bg: "rgba(249, 115, 22, 0.14)",
  },
  {
    title: "Overly permissive IAM policy",
    resource: "IAM / us-east-1",
    severity: "Medium",
    color: "#F59E0B",
    bg: "rgba(245, 158, 11, 0.14)",
  },
  {
    title: "Unencrypted RDS instance",
    resource: "RDS / us-east-1",
    severity: "Medium",
    color: "#F59E0B",
    bg: "rgba(245, 158, 11, 0.14)",
  },
  {
    title: "Security group allows 0.0.0.0/0",
    resource: "VPC / us-east-1",
    severity: "Low",
    color: "#22C55E",
    bg: "rgba(34, 197, 94, 0.14)",
  },
];

export default function DashboardPreview() {
  const score = 78;
  const circumference = 2 * Math.PI * 27;
  const dash = (score / 100) * circumference;

  return (
    <div
      aria-label="Illustrative CloudShield dashboard preview"
      className="relative mx-auto w-full max-w-[980px] animate-cs-fade-up"
      style={{ animationDelay: "180ms" }}
    >
      {/* Ambient violet glow behind preview */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-6 -top-8 bottom-0 -z-10 rounded-3xl bg-[radial-gradient(ellipse_at_top,rgba(139,92,246,0.34),transparent_68%)] blur-2xl"
      />

      {/* Preview Window Frame */}
      <div className="overflow-hidden rounded-2xl border border-[#A78BFA]/40 bg-gradient-to-b from-[#120D22]/95 via-[#0B0914]/95 to-[#08070D] shadow-[0_0_80px_-12px_rgba(139,92,246,0.38),inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-xl">
        <div className="flex">
          {/* Sidebar (Desktop) */}
          <aside className="hidden w-44 shrink-0 flex-col border-r border-white/[0.06] bg-white/[0.015] p-3.5 lg:flex">
            <div className="mb-5 flex items-center gap-2 px-1.5 pt-0.5">
              <span className="flex h-6 w-6 items-center justify-center rounded-md bg-gradient-to-br from-[#8B5CF6] to-[#6D28D9] text-white shadow-[0_0_12px_rgba(139,92,246,0.5)]">
                <ShieldCheck className="h-3.5 w-3.5" strokeWidth={2} />
              </span>
              <span className="text-xs font-semibold tracking-tight text-white">
                CloudShield
              </span>
            </div>

            <div className="space-y-1">
              {sidebarItems.map(({ label, icon: Icon, active }) => (
                <div
                  key={label}
                  className={`flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-[11px] transition-colors ${
                    active
                      ? "border border-[#8B5CF6]/45 bg-[#8B5CF6]/20 font-medium text-white shadow-[0_0_14px_rgba(139,92,246,0.18)]"
                      : "text-white/55"
                  }`}
                >
                  <Icon
                    className={`h-3.5 w-3.5 shrink-0 ${
                      active ? "text-[#C084FC]" : "text-white/40"
                    }`}
                  />
                  <span className="truncate">{label}</span>
                </div>
              ))}
            </div>
          </aside>

          {/* Main Dashboard Area */}
          <div className="min-w-0 flex-1 p-3.5 sm:p-4 lg:p-5">
            {/* Top Bar */}
            <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2.5">
              <div className="flex min-w-0 flex-1 items-center gap-2 rounded-lg border border-white/[0.06] bg-white/[0.035] px-3 py-1.5 text-[11px] text-white/45 sm:max-w-sm">
                <Search className="h-3.5 w-3.5 shrink-0 text-white/40" />
                <span className="truncate">
                  Search resources, findings, or anything...
                </span>
              </div>

              <div className="flex items-center gap-2">
                <span className="rounded-full border border-[#A78BFA]/25 bg-[#8B5CF6]/10 px-2.5 py-0.5 text-[10px] font-medium text-[#C084FC]">
                  Sample Preview
                </span>
                <div className="hidden items-center gap-1.5 rounded-full border border-white/[0.07] bg-white/[0.03] py-1 pl-1.5 pr-2.5 text-[11px] text-white/80 sm:flex">
                  <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#8B5CF6] text-[9px] font-bold text-white">
                    CS
                  </span>
                  <span>Demo Workspace</span>
                  <ChevronDown className="h-3 w-3 text-white/45" />
                </div>
              </div>
            </div>

            {/* Top Metric Cards */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
              {/* Security Posture Score */}
              <div className="rounded-xl border border-[#A78BFA]/15 bg-white/[0.03] p-3.5 text-left transition-colors duration-200 hover:border-[#A78BFA]/35 hover:bg-[#8B5CF6]/[0.06]">
                <p className="text-[11px] font-medium text-white/85">
                  Security Posture Score
                </p>
                <div className="mt-2.5 flex items-center gap-3">
                  <div className="relative h-14 w-14 shrink-0 drop-shadow-[0_0_8px_rgba(139,92,246,0.45)]">
                    <svg viewBox="0 0 64 64" className="h-14 w-14">
                      <defs>
                        <linearGradient
                          id="preview-score-ring"
                          x1="0"
                          y1="0"
                          x2="1"
                          y2="1"
                        >
                          <stop offset="0%" stopColor="#8B5CF6" />
                          <stop offset="60%" stopColor="#A78BFA" />
                          <stop offset="100%" stopColor="#C084FC" />
                        </linearGradient>
                      </defs>
                      <circle
                        cx="32"
                        cy="32"
                        r="27"
                        fill="none"
                        stroke="rgba(255,255,255,0.08)"
                        strokeWidth="5"
                      />
                      <circle
                        cx="32"
                        cy="32"
                        r="27"
                        fill="none"
                        stroke="url(#preview-score-ring)"
                        strokeWidth="5"
                        strokeLinecap="round"
                        strokeDasharray={`${dash} ${circumference}`}
                        transform="rotate(-90 32 32)"
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center leading-none">
                      <span className="text-base font-bold text-white">
                        {score}
                      </span>
                      <span className="mt-0.5 text-[8px] text-white/45">
                        /100
                      </span>
                    </div>
                  </div>
                  <div className="min-w-0">
                    <span className="text-[10px] font-semibold text-[#22C55E]">
                      ↑ 12%
                    </span>
                    <p className="text-xs font-semibold text-white">Good</p>
                    <p className="mt-0.5 text-[10px] leading-snug text-white/45">
                      Illustrative posture sample
                    </p>
                  </div>
                </div>
              </div>

              {/* Other 3 KPI cards */}
              {statCards.map((card) => {
                const Icon = card.icon;
                return (
                  <div
                    key={card.label}
                    className="flex flex-col justify-between rounded-xl border border-[#A78BFA]/15 bg-white/[0.03] p-3.5 text-left transition-colors duration-200 hover:border-[#A78BFA]/35 hover:bg-[#8B5CF6]/[0.06]"
                  >
                    <p className="text-[11px] font-medium text-white/85">
                      {card.label}
                    </p>
                    <div className="my-2 flex items-center gap-2.5">
                      <span
                        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full"
                        style={{
                          background: card.iconBg,
                          color: card.iconColor,
                        }}
                      >
                        <Icon className="h-3.5 w-3.5" />
                      </span>
                      <span className="text-2xl font-semibold tracking-tight text-white">
                        {card.value}
                      </span>
                      <span
                        className="ml-auto text-[10px] font-medium"
                        style={{ color: card.deltaColor }}
                      >
                        {card.delta}
                      </span>
                    </div>
                    <p className="text-[10px] text-white/45">{card.sub}</p>
                  </div>
                );
              })}
            </div>

            {/* Lower Grid: Infrastructure Map + Recent Findings */}
            <div className="mt-3 grid grid-cols-1 gap-3 lg:grid-cols-[1.38fr_1fr]">
              {/* Cloud Infrastructure Map */}
              <div className="rounded-xl border border-[#A78BFA]/15 bg-white/[0.03] p-3.5 text-left">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-medium text-white/90">
                    Cloud Infrastructure Map
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[10px] text-white/50">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#A78BFA]" />
                    Sample · AWS
                  </span>
                </div>

                {/* Desktop / Tablet Radial Map */}
                <div className="relative mt-2.5 hidden h-[225px] sm:block">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 470 225"
                    preserveAspectRatio="none"
                    className="pointer-events-none absolute inset-0 h-full w-full"
                  >
                    {[
                      [135, 52],
                      [335, 52],
                      [95, 115],
                      [375, 115],
                      [135, 180],
                      [335, 180],
                    ].map(([x, y], idx) => (
                      <line
                        key={idx}
                        x1={x}
                        y1={y}
                        x2={235}
                        y2={112}
                        stroke="rgba(167, 139, 250, 0.35)"
                        strokeWidth="1.2"
                        strokeDasharray="3 4"
                      />
                    ))}
                  </svg>

                  {/* Center AWS Hub */}
                  <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                    <div className="relative flex h-16 w-24 flex-col items-center justify-center rounded-2xl border border-[#A78BFA]/50 bg-[#171030]/95 shadow-[0_0_32px_rgba(139,92,246,0.55)]">
                      <Cloud className="h-5 w-5 text-[#C084FC]" />
                      <span className="mt-0.5 text-xs font-bold tracking-wide text-white">
                        aws
                      </span>
                    </div>
                  </div>

                  {/* Service Nodes */}
                  {mapNodes.map((node) => {
                    const Icon = node.icon;
                    return (
                      <div
                        key={node.name}
                        style={node.pos}
                        className="absolute flex min-w-[106px] items-center gap-2 rounded-lg border border-[#A78BFA]/20 bg-[#120D22]/90 px-2.5 py-2 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#A78BFA]/50"
                      >
                        <span
                          className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md"
                          style={{
                            background: `${node.accent}22`,
                            color: node.accent,
                          }}
                        >
                          <Icon className="h-3.5 w-3.5" />
                        </span>
                        <div className="min-w-0 leading-tight">
                          <p className="text-[11px] font-semibold text-white">
                            {node.name}
                          </p>
                          <p className="text-[9px] text-white/45">
                            {node.meta}
                          </p>
                        </div>
                        <span
                          className={`absolute top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full ${
                            node.dotSide === "right" ? "-right-1" : "-left-1"
                          }`}
                          style={{
                            background: node.dot,
                            boxShadow: `0 0 6px ${node.dot}`,
                          }}
                        />
                      </div>
                    );
                  })}
                </div>

                {/* Mobile Adapted Map */}
                <div className="mt-3 space-y-2.5 sm:hidden">
                  <div className="flex items-center justify-center gap-2 rounded-lg border border-[#A78BFA]/35 bg-[#171030]/80 py-2 text-xs font-semibold text-white">
                    <Cloud className="h-4 w-4 text-[#C084FC]" />
                    <span>AWS Connected Topology</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {mapNodes.map((node) => {
                      const Icon = node.icon;
                      return (
                        <div
                          key={node.name}
                          className="flex items-center gap-2 rounded-lg border border-[#A78BFA]/15 bg-[#120D22]/85 p-2"
                        >
                          <span
                            className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md"
                            style={{
                              background: `${node.accent}22`,
                              color: node.accent,
                            }}
                          >
                            <Icon className="h-3.5 w-3.5" />
                          </span>
                          <div className="min-w-0">
                            <p className="text-[11px] font-semibold text-white">
                              {node.name}
                            </p>
                            <p className="truncate text-[9px] text-white/45">
                              {node.meta}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Recent Findings */}
              <div className="rounded-xl border border-[#A78BFA]/15 bg-white/[0.03] p-3.5 text-left">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-medium text-white/90">
                    Recent Findings
                  </span>
                  <span className="text-[10px] font-medium text-[#A78BFA]">
                    Sample list
                  </span>
                </div>

                <div className="relative mt-3 divide-y divide-white/[0.05]">
                  <span
                    aria-hidden="true"
                    className="absolute bottom-3 left-[3px] top-3 w-px bg-white/10"
                  />
                  {sampleFindings.map((finding) => (
                    <div
                      key={finding.title}
                      className="relative flex items-center gap-2.5 py-2 first:pt-1 last:pb-1"
                    >
                      <span
                        className="relative z-10 h-2 w-2 shrink-0 rounded-full"
                        style={{
                          background: finding.color,
                          boxShadow: `0 0 8px ${finding.color}`,
                        }}
                      />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-[11px] font-medium text-white/90">
                          {finding.title}
                        </p>
                        <p className="text-[9px] text-white/45">
                          {finding.resource}
                        </p>
                      </div>
                      <span
                        className="shrink-0 rounded-md px-2 py-0.5 text-[9px] font-semibold"
                        style={{
                          color: finding.color,
                          background: finding.bg,
                        }}
                      >
                        {finding.severity}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Clear mockup indicator bar */}
        <div className="border-t border-white/[0.06] bg-[#08070D]/90 px-4 py-2 text-center text-[11px] text-white/45">
          Illustrative interface mockup with sample data — connect your AWS
          account to inspect your own environment.
        </div>
      </div>
    </div>
  );
}

