
import { Link } from "react-router-dom";
import PublicNav from "../components/PublicNav";
import PublicFooter from "../components/PublicFooter";

const toc = [
  { id: "overview", label: "Overview" },
  { id: "architecture", label: "Architecture" },
  { id: "stack", label: "Technology stack" },
  { id: "account", label: "Create an account" },
  { id: "role", label: "Create an IAM role" },
  { id: "connect", label: "Connect AWS" },
  { id: "sync", label: "Run a security scan" },
  { id: "modules", label: "Platform modules" },
  { id: "scoring", label: "Security scoring" },
  { id: "remediation", label: "Remediation" },
  { id: "setup", label: "Local setup" },
  { id: "faq", label: "FAQ" },
];

const faq = [
  {
    q: "Does CloudShield change my AWS resources?",
    a: "CloudShield is designed for read-oriented security assessment. It discovers resources and evaluates their security configurations. Recommendations are informational; review and apply changes yourself in AWS. Always verify the permissions and behavior of the deployed integration.",
  },
  {
    q: "How is the security score calculated?",
    a: "CloudShield provides a platform-defined security posture score on a scale of 0 to 100. It is based on security findings and their severity. It is not an official AWS metric or a certification of security.",
  },
  {
    q: "What AWS resources can CloudShield discover?",
    a: "Resource discovery depends on the AWS services and read permissions supported by the configured integration. The AWS Resources section displays the resources returned by the connected account.",
  },
  {
    q: "What do Critical, High, Medium and Low findings mean?",
    a: "Severity communicates the relative risk associated with a finding. Critical and High findings should generally receive attention first. Medium and Low findings should also be reviewed according to your environment and security requirements.",
  },
  {
    q: "Can the AI assistant automatically fix vulnerabilities?",
    a: "The AI assistant helps explain findings, provide context and suggest remediation steps. Treat its output as guidance, validate recommendations before acting, and make infrastructure changes through your AWS environment.",
  },
  {
    q: "Can I disconnect my AWS account?",
    a: "Yes. You can remove the configured AWS connection through the relevant connection settings. The availability and exact effects of disconnecting depend on the deployed integration.",
  },
  {
    q: "Is CloudShield independently audited?",
    a: "No. CloudShield is an actively developed project and has not undergone an independent security audit. Do not treat it as a replacement for a professional cloud security assessment.",
  },
  {
    q: "Is the CloudShield security score an AWS score?",
    a: "No. It is calculated by CloudShield using its own security assessment logic. It should be used as an additional visibility tool, not as a substitute for AWS security services or compliance assessments.",
  },
];

const stepHead =
  "scroll-mt-24 font-mono text-[11px] uppercase tracking-[0.16em] text-violet-300";

const stepTitle =
  "mt-2 text-2xl font-semibold tracking-tight text-white sm:text-[26px]";

const stepText =
  "mt-3 max-w-3xl text-[15px] leading-7 text-white/60";

const card =
  "rounded-xl border border-white/[0.09] bg-white/[0.025] p-5 transition-colors hover:border-violet-400/25";

const subsection =
  "mt-7 text-lg font-semibold text-white";

function InfoCard({
  title,
  description,
  number,
}: {
  title: string;
  description: string;
  number?: string;
}) {
  return (
    <div className={card}>
      {number && (
        <p className="font-mono text-xs tracking-widest text-violet-300">
          {number}
        </p>
      )}
      <h3 className="mt-2 text-[15px] font-semibold text-white/90">
        {title}
      </h3>
      <p className="mt-2 text-sm leading-6 text-white/50">{description}</p>
    </div>
  );
}

