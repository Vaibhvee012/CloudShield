import { Link, NavLink } from "react-router-dom";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { signOut } from "../services/api";

const navLinks = [
  { to: "/platform", label: "Platform" },
  { to: "/security", label: "Security" },
  { to: "/docs", label: "Documentation" },
];

export default function PublicNav() {
  const isLoggedIn = Boolean(localStorage.getItem("cloudshield_token"));

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#A78BFA]/15 bg-[#08070D]/75 backdrop-blur-xl">
      <nav
        aria-label="Main"
        className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-3 gap-y-2.5 px-4 py-3 sm:px-6 lg:px-10"
      >
        {/* Brand */}
        <Link
          to="/"
          className="group inline-flex shrink-0 items-center gap-2 text-white transition-opacity hover:opacity-95 sm:gap-2.5"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-[#8B5CF6] to-[#6D28D9] text-white shadow-[0_0_22px_rgba(139,92,246,0.45)] ring-1 ring-white/15 transition-transform duration-200 group-hover:scale-105 sm:h-9 sm:w-9">
            <ShieldCheck className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={2} />
          </span>
          <span className="text-[15px] font-bold tracking-tight text-white sm:text-[17px]">
            Cloud<span className="text-[#A78BFA]">Shield</span>
          </span>
        </Link>

        {/* Center Navigation Links */}
        <div className="order-3 flex w-full items-center justify-center gap-6 border-t border-[#A78BFA]/10 pt-2.5 md:order-2 md:w-auto md:gap-9 md:border-t-0 md:pt-0">
          {navLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `relative py-1 text-[13px] font-medium transition-colors duration-200 ${
                  isActive
                    ? "text-white after:scale-x-100"
                    : "text-white/65 hover:text-white after:scale-x-0 hover:after:scale-x-100"
                } after:absolute after:inset-x-0 after:-bottom-0.5 after:h-[2px] after:origin-left after:rounded-full after:bg-gradient-to-r after:from-[#8B5CF6] after:to-[#C084FC] after:transition-transform after:duration-200`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </div>

        {/* Auth / App Actions */}
        <div className="order-2 flex shrink-0 items-center gap-2 md:order-3 sm:gap-2.5">
          {isLoggedIn ? (
            <>
              <button
                type="button"
                onClick={signOut}
                className="inline-flex h-8 cursor-pointer items-center justify-center rounded-full border border-[#A78BFA]/25 bg-white/[0.03] px-3 text-[11px] font-semibold text-white/85 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#A78BFA]/60 hover:bg-[#8B5CF6]/15 hover:text-white sm:h-9 sm:px-5 sm:text-[13px]"
              >
                Sign out
              </button>

              <Link
                to="/dashboard"
                className="inline-flex h-8 items-center justify-center gap-1 rounded-full border border-[#C084FC]/30 bg-gradient-to-r from-[#8B5CF6] to-[#7C3AED] px-3 text-[11px] font-semibold text-white shadow-[0_4px_20px_rgba(139,92,246,0.38)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_28px_rgba(139,92,246,0.55)] sm:h-9 sm:gap-1.5 sm:px-5 sm:text-[13px]"
              >
                Dashboard
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="inline-flex h-8 items-center justify-center rounded-full border border-[#A78BFA]/30 bg-[#0B0914]/80 px-3 text-[11px] font-semibold text-white/85 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#A78BFA]/70 hover:bg-[#8B5CF6]/15 hover:text-white sm:h-9 sm:px-5 sm:text-[13px]"
              >
                Sign in
              </Link>

              <Link
                to="/register"
                className="inline-flex h-8 items-center justify-center gap-1 rounded-full border border-[#C084FC]/30 bg-gradient-to-r from-[#8B5CF6] to-[#7C3AED] px-3 text-[11px] font-semibold text-white shadow-[0_4px_20px_rgba(139,92,246,0.38)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_28px_rgba(139,92,246,0.55)] sm:h-9 sm:gap-1.5 sm:px-5 sm:text-[13px]"
              >
                Get started
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}
