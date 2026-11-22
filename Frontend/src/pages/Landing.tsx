
import React from "react";
import { Link } from "react-router-dom";
import PublicNav from "../components/PublicNav";
import LandingSections from "../components/LandingSections";

/* ---------- tiny inline icons (no external deps) ---------- */

type IconProps = {
  size?: number;
  color?: string;
  stroke?: number;
  children: React.ReactNode;
};

const Icon = ({
  size = 16,
  color = "currentColor",
  stroke = 1.8,
  children,
}: IconProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth={stroke}
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    {children}
  </svg>
);

const Arrow = ({ size = 16 }: { size?: number }) => (
  <Icon size={size} stroke={2}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </Icon>
);

const ShieldCheck = ({
  size = 20,
  color = "#fff",
}: {
  size?: number;
  color?: string;
}) => (
  <Icon size={size} color={color} stroke={1.8}>
    <path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6l7-3z" />
    <path d="M9 12l2 2 4-4" />
  </Icon>
);

const CloudIcon = ({ size = 18 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="#fff">
    <path d="M7 18a4.5 4.5 0 01-.6-8.96A6 6 0 0117.7 8.4 4.8 4.8 0 0117 18H7z" />
  </svg>
);

const PlayIcon = ({ size = 16 }: { size?: number }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="#fff"
    strokeWidth="2"
    strokeLinejoin="round"
  >
    <path d="M7 4l12 8-12 8V4z" />
  </svg>
);

const Dot = ({ size = 14 }: { size?: number }) => (
  <Icon size={size} stroke={1.6}>
    <circle cx="12" cy="12" r="8" />
  </Icon>
);

/* ---------- dashboard preview data ---------- */

const sideItems = [
  "Dashboard",
  "AWS Resources",
  "Findings",
  "Security Score",
  "AI Assistant",
  "Remediation",
  "Audit Logs",
  "Settings",
];

const findings = [
  {
    t: "Public S3 bucket detected",
    s: "S3 / us-east-1",
    sev: "Critical",
    c: "#ef4444",
    bg: "rgba(239,68,68,.14)",
  },
  {
    t: "EC2 instance without encryption",
    s: "EC2 / us-east-1",
    sev: "High",
    c: "#f97316",
    bg: "rgba(249,115,22,.14)",
  },
  {
    t: "Overly permissive IAM policy",
    s: "IAM / us-east-1",
    sev: "Medium",
    c: "#f59e0b",
    bg: "rgba(245,158,11,.14)",
  },
  {
    t: "Unencrypted RDS instance",
    s: "RDS / us-east-1",
    sev: "Medium",
    c: "#f59e0b",
    bg: "rgba(245,158,11,.14)",
  },
  {
    t: "Security group allows 0.0.0.0/0",
    s: "VPC / us-east-1",
    sev: "Low",
    c: "#22c55e",
    bg: "rgba(34,197,94,.14)",
  },
];

const nodes = [
  { n: "EC2", s: "12 instances", x: 62, y: 28, c: "#f97316", dot: "#34d399" },
  { n: "S3", s: "8 buckets", x: 338, y: 28, c: "#22c55e", dot: "#34d399" },
  { n: "RDS", s: "4 databases", x: 16, y: 94, c: "#6366f1", dot: "#a78bfa" },
  { n: "Lambda", s: "6 functions", x: 380, y: 94, c: "#f97316", dot: "#34d399" },
  { n: "VPC", s: "2 networks", x: 62, y: 160, c: "#8b5cf6", dot: "#34d399" },
  { n: "IAM", s: "3 roles", x: 338, y: 160, c: "#ef4444", dot: "#ef4444" },
];

const stats = [
  {
    label: "Total Resources",
    value: "128",
    delta: "6%",
    up: "#34d399",
    sub: "Across 6 services",
    ic: "#8b5cf6",
  },
  {
    label: "Open Findings",
    value: "12",
    delta: "3%",
    up: "#ef4444",
    sub: "Requires attention",
    ic: "#8b5cf6",
  },
  {
    label: "Critical Findings",
    value: "2",
    delta: "1",
    up: "#ef4444",
    sub: "Immediate action needed",
    ic: "#ef4444",
  },
];

/* ---------- styles ---------- */

const css = `
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Instrument+Serif:ital@1&display=swap');

/* ---------- root ---------- */

.cs-root {
  position: relative;
  min-height: 940px;
  overflow: hidden;
  color: #fff;
  font-family: 'Inter', system-ui, sans-serif;
  background:
    radial-gradient(ellipse at 50% 35%, rgba(91,45,179,.20), transparent 48%),
    linear-gradient(180deg, #08070d 0%, #100b20 48%, #160d30 78%, #08070d 100%);
  -webkit-font-smoothing: antialiased;
}

.cs-root *,
.cs-root *::before,
.cs-root *::after {
  box-sizing: border-box;
}

.cs-root * {
  margin: 0;
  padding: 0;
}

.cs-root a {
  color: inherit;
  text-decoration: none;
}

.cs-root button {
  font-family: inherit;
  cursor: pointer;
}

/* ---------- atmospheric background ---------- */

.cs-bg {
  position: absolute;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
  z-index: 0;
  background:
    radial-gradient(ellipse at 0% 38%, rgba(126,34,206,.20), transparent 34%),
    radial-gradient(ellipse at 100% 38%, rgba(126,34,206,.20), transparent 34%),
    radial-gradient(ellipse at 50% 85%, rgba(109,40,217,.16), transparent 50%);
}

.cloud {
  position: absolute;
  border-radius: 50%;
  filter: blur(38px);
  opacity: .9;
}

.c1 {
  left: -8%;
  top: 12%;
  width: 34%;
  height: 46%;
  background: radial-gradient(circle, #5b2db3 0%, #3a1c7a 55%, transparent 75%);
}

.c2 {
  left: 2%;
  top: 36%;
  width: 26%;
  height: 30%;
  background: radial-gradient(circle, #7c3aed 0%, #4c1d95 55%, transparent 75%);
}

.c3 {
  left: -4%;
  top: 58%;
  width: 30%;
  height: 22%;
  background: radial-gradient(circle, #6d28d9 0%, transparent 70%);
}

.c4 {
  right: -8%;
  top: 10%;
  width: 34%;
  height: 46%;
  background: radial-gradient(circle, #5b2db3 0%, #3a1c7a 55%, transparent 75%);
}

.c5 {
  right: 2%;
  top: 34%;
  width: 26%;
  height: 30%;
  background: radial-gradient(circle, #7c3aed 0%, #4c1d95 55%, transparent 75%);
}

.c6 {
  right: -4%;
  top: 58%;
  width: 30%;
  height: 22%;
  background: radial-gradient(circle, #6d28d9 0%, transparent 70%);
}

.glow {
  position: absolute;
  left: 50%;
  top: 38%;
  width: 85%;
  height: 48%;
  transform: translateX(-50%);
  background: radial-gradient(
    ellipse,
    rgba(139,92,246,.28),
    transparent 68%
  );
  filter: blur(55px);
}

.mtn {
  position: absolute;
  bottom: 0;
  height: 34%;
  background: linear-gradient(180deg, #32156c, #0c0920);
}

.m-left {
  left: 0;
  width: 30%;
  clip-path: polygon(0 38%,18% 55%,32% 30%,52% 60%,75% 48%,100% 80%,100% 100%,0 100%);
  opacity: .85;
}

.m-right {
  right: 0;
  width: 30%;
  clip-path: polygon(0 80%,25% 48%,48% 60%,68% 28%,82% 52%,100% 36%,100% 100%,0 100%);
  opacity: .85;
}

.floor {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 12%;
  background:
    linear-gradient(180deg, transparent, rgba(91,33,182,.25)),
    linear-gradient(90deg, transparent, rgba(139,92,246,.2), transparent);
  box-shadow: 0 -8px 35px rgba(139,92,246,.16);
  opacity: .8;
}

.star {
  position: absolute;
  width: 3px;
  height: 3px;
  border-radius: 50%;
  background: #c4b5fd;
  box-shadow: 0 0 8px 2px #a78bfa;
}

/* ---------- logo and buttons ---------- */

.logo {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  display: grid;
  place-items: center;
  background: linear-gradient(135deg, #8b5cf6, #6d3ff0);
  box-shadow: 0 0 22px rgba(139,92,246,.55);
}

.logo.xs {
  width: 22px;
  height: 22px;
  border-radius: 6px;
  box-shadow: none;
}

.btn-primary,
.btn-outline {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 9px;
  font-weight: 500;
  transition:
    transform 180ms ease,
    box-shadow 180ms ease,
    border-color 180ms ease,
    background 180ms ease;
}

.btn-primary {
  border: 1px solid rgba(196,181,253,.2);
  color: #fff;
  background: linear-gradient(110deg, #a855f7, #7c3aed);
  box-shadow: 0 6px 24px rgba(124,77,255,.35);
}

.btn-outline {
  color: #fff;
  background: rgba(15,10,35,.45);
  border: 1px solid rgba(167,139,250,.38);
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 32px rgba(139,92,246,.5);
}

.btn-outline:hover {
  transform: translateY(-2px);
  border-color: rgba(167,139,250,.8);
  background: rgba(139,92,246,.12);
}

.lg {
  height: 44px;
  padding: 0 28px;
  border-radius: 14px;
  font-size: 14px;
}

.btn-primary.lg {
  padding: 0 28px;
}

/* ---------- hero ---------- */

.hero {
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding: 58px 20px 0;
}

.pill {
  min-height: 33px;
  padding: 0 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 999px;
  font-size: 11px;
  letter-spacing: 2px;
  font-weight: 500;
  color: #c4a8ff;
  background: rgba(139,92,246,.10);
  border: 1px solid rgba(167,139,250,.3);
  box-shadow: 0 0 28px rgba(139,92,246,.08);
}

.hero h1 {
  margin-top: 18px;
  font-size: clamp(44px, 5.2vw, 66px);
  line-height: 1.08;
  font-weight: 600;
  letter-spacing: -2px;
}

.hero h1 em {
  display: inline-block;
  margin-top: -4px;
  font-family: 'Instrument Serif', Georgia, serif;
  font-style: italic;
  font-weight: 400;
  font-size: clamp(58px, 6.5vw, 82px);
  letter-spacing: -.5px;
  background: linear-gradient(90deg, #d8b4fe, #a78bfa 55%, #c084fc);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.sub {
  margin-top: 18px;
  font-size: 15px;
  line-height: 1.75;
  color: #bdb5d4;
}

.cta {
  margin-top: 28px;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 16px;
}

/* ---------- dashboard preview ---------- */

.dash-wrap {
  margin-top: 42px;
  width: min(944px, 94vw);
  padding: 0;
}

.dash {
  position: relative;
  display: flex;
  height: 425px;
  overflow: hidden;
  text-align: left;
  padding: 12px 10px 0 0;
  border: 1.5px solid rgba(167,139,250,.55);
  border-bottom: 0;
  border-radius: 22px 22px 0 0;
  background: linear-gradient(145deg, #100d1c, #090711);
  box-shadow:
    0 0 80px rgba(139,92,246,.24),
    0 -12px 45px rgba(139,92,246,.14),
    inset 0 1px rgba(255,255,255,.06);
}

/* ---------- dashboard sidebar ---------- */

.side {
  width: 148px;
  padding: 6px 6px 0 14px;
  border-right: 1px solid rgba(255,255,255,.05);
  background: rgba(255,255,255,.01);
  flex-shrink: 0;
}

.side-brand {
  display: flex;
  align-items: center;
  gap: 7px;
  font-size: 11.5px;
  font-weight: 600;
  margin: 4px 0 22px 4px;
}

.side-item {
  display: flex;
  align-items: center;
  gap: 8px;
  height: 25px;
  padding: 0 10px;
  border-radius: 6px;
  font-size: 9.5px;
  color: #b9b2d6;
  transition: background 180ms ease, color 180ms ease;
}

.side-item.active {
  background: rgba(139,92,246,.25);
  color: #fff;
  border: 1px solid rgba(139,92,246,.45);
}

.side-item:not(.active) {
  height: 24.8px;
}

/* ---------- dashboard main ---------- */

.dmain {
  flex: 1;
  padding-left: 12px;
  min-width: 0;
}

.topbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 30px;
  margin-bottom: 12px;
}

.search {
  width: 405px;
  height: 26px;
  border-radius: 7px;
  background: rgba(255,255,255,.04);
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 0 10px;
  font-size: 8px;
  color: #8d86ad;
}

.user {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 8px;
  color: #e8e3fa;
  margin-right: 6px;
}

.av {
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: #7c4dff;
  display: grid;
  place-items: center;
  font-size: 8px;
  font-weight: 600;
}

/* ---------- dashboard cards ---------- */

.cards {
  display: grid;
  grid-template-columns: 1.02fr 1fr 1fr 1fr;
  gap: 12px;
}

.card {
  background: rgba(255,255,255,.035);
  border: 1px solid rgba(167,139,250,.12);
  border-radius: 10px;
  padding: 12px 14px;
  transition:
    border-color 180ms ease,
    background 180ms ease;
}

.cards .card:hover,
.lower .card:hover {
  border-color: rgba(167,139,250,.3);
  background: rgba(139,92,246,.055);
}

.c-title {
  font-size: 9.5px;
  font-weight: 500;
  color: #f0ecff;
}

.c-sub {
  font-size: 8px;
  color: #8d86ad;
  margin-top: 14px;
}

.cards .card {
  height: 104px;
}

/* ---------- security score ---------- */

.score-row {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-top: 10px;
}

.cs-ring {
  position: relative;
  width: 62px;
  height: 62px;
  flex-shrink: 0;
  filter: drop-shadow(0 0 7px rgba(139,92,246,.5));
}

.cs-ring svg {
  display: block;
}

.cs-ring-t {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  line-height: 1;
}

.cs-ring-t b {
  font-size: 17px;
  font-weight: 600;
}

.cs-ring-t small {
  font-size: 6.5px;
  color: #9a93ba;
  margin-top: 2px;
}

.score-txt {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.score-txt .cs-grow {
  font-size: 7.5px;
  color: #34d399;
}

.score-txt b {
  font-size: 9.5px;
  font-weight: 600;
}

.score-txt small {
  font-size: 7.5px;
  line-height: 1.4;
  color: #8d86ad;
}

/* ---------- resource statistics ---------- */

.stat-row {
  display: flex;
  align-items: center;
  gap: 9px;
  margin-top: 12px;
}

.stat-row b {
  font-size: 19px;
  font-weight: 500;
}

.stat-ic {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  display: grid;
  place-items: center;
}

.delta {
  margin-left: auto;
  font-size: 7.5px;
}

/* ---------- lower dashboard section ---------- */

.lower {
  display: grid;
  grid-template-columns: 1.45fr 1fr;
  gap: 12px;
  margin-top: 12px;
}

.lower .card {
  height: 240px;
  padding: 12px 14px;
}

.map-h {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.live {
  font-size: 7.5px;
  color: #9a93ba;
  display: flex;
  align-items: center;
  gap: 4px;
}

.live i {
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: #34d399;
  display: inline-block;
}

.viewall {
  font-size: 7.5px;
  color: #a78bfa;
}

/* ---------- cloud infrastructure map ---------- */

.map-body {
  position: relative;
  height: 200px;
  margin-top: 6px;
}

.lines {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

.aws {
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%,-48%);
  filter: drop-shadow(0 0 14px rgba(139,92,246,.8));
}

.node {
  position: absolute;
  display: flex;
  align-items: center;
  gap: 7px;
  height: 42px;
  padding: 0 12px 0 8px;
  border-radius: 8px;
  background: rgba(17,13,31,.9);
  border: 1px solid rgba(167,139,250,.16);
  min-width: 96px;
  transition: border-color 180ms ease, transform 180ms ease;
}

.node:hover {
  transform: translateY(-2px);
  border-color: rgba(167,139,250,.5);
}

.node b {
  display: block;
  font-size: 8.5px;
  font-weight: 500;
}

.node small {
  display: block;
  font-size: 6.5px;
  color: #8d86ad;
  margin-top: 2px;
}

.n-ic {
  width: 20px;
  height: 20px;
  border-radius: 5px;
  display: grid;
  place-items: center;
}

.n-dot {
  position: absolute;
  top: 50%;
  width: 5px;
  height: 5px;
  margin-top: -2.5px;
  border-radius: 50%;
  box-shadow: 0 0 6px currentColor;
}

/* ---------- recent findings ---------- */

.rec-list {
  position: relative;
  margin-top: 12px;
}

.rail {
  position: absolute;
  left: 3px;
  top: 8px;
  bottom: 8px;
  width: 1px;
  background: rgba(255,255,255,.1);
}

.f-row {
  position: relative;
  display: flex;
  align-items: center;
  gap: 10px;
  height: 41.5px;
  border-bottom: 1px solid rgba(255,255,255,.05);
}

.f-row:last-child {
  border-bottom: 0;
}

.f-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  flex-shrink: 0;
  box-shadow: 0 0 6px currentColor;
  z-index: 1;
}

.f-txt {
  flex: 1;
  min-width: 0;
}

.f-txt b {
  display: block;
  font-size: 8px;
  font-weight: 500;
  color: #f0ecff;
  white-space: nowrap;
}

.f-txt small {
  display: block;
  font-size: 6.5px;
  color: #8d86ad;
  margin-top: 3px;
}

.badge {
  font-size: 7px;
  font-weight: 500;
  padding: 3px 8px;
  border-radius: 5px;
  flex-shrink: 0;
}

/* ---------- responsive ---------- */

@media (max-width: 1024px) {
  .dash-wrap {
    width: 96vw;
  }
}

@media (max-width: 860px) {
  .hero {
    padding: 42px 16px 0;
  }

  .hero h1 {
    font-size: 40px;
  }

  .hero h1 em {
    font-size: 54px;
  }

  .dash-wrap {
    width: 96vw;
    overflow-x: auto;
  }

  .dash {
    min-width: 700px;
    height: 425px;
  }

  .side {
    display: none;
  }
}

@media (max-width: 640px) {
  .hero {
    padding: 42px 16px 0;
  }

  .pill {
    min-height: 30px;
    height: auto;
    padding: 8px 12px;
    font-size: 9px;
    letter-spacing: 1.5px;
  }

  .hero h1 {
    font-size: 42px;
    letter-spacing: -1.5px;
  }

  .hero h1 em {
    font-size: 56px;
  }

  .sub {
    font-size: 14px;
  }

  .sub br {
    display: none;
  }

  .cta {
    width: 100%;
    max-width: 320px;
    gap: 10px;
  }

  .lg {
    padding: 0 18px;
    font-size: 12px;
  }

  .dash-wrap {
    width: 100%;
    max-width: 100%;
    margin-top: 34px;
  }

  .dash {
    min-width: 680px;
  }
}

@media (max-width: 420px) {
  .hero h1 {
    font-size: 36px;
  }

  .hero h1 em {
    font-size: 49px;
  }

  .sub {
    font-size: 12px;
  }

  .cta {
    max-width: 290px;
  }

  .lg {
    padding: 0 14px;
    font-size: 11px;
  }
}
`;

/* ---------- component ---------- */

export default function Landing() {
  const isLoggedIn = Boolean(localStorage.getItem("cloudshield_token"));

  return (
    <>
      <div className="cs-root">
        <style>{css}</style>

        {/* background layers */}
        <div className="cs-bg">
          <div className="cloud c1" />
          <div className="cloud c2" />
          <div className="cloud c3" />
          <div className="cloud c4" />
          <div className="cloud c5" />
          <div className="cloud c6" />

          <div className="glow" />

          <div className="mtn m-left" />
          <div className="mtn m-right" />

          <div className="floor" />

          <span className="star" style={{ left: "19%", top: "24%" }} />
          <span className="star" style={{ left: "80.8%", top: "19.5%" }} />
          <span className="star" style={{ left: "19%", top: "43%" }} />
          <span
            className="star"
            style={{ left: "61%", top: "10%", opacity: 0.6 }}
          />
        </div>

        {/* navigation */}
        <PublicNav />

        {/* hero */}
        <main className="hero">
          <div className="pill">
            CLOUD SECURITY POSTURE MANAGEMENT
          </div>

          <h1>
            Secure your cloud,
            <br />
            <em>confidently.</em>
          </h1>

          <p className="sub">
            Discover AWS misconfigurations, prioritize risk,
            <br />
            and get actionable security insights — all in one place.
          </p>

          <div className="cta">
            <Link
              to={isLoggedIn ? "/connect" : "/register"}
              className="btn-primary lg"
            >
              <CloudIcon />
              Connect AWS
              <Arrow />
            </Link>

            <Link to="/platform" className="btn-outline lg">
              <PlayIcon />
              Explore platform
            </Link>
          </div>

          {/* dashboard mock */}
          <div className="dash-wrap">
            <div className="dash">

              {/* sidebar */}
              <aside className="side">
                <div className="side-brand">
                  <div className="logo xs">
                    <ShieldCheck size={13} />
                  </div>
                  <span>CloudShield</span>
                </div>

                {sideItems.map((s, i) => (
                  <div
                    key={s}
                    className={"side-item" + (i === 0 ? " active" : "")}
                  >
                    <Dot size={11} />
                    {s}
                  </div>
                ))}
              </aside>

              {/* dashboard main */}
              <section className="dmain">
                <div className="topbar">
                  <div className="search">
                    <Icon size={10}>
                      <circle cx="11" cy="11" r="7" />
                      <path d="M20 20l-4-4" />
                    </Icon>
                    Search resources, findings, or anything...
                  </div>

                  <div className="user">
                    <span className="av">V</span>
                    Vaibhvee
                    <Icon size={9}>
                      <path d="M6 9l6 6 6-6" />
                    </Icon>
                  </div>
                </div>

                {/* statistics */}
                <div className="cards">

                  {/* security score */}
                  <div className="card score">
                    <div className="c-title">
                      Security Posture Score
                    </div>

                    <div className="score-row">
                      <div className="cs-ring">
                        <svg viewBox="0 0 64 64" width="62" height="62">
                          <defs>
                            <linearGradient
                              id="rg"
                              x1="0"
                              y1="0"
                              x2="1"
                              y2="1"
                            >
                              <stop offset="0%" stopColor="#8b5cf6" />
                              <stop offset="100%" stopColor="#38bdf8" />
                            </linearGradient>
                          </defs>

                          <circle
                            cx="32"
                            cy="32"
                            r="27"
                            fill="none"
                            stroke="rgba(255,255,255,.08)"
                            strokeWidth="5"
                          />

                          <circle
                            cx="32"
                            cy="32"
                            r="27"
                            fill="none"
                            stroke="url(#rg)"
                            strokeWidth="5"
                            strokeLinecap="round"
                            strokeDasharray={`${0.78 * 169.6} 169.6`}
                            transform="rotate(-90 32 32)"
                          />
                        </svg>

                        <div className="cs-ring-t">
                          <b>78</b>
                          <small>/100</small>
                        </div>
                      </div>

                      <div className="score-txt">
                        <span className="cs-grow">↑ 12%</span>
                        <b>Good</b>
                        <small>
                          Your cloud is
                          <br />
                          mostly secure
                        </small>
                      </div>
                    </div>
                  </div>

                  {stats.map((s) => (
                    <div className="card" key={s.label}>
                      <div className="c-title">{s.label}</div>

                      <div className="stat-row">
                        <span
                          className="stat-ic"
                          style={{
                            background:
                              s.ic === "#ef4444"
                                ? "rgba(239,68,68,.18)"
                                : "rgba(139,92,246,.18)",
                          }}
                        >
                          <Icon size={13} color={s.ic}>
                            <rect
                              x="5"
                              y="5"
                              width="14"
                              height="14"
                              rx="3"
                            />
                            <path d="M9 10h6M9 14h6" />
                          </Icon>
                        </span>

                        <b>{s.value}</b>

                        <span className="delta" style={{ color: s.up }}>
                          ↑ {s.delta}
                        </span>
                      </div>

                      <div className="c-sub">{s.sub}</div>
                    </div>
                  ))}
                </div>

                {/* lower dashboard section */}
                <div className="lower">

                  {/* infrastructure map */}
                  <div className="card map">
                    <div className="map-h">
                      <span className="c-title">
                        Cloud Infrastructure Map
                      </span>

                      <span className="live">
                        Live <i /> AWS
                      </span>
                    </div>

                    <div className="map-body">
                      <svg
                        className="lines"
                        viewBox="0 0 470 210"
                        preserveAspectRatio="none"
                      >
                        {[
                          [148, 56],
                          [338, 56],
                          [100, 122],
                          [380, 122],
                          [148, 188],
                          [338, 188],
                        ].map(([x, y], i) => (
                          <line
                            key={i}
                            x1={x}
                            y1={y}
                            x2={235}
                            y2={110}
                            stroke="rgba(139,92,246,.35)"
                            strokeWidth="1"
                            strokeDasharray="2 4"
                          />
                        ))}
                      </svg>

                      <div className="aws">
                        <svg width="120" height="92" viewBox="0 0 120 92">
                          <defs>
                            <filter id="gl">
                              <feGaussianBlur stdDeviation="3" />
                            </filter>
                          </defs>

                          <path
                            d="M30 76a20 20 0 01-3-39.7A28 28 0 0182 26a22 22 0 018 43c-1 4-4 7-9 7H30z"
                            fill="rgba(139,92,246,.35)"
                            stroke="#a78bfa"
                            strokeWidth="1.6"
                            filter="url(#gl)"
                          />

                          <path
                            d="M30 76a20 20 0 01-3-39.7A28 28 0 0182 26a22 22 0 018 43c-1 4-4 7-9 7H30z"
                            fill="#1a1236"
                            stroke="#a78bfa"
                            strokeWidth="1.4"
                          />

                          <text
                            x="60"
                            y="52"
                            textAnchor="middle"
                            fill="#fff"
                            fontSize="20"
                            fontWeight="700"
                          >
                            aws
                          </text>

                          <path
                            d="M44 60q16 8 32 0"
                            stroke="#fff"
                            strokeWidth="1.8"
                            fill="none"
                            strokeLinecap="round"
                          />
                        </svg>
                      </div>

                      {nodes.map((n) => (
                        <div
                          className="node"
                          key={n.n}
                          style={{ left: n.x, top: n.y }}
                        >
                          <span
                            className="n-ic"
                            style={{
                              background: n.c + "33",
                              color: n.c,
                            }}
                          >
                            <Icon size={13}>
                              <rect
                                x="4"
                                y="4"
                                width="16"
                                height="16"
                                rx="3"
                              />
                              <path d="M9 9h6v6H9z" />
                            </Icon>
                          </span>

                          <div>
                            <b>{n.n}</b>
                            <small>{n.s}</small>
                          </div>

                          <i
                            className="n-dot"
                            style={{
                              background: n.dot,
                              [n.x < 235 ? "right" : "left"]: -4,
                            } as React.CSSProperties}
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* recent findings */}
                  <div className="card rec">
                    <div className="map-h">
                      <span className="c-title">
                        Recent Findings
                      </span>

                      <span className="viewall">
                        View all →
                      </span>
                    </div>

                    <div className="rec-list">
                      <div className="rail" />

                      {findings.map((f) => (
                        <div className="f-row" key={f.t}>
                          <i
                            className="f-dot"
                            style={{ background: f.c }}
                          />

                          <div className="f-txt">
                            <b>{f.t}</b>
                            <small>{f.s}</small>
                          </div>

                          <span
                            className="badge"
                            style={{
                              color: f.c,
                              background: f.bg,
                            }}
                          >
                            {f.sev}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </section>
            </div>
          </div>
        </main>
      </div>

      {/* sections below the hero */}
      <LandingSections />
    </>
  );
}
