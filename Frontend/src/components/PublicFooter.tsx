import { Link } from "react-router-dom";
import { ShieldCheck } from "lucide-react";

const platformLinks = [
  { to: "/platform", label: "Platform Overview" },
  { to: "/#features", label: "Features" },
  { to: "/#how-it-works", label: "How It Works" },
];

const securityLinks = [
  { to: "/security", label: "Security Architecture" },
  { to: "/#security-features", label: "Capabilities" },
  { to: "/login", label: "Sign In" },
];

const docLinks = [
  { to: "/docs", label: "Documentation" },
  { to: "/docs#role", label: "IAM Role Setup" },
  { to: "/register", label: "Get Started" },
];

export default function PublicFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#A78BFA]/12 bg-[#08070D] px-5 py-14 text-white">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          {/* Brand */}
          <div>
            <Link to="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#8B5CF6] to-[#6D28D9] text-white shadow-[0_0_16px_rgba(139,92,246,0.35)]">
                <ShieldCheck className="h-4 w-4" strokeWidth={2} />
              </span>
              <span className="text-base font-bold tracking-tight">
                Cloud<span className="text-[#A78BFA]">Shield</span>
              </span>
            </Link>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-white/50">
              Read-only AWS Cloud Security Posture Management with risk
              prioritization and advisory AI insights.
            </p>
          </div>

          {/* Platform */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A78BFA]">
              Platform
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/55">
              {platformLinks.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Security */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A78BFA]">
              Security
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/55">
              {securityLinks.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Documentation */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A78BFA]">
              Documentation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/55">
              {docLinks.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/[0.06] pt-6 text-xs text-white/40 sm:flex-row sm:items-center">
          <p>© {year} CloudShield. All rights reserved.</p>
          <p>Cloud Security Posture Management for AWS</p>
        </div>
      </div>
    </footer>
  );
}
