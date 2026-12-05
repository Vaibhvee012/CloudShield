import { Link, NavLink } from "react-router-dom";
import { signOut } from "../services/api";

const ShieldIcon = ({ size = 22 }: { size?: number }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M12 3 20 6v5c0 5-3.4 8.5-8 10-4.6-1.5-8-5-8-10V6l8-3Z" />
    <path d="m9 12 2 2 4-4" />
  </svg>
);

const ArrowIcon = () => (
  <svg
    width="15"
    height="15"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export default function PublicNav() {
  const isLoggedIn = Boolean(localStorage.getItem("cloudshield_token"));

  return (
    <>
      <style>{`
        .public-nav {
          position: relative;
          z-index: 20;
          width: 100%;
          padding: 18px 6%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 28px;
          background: rgba(8, 7, 13, 0.55);
          border-bottom: 1px solid rgba(167, 139, 250, 0.12);
          backdrop-filter: blur(18px);
          -webkit-backdrop-filter: blur(18px);
        }

        .public-brand {
          display: inline-flex;
          align-items: center;
          gap: 11px;
          text-decoration: none;
          color: #fff;
          flex-shrink: 0;
        }

        .public-brand-icon {
          width: 39px;
          height: 39px;
          display: grid;
          place-items: center;
          color: #fff;
          border-radius: 12px;
          background: linear-gradient(135deg, #9b72ff, #6d3fe8);
          box-shadow: 0 4px 22px rgba(139, 92, 246, 0.35);
        }

        .public-brand-name {
          font-size: 18px;
          font-weight: 700;
          letter-spacing: -0.6px;
        }

        .public-brand-name span {
          color: #a78bfa;
        }

        .public-nav-links {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 34px;
        }

        .public-nav-link {
          position: relative;
          padding: 8px 0;
          color: #a9a1bc;
          text-decoration: none;
          font-size: 13px;
          font-weight: 500;
          transition: color 180ms ease;
        }

        .public-nav-link:hover,
        .public-nav-link.active {
          color: #fff;
        }

        .public-nav-link::after {
          content: "";
          position: absolute;
          left: 0;
          right: 0;
          bottom: 1px;
          height: 2px;
          border-radius: 4px;
          background: linear-gradient(90deg, #8b5cf6, #c4b5fd);
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 180ms ease;
        }

        .public-nav-link:hover::after,
        .public-nav-link.active::after {
          transform: scaleX(1);
        }

        .public-nav-actions {
          display: flex;
          align-items: center;
          gap: 12px;
          flex-shrink: 0;
        }

        .public-nav-btn {
          min-height: 39px;
          padding: 0 19px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          border-radius: 10px;
          text-decoration: none;
          font-family: inherit;
          font-size: 12.5px;
          font-weight: 600;
          cursor: pointer;
          transition:
            transform 180ms ease,
            background 180ms ease,
            border-color 180ms ease,
            box-shadow 180ms ease;
        }

        .public-nav-btn:hover {
          transform: translateY(-2px);
        }

        .public-nav-btn.secondary {
          color: #ded7ef;
          background: rgba(255, 255, 255, 0.035);
          border: 1px solid rgba(167, 139, 250, 0.2);
        }

        .public-nav-btn.secondary:hover {
          color: #fff;
          background: rgba(139, 92, 246, 0.12);
          border-color: rgba(167, 139, 250, 0.5);
        }

        .public-nav-btn.primary {
          color: #fff;
          border: 1px solid rgba(196, 181, 253, 0.25);
          background: linear-gradient(135deg, #9468f5, #7042df);
          box-shadow: 0 5px 20px rgba(139, 92, 246, 0.25);
        }

        .public-nav-btn.primary:hover {
          box-shadow: 0 8px 28px rgba(139, 92, 246, 0.4);
        }

        @media (max-width: 760px) {
          .public-nav {
            padding: 15px 5%;
            flex-wrap: wrap;
            gap: 15px;
          }

          .public-nav-links {
            order: 3;
            width: 100%;
            justify-content: center;
            gap: clamp(18px, 5vw, 32px);
            border-top: 1px solid rgba(167, 139, 250, 0.1);
            padding-top: 12px;
          }

          .public-nav-actions {
            margin-left: auto;
          }
        }

        @media (max-width: 420px) {
          .public-brand-name {
            font-size: 16px;
          }

          .public-brand-icon {
            width: 34px;
            height: 34px;
          }

          .public-nav-actions {
            gap: 7px;
          }

          .public-nav-btn {
            min-height: 35px;
            padding: 0 11px;
            font-size: 11px;
          }

          .public-nav-links {
            gap: 17px;
          }

          .public-nav-link {
            font-size: 11px;
          }
        }
      `}</style>

      <nav className="public-nav" aria-label="Main">s
        <Link to="/" className="public-brand">
          <div className="public-brand-icon">
            <ShieldIcon />
          </div>

          <span className="public-brand-name">
            Cloud<span>Shield</span>
          </span>
        </Link>

        <div className="public-nav-links">
          <NavLink
            to="/platform"
            className={({ isActive }) =>
              `public-nav-link${isActive ? " active" : ""}`
            }
          >
            Platform
          </NavLink>

          <NavLink
            to="/security"
            className={({ isActive }) =>
              `public-nav-link${isActive ? " active" : ""}`
            }
          >
            Security
          </NavLink>

          <NavLink
            to="/docs"
            className={({ isActive }) =>
              `public-nav-link${isActive ? " active" : ""}`
            }
          >
            Documentation
          </NavLink>
        </div>

        <div className="public-nav-actions">
          {isLoggedIn ? (
            <>
              <button
                type="button"
                className="public-nav-btn secondary"
                onClick={signOut}
              >
                Sign out
              </button>

              <Link to="/dashboard" className="public-nav-btn primary">
                Dashboard <ArrowIcon />
              </Link>
            </>
          ) : (
            <>
              <Link to="/login" className="public-nav-btn secondary">
                Sign in
              </Link>

              <Link to="/register" className="public-nav-btn primary">
                Get started <ArrowIcon />
              </Link>
            </>
          )}
        </div>
      </nav>
    </>
  );
}