function CodePanel({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mt-4 overflow-hidden rounded-xl border border-white/10 bg-[#07060D]">
      <div className="flex items-center gap-2 border-b border-white/[0.08] px-4 py-3">
        <span className="h-2 w-2 rounded-full bg-red-400/70" />
        <span className="h-2 w-2 rounded-full bg-yellow-400/70" />
        <span className="h-2 w-2 rounded-full bg-green-400/70" />
        <span className="ml-2 font-mono text-[11px] text-white/40">
          {title}
        </span>
      </div>
      <pre className="overflow-x-auto p-4 font-mono text-[13px] leading-7 text-violet-200">
        {children}
      </pre>
    </div>
  );
}

export default function Docs() {
  return (
    <div className="flex min-h-screen flex-col bg-[#0A0914] text-white">
      <PublicNav />

      <main className="flex-1">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 pb-24 pt-12 sm:px-8 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-16 lg:pt-16">

          {/* Documentation navigation */}
          <aside className="lg:sticky lg:top-8 lg:max-h-[calc(100vh-4rem)] lg:self-start">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/35">
              Documentation
            </p>

            <p className="mt-2 text-sm font-medium text-white/80">
              On this page
            </p>

            <nav
              aria-label="On this page"
              className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm lg:flex-col lg:gap-y-1"
            >
              {toc.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="border-white/10 text-white/50 transition-colors hover:text-violet-300 lg:border-l lg:py-1.5 lg:pl-3 lg:hover:border-violet-400"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="mt-8 hidden rounded-xl border border-violet-400/15 bg-violet-500/[0.06] p-4 lg:block">
              <p className="text-sm font-semibold text-white/85">
                New to CloudShield?
              </p>
              <p className="mt-2 text-xs leading-5 text-white/45">
                Follow the getting-started guide to connect your AWS account
                and explore your security posture.
              </p>
              <Link
                to="/register"
                className="mt-4 inline-flex text-xs font-semibold text-violet-300 hover:text-violet-200"
              >
                Create an account →
              </Link>
            </div>
          </aside>

          {/* Main documentation */}
          <article className="min-w-0">
            <p className="font-mono text-[11px] tracking-wider text-white/40">
              CLOUDSHIELD / DOCUMENTATION
            </p>

            <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
              Documentation
            </h1>

            <p className="mt-5 max-w-3xl text-base leading-8 text-white/55 sm:text-lg">
              Learn how CloudShield helps you discover cloud resources,
              understand security risks, monitor your security posture and
              make informed remediation decisions.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <span className="rounded-full border border-violet-400/20 bg-violet-400/[0.08] px-3 py-1.5 font-mono text-[11px] text-violet-200">
                GETTING STARTED
              </span>
              <span className="rounded-full border border-white/10 px-3 py-1.5 font-mono text-[11px] text-white/50">
                AWS SECURITY
              </span>
              <span className="rounded-full border border-white/10 px-3 py-1.5 font-mono text-[11px] text-white/50">
                PLATFORM GUIDE
              </span>
            </div>

            <div className="my-12 h-px bg-gradient-to-r from-violet-500/40 via-white/10 to-transparent" />

            <div className="space-y-16">

              {/* Overview */}
              <section>
                <p id="overview" className={stepHead}>
                  01 / Introduction
                </p>
                <h2 className={stepTitle}>What is CloudShield?</h2>
                <p className={stepText}>
                  CloudShield is a Cloud Security Posture Management (CSPM)
                  platform designed to provide visibility into cloud
                  infrastructure and help identify potential security
                  misconfigurations.
                </p>
                <p className={stepText}>
                  Managing cloud infrastructure involves multiple resources,
                  configurations, access policies and security controls.
                  A misconfiguration in any of these areas can introduce
                  unnecessary risk. CloudShield brings security-related
                  information into one interface so users can understand
                  their infrastructure and prioritize issues.
                </p>

                <div className="mt-7 grid gap-4 sm:grid-cols-2">
                  <InfoCard
                    number="01"
                    title="Cloud visibility"
                    description="Discover and organize supported AWS resources in one centralized view."
                  />
                  <InfoCard
                    number="02"
                    title="Security monitoring"
                    description="Identify potential configuration issues and organize them into actionable findings."
                  />
                  <InfoCard
                    number="03"
                    title="Risk awareness"
                    description="Use security findings and severity levels to understand where attention is needed."
                  />
                  <InfoCard
                    number="04"
                    title="AI-assisted insights"
                    description="Get explanations and remediation guidance to better understand security issues."
                  />
                </div>

                <p className={stepText}>
                  CloudShield is intended to complement existing AWS security
                  practices. It does not replace AWS-native security services,
                  professional audits or compliance assessments.
                </p>
              </section>

              {/* Architecture */}
              <section>
                <p id="architecture" className={stepHead}>
                  02 / Architecture
                </p>
                <h2 className={stepTitle}>How CloudShield works</h2>
                <p className={stepText}>
                  CloudShield follows a frontend, backend and database
                  architecture. The frontend provides the user interface,
                  the backend handles application logic and integrations,
                  and the database stores application data.
                </p>

                <div className="mt-7 grid gap-3">
                  <div className="rounded-xl border border-violet-400/20 bg-violet-500/[0.07] p-5">
                    <p className="font-mono text-[10px] tracking-widest text-violet-300">
                      PRESENTATION LAYER
                    </p>
                    <h3 className="mt-2 font-semibold">React frontend</h3>
                    <p className="mt-2 text-sm leading-6 text-white/50">
                      Displays dashboards, AWS resources, findings, security
                      scores, AI insights, remediation information and audit
                      logs.
                    </p>
                  </div>

                  <div className="flex justify-center text-violet-300/60">
                    ↓
                  </div>

                  <div className="rounded-xl border border-violet-400/20 bg-violet-500/[0.07] p-5">
                    <p className="font-mono text-[10px] tracking-widest text-violet-300">
                      APPLICATION LAYER
                    </p>
                    <h3 className="mt-2 font-semibold">Node.js + Express backend</h3>
                    <p className="mt-2 text-sm leading-6 text-white/50">
                      Handles API requests, authentication, authorization,
                      validation, business logic, AWS integration and
                      communication with application services.
                    </p>
                  </div>

                  <div className="flex justify-center text-violet-300/60">
                    ↓
                  </div>

                  <div className="rounded-xl border border-white/10 bg-white/[0.025] p-5">
                    <p className="font-mono text-[10px] tracking-widest text-white/40">
                      DATA LAYER
                    </p>
                    <h3 className="mt-2 font-semibold">PostgreSQL + Prisma</h3>
                    <p className="mt-2 text-sm leading-6 text-white/50">
                      Stores application records such as users, resources,
                      findings and remediation actions through the Prisma
                      data access layer.
                    </p>
                  </div>

                  <div className="flex justify-center text-violet-300/60">
                    ↓
                  </div>

                  <div className="rounded-xl border border-orange-400/15 bg-orange-400/[0.04] p-5">
                    <p className="font-mono text-[10px] tracking-widest text-orange-300">
                      CLOUD INTEGRATION
                    </p>
                    <h3 className="mt-2 font-semibold">Amazon Web Services</h3>
                    <p className="mt-2 text-sm leading-6 text-white/50">
                      Provides the cloud environment from which supported
                      resources and security configuration information are
                      discovered using the configured AWS integration.
                    </p>
                  </div>
                </div>

                <p className={stepText}>
                  The backend acts as the central coordination layer between
                  the frontend, application database and configured cloud
                  integrations. Sensitive operations should be validated
                  and authorized on the server.
                </p>
              </section>

              {/* Stack */}
              <section>
                <p id="stack" className={stepHead}>
                  03 / Technologies
                </p>
                <h2 className={stepTitle}>Technology stack</h2>
                <p className={stepText}>
                  CloudShield uses a modern web development stack to support
                  its user interface, backend services, data management and
                  cloud integration.
                </p>

                <div className="mt-6 space-y-3">
                  <InfoCard
                    title="Frontend — React, TypeScript and Vite"
                    description="React builds the component-based interface, TypeScript adds static type checking, and Vite provides the development and build tooling."
                  />
                  <InfoCard
                    title="Styling and visualization — Tailwind CSS and Recharts"
                    description="Tailwind CSS supports consistent responsive styling, while Recharts helps visualize security posture and dashboard information."
                  />
                  <InfoCard
                    title="Backend — Node.js and Express"
                    description="Express provides API routing and middleware, while Node.js executes backend application logic and integration workflows."
                  />
                  <InfoCard
                    title="Database — PostgreSQL and Prisma"
                    description="PostgreSQL provides relational data storage. Prisma provides schema management and type-safe database access."
                  />
                  <InfoCard
                    title="Security — JWT, bcrypt, Helmet and Zod"
                    description="These tools support authentication, password hashing, HTTP security headers and request validation."
                  />
                  <InfoCard
                    title="Cloud — AWS"
                    description="AWS is the cloud environment targeted by the resource discovery and security posture assessment workflow."
                  />
                </div>
              </section>

              {/* Account */}
              <section>
                <p id="account" className={stepHead}>
                  04 / Step 1
                </p>
                <h2 className={stepTitle}>Create an account</h2>
                <p className={stepText}>
                  Start by creating a CloudShield account. The account
                  provides access to the platform dashboard and its
                  security management features.
                </p>

                <ol className="mt-5 space-y-4">
                  <li className="flex gap-4">
                    <span className="font-mono text-sm text-violet-300">01</span>
                    <p className="text-sm leading-6 text-white/60">
                      Open the registration page and provide your name,
                      email address and password.
                    </p>
                  </li>
                  <li className="flex gap-4">
                    <span className="font-mono text-sm text-violet-300">02</span>
                    <p className="text-sm leading-6 text-white/60">
                      Choose a password that meets the application's
                      minimum password requirements.
                    </p>
                  </li>
                  <li className="flex gap-4">
                    <span className="font-mono text-sm text-violet-300">03</span>
                    <p className="text-sm leading-6 text-white/60">
                      Submit your registration and sign in using your
                      account credentials.
                    </p>
                  </li>
                </ol>

                <Link
                  to="/register"
                  className="mt-6 inline-flex items-center gap-2 rounded-lg bg-violet-500 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-violet-400"
                >
                  Create your account <span>→</span>
                </Link>
              </section>

              {/* IAM */}
              <section>
                <p id="role" className={stepHead}>
                  05 / Step 2
                </p>
                <h2 className={stepTitle}>Create an IAM role</h2>
                <p className={stepText}>
                  AWS Identity and Access Management (IAM) controls which
                  identities can access your AWS resources. CloudShield's
                  AWS integration requires an appropriately configured
                  IAM role for the supported discovery operations.
                </p>

                <h3 className={subsection}>What is an IAM role?</h3>
                <p className={stepText}>
                  An IAM role is an AWS identity with a set of permissions
                  that can be assumed by an authorized principal. Unlike
                  long-lived access keys, role assumption provides
                  temporary credentials.
                </p>

                <h3 className={subsection}>Configuration overview</h3>
                <ol className="mt-4 space-y-4">
                  <li className="flex gap-4">
                    <span className="font-mono text-sm text-violet-300">01</span>
                    <p className="text-sm leading-6 text-white/60">
                      Open the IAM service in the AWS Management Console.
                    </p>
                  </li>
                  <li className="flex gap-4">
                    <span className="font-mono text-sm text-violet-300">02</span>
                    <p className="text-sm leading-6 text-white/60">
                      Create a role using the trusted entity and trust
                      relationship required by your CloudShield integration.
                    </p>
                  </li>
                  <li className="flex gap-4">
                    <span className="font-mono text-sm text-violet-300">03</span>
                    <p className="text-sm leading-6 text-white/60">
                      Attach a least-privilege permissions policy containing
                      only the read permissions required by the supported
                      discovery operations.
                    </p>
                  </li>
                  <li className="flex gap-4">
                    <span className="font-mono text-sm text-violet-300">04</span>
                    <p className="text-sm leading-6 text-white/60">
                      Review the role configuration and copy its Amazon
                      Resource Name (ARN).
                    </p>
                  </li>
                </ol>

                <CodePanel title="IAM ROLE ARN">
                  arn:aws:iam::&lt;ACCOUNT_ID&gt;:role/&lt;ROLE_NAME&gt;
                </CodePanel>

                <p className={stepText}>
                  Important: The trust policy, account relationship and
                  required permissions must match the actual AWS integration
                  configuration. Do not grant broad administrator access
                  simply to make a connection work.
                </p>
              </section>

              {/* Connect */}
              <section>
                <p id="connect" className={stepHead}>
                  06 / Step 3
                </p>
                <h2 className={stepTitle}>Connect your AWS account</h2>
                <p className={stepText}>
                  Once the IAM role is configured, provide the AWS connection
                  details through the CloudShield connection interface.
                </p>

                <div className="mt-6 grid gap-4 sm:grid-cols-3">
                  <InfoCard
                    title="AWS Account ID"
                    description="The 12-digit identifier of the AWS account you want to connect."
                  />
                  <InfoCard
                    title="IAM Role ARN"
                    description="The Amazon Resource Name identifying the configured IAM role."
                  />
                  <InfoCard
                    title="AWS Region"
                    description="The AWS region relevant to the resource discovery workflow."
                  />
                </div>

                <h3 className={subsection}>Connection process</h3>
                <p className={stepText}>
                  Enter the required connection details and submit the
                  configuration. CloudShield then uses its configured
                  integration flow to validate and establish access to
                  supported AWS resources.
                </p>
                <p className={stepText}>
                  If the connection fails, review the account ID, role ARN,
                  trust relationship, permissions and region configuration.
                  AWS access-denied and role-assumption errors can help
                  identify the cause.
                </p>
              </section>

              {/* Sync */}
              <section>
                <p id="sync" className={stepHead}>
                  07 / Step 4
                </p>
                <h2 className={stepTitle}>Run a security scan</h2>
                <p className={stepText}>
                  After connecting AWS, initiate a resource synchronization
                  from the CloudShield dashboard. The sync workflow gathers
                  information from the supported AWS services and makes
                  it available for security assessment.
                </p>

                <div className="mt-6 space-y-3">
                  <InfoCard
                    number="STAGE 01"
                    title="Resource discovery"
                    description="Retrieve information about supported AWS resources using the configured access permissions."
                  />
                  <InfoCard
                    number="STAGE 02"
                    title="Resource processing"
                    description="Process the discovered resource information and organize it for the application."
                  />
                  <InfoCard
                    number="STAGE 03"
                    title="Security evaluation"
                    description="Evaluate supported configurations against the security checks implemented by CloudShield."
                  />
                  <InfoCard
                    number="STAGE 04"
                    title="Finding generation"
                    description="Create or update security findings for issues identified by the assessment workflow."
                  />
                  <InfoCard
                    number="STAGE 05"
                    title="Dashboard update"
                    description="Make the latest resource and assessment information available in the dashboard."
                  />
                </div>

                <p className={stepText}>
                  The coverage of a scan depends on the AWS services,
                  permissions and security checks implemented in the
                  current CloudShield version.
                </p>
              </section>

              {/* Modules */}
              <section>
                <p id="modules" className={stepHead}>
                  08 / Platform
                </p>
                <h2 className={stepTitle}>Explore the platform modules</h2>
                <p className={stepText}>
                  CloudShield organizes security information into dedicated
                  modules. Each module provides a different view of your
                  cloud environment and its security posture.
                </p>

                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <InfoCard
                    title="Security Dashboard"
                    description="A centralized overview of your security posture, discovered resources, findings and important security indicators."
                  />
                  <InfoCard
                    title="AWS Resources"
                    description="Explore the AWS resources discovered by the configured integration and review their available details and status."
                  />
                  <InfoCard
                    title="Security Findings"
                    description="Review identified security issues, their severity, descriptions and related resource information."
                  />
                  <InfoCard
                    title="Security Score"
                    description="Understand the platform's overall security posture through a score and supporting finding information."
                  />
                  <InfoCard
                    title="AI Security Assistant"
                    description="Ask questions about findings, understand security concepts and get AI-generated explanations and recommendations."
                  />
                  <InfoCard
                    title="Remediation"
                    description="Review recommended actions associated with findings and track remediation-related information."
                  />
                  <InfoCard
                    title="Audit Logs"
                    description="Review available application activity records to improve visibility into actions performed within CloudShield."
                  />
                  <InfoCard
                    title="Settings"
                    description="Manage available account and application preferences, including supported cloud connection settings."
                  />
                </div>
              </section>

              {/* Scoring */}
              <section>
                <p id="scoring" className={stepHead}>
                  09 / Risk evaluation
                </p>
                <h2 className={stepTitle}>Understanding security scoring</h2>
                <p className={stepText}>
                  The CloudShield security score provides a simplified
                  representation of the security posture derived from
                  the findings available to the platform.
                </p>

                <div className="mt-6 rounded-xl border border-violet-400/15 bg-violet-500/[0.05] p-6">
                  <p className="font-mono text-[10px] tracking-widest text-violet-300">
                    SECURITY POSTURE
                  </p>
                  <p className="mt-3 text-4xl font-semibold tracking-tight">
                    0–100
                  </p>
                  <p className="mt-2 text-sm leading-6 text-white/50">
                    CloudShield-defined security score. A higher score
                    represents a better assessed posture according to
                    the platform's scoring logic.
                  </p>
                </div>

                <h3 className={subsection}>Finding severity levels</h3>
                <div className="mt-4 space-y-3">
                  <div className="flex items-start gap-3 rounded-lg border border-red-400/15 bg-red-400/[0.04] p-4">
                    <span className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-red-400" />
                    <div>
                      <p className="text-sm font-semibold text-red-300">Critical</p>
                      <p className="mt-1 text-sm leading-6 text-white/50">
                        Issues requiring urgent investigation because of
                        their potentially significant security impact.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 rounded-lg border border-orange-400/15 bg-orange-400/[0.04] p-4">
                    <span className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-orange-400" />
                    <div>
                      <p className="text-sm font-semibold text-orange-300">High</p>
                      <p className="mt-1 text-sm leading-6 text-white/50">
                        Significant issues that should be prioritized
                        during security review.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 rounded-lg border border-yellow-400/15 bg-yellow-400/[0.04] p-4">
                    <span className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-yellow-400" />
                    <div>
                      <p className="text-sm font-semibold text-yellow-300">Medium</p>
                      <p className="mt-1 text-sm leading-6 text-white/50">
                        Issues that should be reviewed and addressed
                        based on their context and exposure.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 rounded-lg border border-blue-400/15 bg-blue-400/[0.04] p-4">
                    <span className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-blue-400" />
                    <div>
                      <p className="text-sm font-semibold text-blue-300">Low</p>
                      <p className="mt-1 text-sm leading-6 text-white/50">
                        Lower-priority observations that can contribute
                        to long-term security improvement.
                      </p>
                    </div>
                  </div>
                </div>

                <p className={stepText}>
                  The exact score calculation and severity assignment
                  depend on CloudShield's implemented assessment rules.
                  The score is not an AWS-certified security rating.
                </p>
              </section>

              {/* Remediation */}
              <section>
                <p id="remediation" className={stepHead}>
                  10 / Taking action
                </p>
                <h2 className={stepTitle}>Review and remediate findings</h2>
                <p className={stepText}>
                  Discovering a security issue is only the first step.
                  CloudShield helps users understand the issue and review
                  possible corrective actions.
                </p>

                <h3 className={subsection}>Recommended workflow</h3>
                <ol className="mt-5 space-y-5">
                  <li className="flex gap-4">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-violet-400/20 bg-violet-500/10 font-mono text-xs text-violet-300">
                      01
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-white/85">
                        Identify the finding
                      </p>
                      <p className="mt-1 text-sm leading-6 text-white/50">
                        Open Security Findings and select an issue that
                        requires attention.
                      </p>
                    </div>
                  </li>
                  <li className="flex gap-4">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-violet-400/20 bg-violet-500/10 font-mono text-xs text-violet-300">
                      02
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-white/85">
                        Understand the risk
                      </p>
                      <p className="mt-1 text-sm leading-6 text-white/50">
                        Review the finding description, severity and
                        affected resource information.
                      </p>
                    </div>
                  </li>
                  <li className="flex gap-4">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-violet-400/20 bg-violet-500/10 font-mono text-xs text-violet-300">
                      03
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-white/85">
                        Review AI recommendations
                      </p>
                      <p className="mt-1 text-sm leading-6 text-white/50">
                        Use the AI Security Assistant to request an
                        explanation or possible remediation guidance.
                      </p>
                    </div>
                  </li>
                  <li className="flex gap-4">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-violet-400/20 bg-violet-500/10 font-mono text-xs text-violet-300">
                      04
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-white/85">
                        Validate and apply the fix
                      </p>
                      <p className="mt-1 text-sm leading-6 text-white/50">
                        Review the proposed change, validate its impact
                        and apply the appropriate fix in your AWS
                        environment.
                      </p>
                    </div>
                  </li>
                  <li className="flex gap-4">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-violet-400/20 bg-violet-500/10 font-mono text-xs text-violet-300">
                      05
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-white/85">
                        Verify the result
                      </p>
                      <p className="mt-1 text-sm leading-6 text-white/50">
                        Run the relevant assessment again and review
                        whether the finding has been resolved.
                      </p>
                    </div>
                  </li>
                </ol>

                <div className="mt-6 rounded-xl border border-yellow-400/15 bg-yellow-400/[0.04] p-5">
                  <p className="text-sm font-semibold text-yellow-300">
                    Important security note
                  </p>
                  <p className="mt-2 text-sm leading-6 text-white/55">
                    Always review AI-generated recommendations before
                    applying them. Changes to cloud infrastructure can
                    affect availability, access and application behavior.
                  </p>
                </div>
              </section>

              {/* Local setup */}
              <section>
                <p id="setup" className={stepHead}>
                  11 / Developer guide
                </p>
                <h2 className={stepTitle}>Run CloudShield locally</h2>
                <p className={stepText}>
                  Developers can run the frontend and backend separately
                  for local development. Make sure the required database
                  and environment configuration are available first.
                </p>

                <h3 className={subsection}>Prerequisites</h3>
                <ul className="mt-4 space-y-2 text-sm leading-6 text-white/55">
                  <li>• Node.js and npm</li>
                  <li>• PostgreSQL database</li>
                  <li>• Git</li>
                  <li>• AWS account and appropriate IAM configuration for cloud integration testing</li>
                  <li>• Environment variables configured for the backend and frontend</li>
                </ul>

                <h3 className={subsection}>1. Clone the repository</h3>
                <CodePanel title="TERMINAL">
                  {`git clone https://github.com/Vaibhvee012/CloudShield.git
cd CloudShield`}
                </CodePanel>

                <h3 className={subsection}>2. Install backend dependencies</h3>
                <CodePanel title="TERMINAL / BACKEND">
                  {`cd Backend
npm install`}
                </CodePanel>

                <h3 className={subsection}>3. Configure the backend</h3>
                <p className={stepText}>
                  Create your local environment configuration using the
                  variable names defined by the backend's environment
                  validation and Prisma setup. Configure the database
                  connection and required authentication and integration
                  secrets. Do not commit secrets to Git.
                </p>

                <h3 className={subsection}>4. Prepare the database</h3>
                <CodePanel title="TERMINAL / BACKEND">
                  {`npx prisma generate
npx prisma migrate deploy`}
                </CodePanel>

                <h3 className={subsection}>5. Start the backend</h3>
                <CodePanel title="TERMINAL / BACKEND">
                  {`npm run dev`}
                </CodePanel>

                <h3 className={subsection}>6. Install and start the frontend</h3>
                <CodePanel title="TERMINAL / FRONTEND">
                  {`cd ../Frontend
npm install
npm run dev`}
                </CodePanel>

                <p className={stepText}>
                  The frontend and backend run as separate development
                  processes. Confirm that the frontend API configuration
                  points to your local backend and that the database
                  connection is working before testing application flows.
                </p>
              </section>

              {/* FAQ */}
              <section>
                <p id="faq" className={stepHead}>
                  12 / Help
                </p>
                <h2 className={stepTitle}>Frequently asked questions</h2>
                <p className={stepText}>
                  Answers to common questions about CloudShield,
                  AWS connectivity and security assessment.
                </p>

                <div className="mt-6 divide-y divide-white/[0.08] border-y border-white/[0.08]">
                  {faq.map((item) => (
                    <details key={item.q} className="group py-5">
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-5 text-[15px] font-medium text-white/85 marker:hidden">
                        {item.q}
                        <span
                          aria-hidden="true"
                          className="shrink-0 font-mono text-lg text-violet-300 transition-transform group-open:rotate-45"
                        >
                          +
                        </span>
                      </summary>
                      <p className="mt-4 max-w-3xl text-sm leading-7 text-white/55">
                        {item.a}
                      </p>
                    </details>
                  ))}
                </div>
              </section>

            </div>

            {/* Closing CTA */}
            <div className="mt-20 rounded-2xl border border-violet-400/20 bg-gradient-to-br from-violet-500/[0.12] via-[#171126] to-[#0A0914] p-7 sm:p-9">
              <p className="font-mono text-[10px] tracking-[0.18em] text-violet-300">
                GET STARTED
              </p>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight">
                Ready to explore your cloud security posture?
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-white/55">
                Create your CloudShield account and start exploring
                centralized cloud resource visibility and security insights.
              </p>
              <Link
                to="/register"
                className="mt-6 inline-flex items-center gap-2 rounded-lg bg-violet-500 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-violet-400"
              >
                Get started <span>→</span>
              </Link>
            </div>
          </article>
        </div>
      </main>

      <PublicFooter />
    </div>
  );
}
