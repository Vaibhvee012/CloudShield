import { Link } from "react-router-dom";
import {
  ArrowRight,
  Check,
  CloudCog,
  Gauge,
  Layers,
  ListChecks,
  ListOrdered,
  ScrollText,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Wrench,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import PublicFooter from "./PublicFooter";

type FeatureCard = {
  title: string;
  body: string;
  icon: LucideIcon;
};

const platformFeatures: FeatureCard[] = [
  {
    title: "Cloud Resource Discovery",
    body: "Inventory EC2, S3, RDS, and IAM configurations across your connected AWS account through a read-only IAM role and track sync history.",
    icon: CloudCog,
  },
  {
    title: "Security Posture Scoring",
    body: "Measure your cloud health with a 0 to 100 CloudShield posture score calculated transparently from your open security findings.",
    icon: Gauge,
  },
  {
    title: "Intelligent Risk Analysis",
    body: "Evaluate discovered infrastructure against security rules and classify findings from Critical to Low so high-impact gaps stand out.",
    icon: ShieldAlert,
  },
  {
    title: "AI Security Assistant",
    body: "Ask context-aware questions about your findings in plain language and get advisory prioritization and step-by-step guidance.",
    icon: Sparkles,
  },
  {
    title: "Automated Remediation",
    body: "Generate actionable remediation playbooks and track action statuses from open to resolved while keeping AWS changes under your control.",
    icon: Wrench,
  },
  {
    title: "Audit Logs and Monitoring",
    body: "Record sign-ins, AWS sync runs, AI requests, remediation updates, and denied access attempts in a per-user audit trail.",
    icon: ScrollText,
  },
];

const workflowSteps = [
  {
    step: "01",
    title: "Connect your AWS Account",
    body: "Create a least-privilege, read-only IAM role in AWS and submit its ARN. CloudShield validates role assumption via AWS STS without access keys.",
  },
  {
    step: "02",
    title: "Discover and Analyze Cloud Resources",
    body: "Run a sync to discover supported AWS resources, evaluate security rules, generate findings, and compute your security posture score.",
  },
  {
    step: "03",
    title: "Resolve Security Risks",
    body: "Prioritize Critical and High findings, review advisory AI recommendations, apply fixes in AWS, and verify resolution on your next sync.",
  },
];

const securityCapabilities: {
  title: string;
  description: string;
  icon: LucideIcon;
}[] = [
  {
    title: "Misconfiguration detection",
    description:
      "Continuously flags public S3 buckets, unencrypted storage, permissive security groups, and risky IAM policies.",
    icon: ShieldAlert,
  },
  {
    title: "Risk prioritization",
    description:
      "Ranks issues by severity and exposure so engineering teams tackle Critical and High risks first.",
    icon: ListOrdered,
  },
  {
    title: "Security recommendations",
    description:
      "Pairs every finding with clear, advisory remediation steps tailored to the affected AWS resource.",
    icon: Sparkles,
  },
  {
    title: "Centralized findings",
    description:
      "Unifies resource inventory, severity filtering, and posture metrics in one dark glass workspace.",
    icon: Layers,
  },
  {
    title: "Remediation tracking",
    description:
      "Monitors remediation status transitions and re-verifies resolved findings after subsequent AWS syncs.",
    icon: ListChecks,
  },
];

const readOnlyGuarantees = [
  "Read-only AWS discovery calls via verified IAM roles",
  "Strict per-user data isolation enforced on every query",
  "Advisory AI insights — never modifies AWS infrastructure",
];

export default function LandingSections() {
  const isLoggedIn = Boolean(localStorage.getItem("cloudshield_token"));

  return (
    <div className="relative overflow-hidden bg-[#08070D] text-white">
      {/* Subtle section ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[340px] w-[820px] -translate-x-1/2 rounded-full bg-[#8B5CF6]/10 blur-[130px]"
      />

      {/* 1. Platform Features */}
      <section
        id="features"
        className="relative mx-auto max-w-6xl scroll-mt-20 px-4 pb-20 pt-20 sm:px-6 sm:pb-24 sm:pt-28"
      >
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#A78BFA]">
            Platform Features
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Everything you need to understand your AWS security posture.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-white/60">
            From read-only resource discovery to prioritized remediation tracking,
            CloudShield brings clarity to every layer of your cloud environment.
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {platformFeatures.map(({ title, body, icon: Icon }) => (
            <div
              key={title}
              className="group rounded-2xl border border-[#A78BFA]/15 bg-[#0B0914]/90 p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#8B5CF6]/50 hover:bg-[#120D24] hover:shadow-[0_12px_36px_-14px_rgba(139,92,246,0.35)]"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#8B5CF6]/25 bg-[#8B5CF6]/15 text-[#A78BFA] transition-colors group-hover:border-[#A78BFA]/50 group-hover:bg-[#8B5CF6]/25 group-hover:text-[#C084FC]">
                <Icon className="h-5 w-5" />
              </span>
              <h3 className="mt-5 text-[17px] font-semibold text-white">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-white/55">
                {body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 2. How It Works */}
      <section
        id="how-it-works"
        className="relative scroll-mt-20 border-y border-white/[0.06] bg-[#0B0914]/80"
      >
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#A78BFA]">
                How It Works
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Three steps from setup to actionable security clarity.
              </h2>
            </div>

            <Link
              to="/docs"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-[#A78BFA] transition-colors hover:text-[#C084FC]"
            >
              Read the setup guide
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <ol className="mt-12 grid gap-6 md:grid-cols-3">
            {workflowSteps.map((item, idx) => (
              <li
                key={item.title}
                className="relative rounded-2xl border border-[#A78BFA]/15 bg-[#08070D]/80 p-6 transition-colors hover:border-[#8B5CF6]/40"
              >
                {idx < workflowSteps.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="absolute -right-6 top-11 hidden h-px w-6 bg-gradient-to-r from-[#8B5CF6]/60 to-[#A78BFA]/20 md:block"
                  />
                )}
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#A78BFA]/45 bg-[#140E29] font-mono text-xs font-semibold text-[#C084FC] shadow-[0_0_20px_rgba(139,92,246,0.3)]">
                    {item.step}
                  </span>
                  <span className="h-px flex-1 bg-gradient-to-r from-[#8B5CF6]/35 to-transparent" />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-white/55">
                  {item.body}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 3. Security Features */}
      <section
        id="security-features"
        className="relative mx-auto max-w-6xl scroll-mt-20 px-4 py-20 sm:px-6 sm:py-24"
      >
        <div className="grid items-start gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          {/* Left: 5 Core Capabilities */}
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#A78BFA]">
              Security Features
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Built for visibility, prioritization, and safe remediation.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/60">
              Every capability is engineered around least-privilege access and
              transparent risk reporting.
            </p>

            <div className="mt-8 space-y-3.5">
              {securityCapabilities.map(({ title, description, icon: Icon }) => (
                <div
                  key={title}
                  className="flex items-start gap-4 rounded-xl border border-white/[0.07] bg-[#0B0914] p-4 transition-colors hover:border-[#A78BFA]/35"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#8B5CF6]/15 text-[#A78BFA]">
                    <Icon className="h-4 w-4" />
                  </span>
                  <div>
                    <h3 className="text-[15px] font-semibold text-white">
                      {title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-white/55">
                      {description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Advisory AI & Read-Only Architecture Card */}
          <div className="space-y-5 lg:sticky lg:top-24">
            <div className="rounded-2xl border border-[#8B5CF6]/30 bg-[#0B0914] p-6 shadow-[0_0_55px_-18px_rgba(139,92,246,0.45)]">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-[#C084FC]" />
                  <span className="text-sm font-semibold text-white">
                    AI Security Assistant
                  </span>
                </div>
                <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-[11px] text-white/50">
                  Sample conversation
                </span>
              </div>

              <div className="mt-5 space-y-4 text-sm">
                <div className="ml-auto max-w-[82%] rounded-2xl rounded-br-sm bg-gradient-to-r from-[#8B5CF6] to-[#7C3AED] px-4 py-2.5 text-white shadow-[0_4px_18px_rgba(139,92,246,0.3)]">
                  Which finding should I fix first?
                </div>

                <div className="max-w-[92%] rounded-2xl rounded-bl-sm border border-[#A78BFA]/20 bg-white/[0.035] px-4 py-3.5 leading-relaxed text-white/75">
                  <span className="mb-2 inline-block rounded-md bg-[#C084FC]/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#C084FC]">
                    Advisory
                  </span>
                  <p>
                    Start with the public S3 bucket finding. Enable S3 Block
                    Public Access at the bucket level, then review its bucket
                    policy in your AWS console before re-syncing CloudShield.
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-[#A78BFA]/20 bg-gradient-to-br from-[#8B5CF6]/[0.12] via-[#0B0914] to-[#0B0914] p-6">
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="h-5 w-5 text-[#22C55E]" />
                <h3 className="text-base font-semibold text-white">
                  Built to look, not to touch
                </h3>
              </div>
              <ul className="mt-4 space-y-3">
                {readOnlyGuarantees.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-white/75"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#22C55E]"
                      strokeWidth={2.5}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Link
                to="/security"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-[#A78BFA] transition-colors hover:text-[#C084FC]"
              >
                Explore our security model
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Final CTA Section */}
      <section className="relative mx-auto max-w-5xl px-4 pb-24 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl border border-[#8B5CF6]/35 bg-gradient-to-b from-[#130C2B] via-[#0B0914] to-[#0B0914] px-6 py-14 text-center shadow-[0_0_70px_-20px_rgba(139,92,246,0.45)] sm:px-12 sm:py-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-0 h-44 w-[540px] -translate-x-1/2 rounded-full bg-[#8B5CF6]/25 blur-[90px]"
          />

          <h2 className="relative text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Take control of your cloud security.
          </h2>
          <p className="relative mx-auto mt-4 max-w-xl text-base leading-relaxed text-white/65">
            Get visibility into your cloud infrastructure and stay ahead of
            security risks.
          </p>

          <div className="relative mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              to={isLoggedIn ? "/dashboard" : "/register"}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-[#C084FC]/30 bg-gradient-to-r from-[#8B5CF6] to-[#7C3AED] px-7 text-sm font-semibold text-white shadow-[0_8px_28px_rgba(139,92,246,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_34px_rgba(139,92,246,0.6)]"
            >
              <span>Get Started</span>
              <ArrowRight className="h-4 w-4" />
            </Link>

            <Link
              to="/platform"
              className="inline-flex h-11 items-center justify-center rounded-full border border-[#A78BFA]/30 bg-white/[0.03] px-6 text-sm font-medium text-white/85 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#A78BFA]/65 hover:bg-[#8B5CF6]/15 hover:text-white"
            >
              Explore Platform
            </Link>
          </div>
        </div>
      </section>

      {/* 5. Footer */}
      <PublicFooter />
    </div>
  );
}
