import { Link } from "react-router-dom";
import { ArrowRight, Cloud, Play } from "lucide-react";
import PublicNav from "../components/PublicNav";
import DashboardPreview from "../components/DashboardPreview";
import LandingSections from "../components/LandingSections";

type Star = {
  left: string;
  top: string;
  size: number;
  delay: string;
  opacity: number;
  flare?: boolean;
};

const stars: Star[] = [
  { left: "14%", top: "14%", size: 2, delay: "0s", opacity: 0.7 },
  { left: "19%", top: "24%", size: 3, delay: "0.8s", opacity: 0.95, flare: true },
  { left: "26%", top: "9%", size: 1.5, delay: "1.6s", opacity: 0.5 },
  { left: "35%", top: "18%", size: 2, delay: "2.2s", opacity: 0.65 },
  { left: "61%", top: "10%", size: 2, delay: "0.5s", opacity: 0.65 },
  { left: "73%", top: "15%", size: 1.5, delay: "1.9s", opacity: 0.55 },
  { left: "81%", top: "20%", size: 3, delay: "1.1s", opacity: 0.95, flare: true },
  { left: "88%", top: "12%", size: 2, delay: "2.7s", opacity: 0.6 },
  { left: "18%", top: "43%", size: 2.5, delay: "1.4s", opacity: 0.85 },
  { left: "84%", top: "39%", size: 2.5, delay: "2.1s", opacity: 0.8 },
];

export default function Landing() {
  const isLoggedIn = Boolean(localStorage.getItem("cloudshield_token"));

  return (
    <div className="min-h-screen bg-[#08070D] text-white selection:bg-[#8B5CF6]/35 selection:text-white">
      <PublicNav />

      {/* Hero + Atmospheric Backdrop + Dashboard Preview */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#08070D] via-[#0E091E] to-[#08070D]">
        {/* Atmospheric Sky, Clouds, Orbital Arc, Mountains & Horizon */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          {/* Central radial aura */}
          <div className="absolute left-1/2 top-[28%] h-[520px] w-[960px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(139,92,246,0.22),rgba(109,40,217,0.08)_48%,transparent_72%)] blur-3xl" />

          {/* Subtle celestial orbital arc */}
          <svg
            viewBox="0 0 1440 760"
            preserveAspectRatio="xMidYMid slice"
            className="absolute inset-0 h-full w-full opacity-35"
          >
            <defs>
              <linearGradient id="cs-arc" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="rgba(167,139,250,0)" />
                <stop offset="35%" stopColor="rgba(167,139,250,0.28)" />
                <stop offset="65%" stopColor="rgba(192,132,252,0.35)" />
                <stop offset="100%" stopColor="rgba(167,139,250,0)" />
              </linearGradient>
            </defs>
            <ellipse
              cx="720"
              cy="640"
              rx="690"
              ry="440"
              fill="none"
              stroke="url(#cs-arc)"
              strokeWidth="1.2"
            />
          </svg>

          {/* Twinkling Stars */}
          {stars.map((s, idx) => (
            <span
              key={idx}
              className="animate-cs-twinkle absolute rounded-full bg-[#DDD6FE]"
              style={{
                left: s.left,
                top: s.top,
                width: `${s.size}px`,
                height: `${s.size}px`,
                opacity: s.opacity,
                animationDelay: s.delay,
                boxShadow: s.flare
                  ? "0 0 12px 3px rgba(167, 139, 250, 0.85)"
                  : "0 0 6px 1px rgba(167, 139, 250, 0.55)",
              }}
            />
          ))}

          {/* Volumetric Left & Right Cloud Formations */}
          <svg
            viewBox="0 0 1440 860"
            preserveAspectRatio="xMidYMid slice"
            className="absolute inset-0 h-full w-full"
          >
            <defs>
              <radialGradient id="cloud-left-deep" cx="35%" cy="45%" r="65%">
                <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.52" />
                <stop offset="48%" stopColor="#4C1D95" stopOpacity="0.48" />
                <stop offset="100%" stopColor="#0B0914" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="cloud-left-rim" cx="65%" cy="35%" r="60%">
                <stop offset="0%" stopColor="#C084FC" stopOpacity="0.42" />
                <stop offset="55%" stopColor="#7C3AED" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#08070D" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="cloud-right-deep" cx="65%" cy="45%" r="65%">
                <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.52" />
                <stop offset="48%" stopColor="#4C1D95" stopOpacity="0.48" />
                <stop offset="100%" stopColor="#0B0914" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="cloud-right-rim" cx="35%" cy="35%" r="60%">
                <stop offset="0%" stopColor="#C084FC" stopOpacity="0.42" />
                <stop offset="55%" stopColor="#7C3AED" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#08070D" stopOpacity="0" />
              </radialGradient>
              <filter id="cloud-soft" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="22" />
              </filter>
              <filter id="cloud-crisp" x="-15%" y="-15%" width="130%" height="130%">
                <feGaussianBlur stdDeviation="10" />
              </filter>
            </defs>

            {/* Left Cloud Bank */}
            <g filter="url(#cloud-soft)">
              <circle cx="80" cy="340" r="210" fill="url(#cloud-left-deep)" />
              <circle cx="195" cy="455" r="185" fill="url(#cloud-left-deep)" />
              <circle cx="40" cy="520" r="220" fill="url(#cloud-left-deep)" />
              <circle cx="290" cy="590" r="170" fill="url(#cloud-left-deep)" />
            </g>
            <g filter="url(#cloud-crisp)" opacity="0.85">
              <circle cx="120" cy="270" r="105" fill="url(#cloud-left-rim)" />
              <circle cx="215" cy="365" r="115" fill="url(#cloud-left-rim)" />
              <circle cx="165" cy="480" r="125" fill="url(#cloud-left-rim)" />
              <circle cx="75" cy="410" r="110" fill="url(#cloud-left-rim)" />
            </g>

            {/* Right Cloud Bank */}
            <g filter="url(#cloud-soft)">
              <circle cx="1360" cy="320" r="220" fill="url(#cloud-right-deep)" />
              <circle cx="1245" cy="445" r="190" fill="url(#cloud-right-deep)" />
              <circle cx="1400" cy="520" r="220" fill="url(#cloud-right-deep)" />
              <circle cx="1150" cy="595" r="175" fill="url(#cloud-right-deep)" />
            </g>
            <g filter="url(#cloud-crisp)" opacity="0.85">
              <circle cx="1315" cy="255" r="110" fill="url(#cloud-right-rim)" />
              <circle cx="1225" cy="360" r="118" fill="url(#cloud-right-rim)" />
              <circle cx="1275" cy="475" r="125" fill="url(#cloud-right-rim)" />
              <circle cx="1365" cy="410" r="110" fill="url(#cloud-right-rim)" />
            </g>
          </svg>

          {/* Subtle Atmospheric Mountain Silhouettes Framing Lower Corners */}
          <svg
            viewBox="0 0 1440 320"
            preserveAspectRatio="none"
            className="absolute bottom-0 left-0 right-0 h-56 w-full sm:h-72"
          >
            <defs>
              <linearGradient id="mtn-grad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#3B1A7A" stopOpacity="0.62" />
                <stop offset="65%" stopColor="#120A28" stopOpacity="0.92" />
                <stop offset="100%" stopColor="#08070D" stopOpacity="1" />
              </linearGradient>
            </defs>
            <path
              d="M0,145 L75,180 L135,115 L210,195 L295,155 L395,245 L470,295 L0,320 Z"
              fill="url(#mtn-grad)"
            />
            <path
              d="M1440,135 L1365,175 L1295,105 L1215,190 L1125,155 L1035,245 L960,295 L1440,320 Z"
              fill="url(#mtn-grad)"
            />
          </svg>

          {/* Reflective Horizon Glow beneath Dashboard Preview */}
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#08070D] via-[#0B0914]/85 to-transparent" />
          <div className="absolute bottom-0 left-1/2 h-24 w-[75%] -translate-x-1/2 rounded-full bg-[#8B5CF6]/20 blur-3xl" />
        </div>

        {/* Hero Foreground Content */}
        <main className="relative z-10 mx-auto max-w-6xl px-4 pb-16 pt-12 text-center sm:px-6 sm:pt-16 lg:pb-24 lg:pt-20">
          <div className="animate-cs-fade-up inline-flex items-center gap-2 rounded-full border border-[#A78BFA]/30 bg-[#8B5CF6]/10 px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#D8B4FE] shadow-[0_0_24px_rgba(139,92,246,0.16)] backdrop-blur-md">
            Cloud Security Posture Management
          </div>

          <h1
            className="animate-cs-fade-up mx-auto mt-6 max-w-3xl text-4xl font-semibold leading-[1.06] tracking-tight text-white sm:text-6xl lg:text-[68px]"
            style={{ animationDelay: "60ms" }}
          >
            Secure your cloud,
            <br />
            <span className="font-serif-italic inline-block bg-gradient-to-r from-[#EDE9FE] via-[#A78BFA] to-[#C084FC] bg-clip-text text-[52px] font-normal leading-[1.02] tracking-normal text-transparent drop-shadow-[0_0_28px_rgba(167,139,250,0.35)] sm:text-[74px] lg:text-[86px]">
              confidently.
            </span>
          </h1>

          <p
            className="animate-cs-fade-up mx-auto mt-5 max-w-xl text-sm leading-relaxed text-white/70 sm:text-base sm:leading-7"
            style={{ animationDelay: "110ms" }}
          >
            Discover AWS misconfigurations, prioritize risk, and get actionable
            security insights — all in one place.
          </p>

          {/* Hero CTAs */}
          <div
            className="animate-cs-fade-up mt-8 flex flex-wrap items-center justify-center gap-3.5"
            style={{ animationDelay: "150ms" }}
          >
            <Link
              to={isLoggedIn ? "/connect" : "/register"}
              className="inline-flex h-11 items-center justify-center gap-2.5 rounded-full border border-[#C084FC]/30 bg-gradient-to-r from-[#8B5CF6] to-[#7C3AED] px-6 text-sm font-semibold text-white shadow-[0_8px_30px_rgba(139,92,246,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_36px_rgba(139,92,246,0.62)]"
            >
              <Cloud className="h-4 w-4" />
              <span>Connect AWS</span>
              <ArrowRight className="h-4 w-4" />
            </Link>

            <Link
              to="/platform"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-[#A78BFA]/35 bg-[#0B0914]/75 px-6 text-sm font-medium text-white/90 backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-[#A78BFA]/75 hover:bg-[#8B5CF6]/15 hover:text-white"
            >
              <Play className="h-3.5 w-3.5 text-[#A78BFA]" />
              <span>Explore Platform</span>
            </Link>
          </div>

          {/* Overlapping Dashboard Preview */}
          <div className="mt-12 sm:mt-14">
            <DashboardPreview />
          </div>
        </main>
      </section>

      {/* Post-Hero Landing Sections + Footer */}
      <LandingSections />
    </div>
  );
}
