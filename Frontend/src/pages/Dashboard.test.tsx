import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("../services/api", async (importOriginal) => ({
  ...(await importOriginal<typeof import("../services/api")>()),
  getSecurityPosture: vi.fn(),
  getFindings: vi.fn(),
  getRemediationActions: vi.fn(),
  fullAWSSync: vi.fn(),
  getAWSSyncStatus: vi.fn(),
  getAWSResources: vi.fn(),
  getDashboardAIInsight: vi.fn(),
  getAuditLogs: vi.fn(),
}));

import {
  ApiError,
  fullAWSSync,
  getAWSResources,
  getAWSSyncStatus,
  getAuditLogs,
  getDashboardAIInsight,
  getFindings,
  getRemediationActions,
  getSecurityPosture,
} from "../services/api";
import { makeFinding, posture } from "../test/factories";
import Dashboard from "./Dashboard";

const now = new Date().toISOString();

const renderDashboard = () =>
  render(
    <MemoryRouter>
      <Dashboard />
    </MemoryRouter>
  );

const comesBefore = (first: HTMLElement, second: HTMLElement) =>
  Boolean(
    first.compareDocumentPosition(second) & Node.DOCUMENT_POSITION_FOLLOWING
  );

beforeEach(() => {
  vi.clearAllMocks();
  // Charts warn about having no size in the test browser.
  vi.spyOn(console, "warn").mockImplementation(() => {});

  vi.mocked(getSecurityPosture).mockResolvedValue(posture("READY"));
  vi.mocked(getFindings).mockResolvedValue({
    data: [
      makeFinding("f1", "Public S3 bucket", "CRITICAL"),
      makeFinding("f2", "Open security group", "MEDIUM"),
      makeFinding("f3", "Old access key", "HIGH"),
    ],
  });
  vi.mocked(getRemediationActions).mockResolvedValue({
    data: [{ id: "a1" }, { id: "a2" }],
  });
  vi.mocked(getAWSSyncStatus).mockResolvedValue({
    data: { lastSyncedAt: "2026-10-20T10:00:00.000Z" },
  });
  vi.mocked(getAWSResources).mockResolvedValue({
    data: [
      { type: "ec2", status: "running" },
      { type: "s3", status: "active" },
    ],
  });
  vi.mocked(getAuditLogs).mockResolvedValue({
    data: [
      { id: "e1", createdAt: now, action: "AWS_SYNC", outcome: "SUCCESS" },
      { id: "e2", createdAt: now, action: "AUTH_LOGIN", outcome: "FAILURE" },
    ],
  });
  vi.mocked(getDashboardAIInsight).mockResolvedValue({
    data: { state: "READY", insight: "**Public bucket** found.\n* Fix it now" },
  });
});

describe("loading", () => {
  it("shows a loading message and no numbers before the data arrives", () => {
    vi.mocked(getSecurityPosture).mockReturnValue(new Promise(() => {}));

    renderDashboard();

    expect(screen.getByText("Loading your security data...")).toBeInTheDocument();
    expect(screen.queryByText("Security score")).not.toBeInTheDocument();
  });
});

describe("a connected account with data", () => {
  it("shows the real score, counts and headline", async () => {
    renderDashboard();

    expect(await screen.findByText("Open findings by severity")).toBeInTheDocument();
    expect(screen.getByText("82")).toBeInTheDocument();
    expect(screen.getByText("Your environment is well protected")).toBeInTheDocument();
    expect(
      screen.getByText("3 open findings across 6 resources. Review them below.")
    ).toBeInTheDocument();
    expect(screen.getByText("AWS account connected")).toBeInTheDocument();
  });

  it("lists the top risks with the most severe first", async () => {
    renderDashboard();

    const critical = await screen.findByText("Public S3 bucket");
    const high = screen.getByText("Old access key");
    const medium = screen.getByText("Open security group");

    // The API returned them as critical, medium, high.
    expect(comesBefore(critical, high)).toBe(true);
    expect(comesBefore(high, medium)).toBe(true);
  });

  it("describes remediation as advisory, never automatic", async () => {
    renderDashboard();

    expect(await screen.findByText("Remediation suggestions")).toBeInTheDocument();
    expect(screen.getByText("Advisory only")).toBeInTheDocument();
    expect(screen.queryByText(/auto remediation/i)).not.toBeInTheDocument();
  });

  it("does not show any of the old made-up claims", async () => {
    renderDashboard();

    await screen.findByText("Open findings by severity");

    for (const invented of [
      /\+8%/,
      /\+13%/,
      /systems operational/i,
      /protected environment/i,
      /live telemetry/i,
      /systems healthy/i,
      /demo environment/i,
    ]) {
      expect(screen.queryByText(invented)).not.toBeInTheDocument();
    }
  });

  it("shows real recent activity with readable names", async () => {
    renderDashboard();

    expect(await screen.findByText("AWS scan")).toBeInTheDocument();
    expect(screen.getByText("Sign-in")).toBeInTheDocument();
    expect(screen.getByText("Completed")).toBeInTheDocument();
    expect(screen.getByText("Failed")).toBeInTheDocument();
  });

  it("still loads when the activity request fails", async () => {
    vi.mocked(getAuditLogs).mockRejectedValue(new Error("audit down"));

    renderDashboard();

    expect(await screen.findByText("Open findings by severity")).toBeInTheDocument();
    expect(screen.getByText("No recent activity yet.")).toBeInTheDocument();
  });
});

describe("an account with no AWS connection", () => {
  beforeEach(() => {
    vi.mocked(getSecurityPosture).mockResolvedValue(posture("NOT_CONNECTED"));
    vi.mocked(getFindings).mockResolvedValue({ data: [] });
    vi.mocked(getRemediationActions).mockResolvedValue({ data: [] });
    vi.mocked(getAWSSyncStatus).mockResolvedValue({ data: { lastSyncedAt: null } });
    vi.mocked(getAWSResources).mockResolvedValue({ data: [] });
    vi.mocked(getAuditLogs).mockResolvedValue({ data: [] });
    vi.mocked(getDashboardAIInsight).mockResolvedValue({
      data: { state: "NO_CONNECTION", insight: "Connect an AWS account." },
    });
  });

  it("asks the user to connect AWS instead of showing numbers", async () => {
    renderDashboard();

    expect(await screen.findByText("Connect your AWS account")).toBeInTheDocument();
    expect(screen.getByText("No AWS account connected")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /connect aws/i })).toHaveAttribute(
      "href",
      "/connect"
    );
  });

  it("shows no score, no scan button and no AI card", async () => {
    renderDashboard();

    await screen.findByText("Connect your AWS account");

    expect(screen.queryByText("Overall security posture")).not.toBeInTheDocument();
    expect(screen.queryByText("Security score")).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /run scan/i })).not.toBeInTheDocument();
    expect(screen.queryByText("CloudShield AI")).not.toBeInTheDocument();
  });
});

describe("a connected account that has not been scanned yet", () => {
  beforeEach(() => {
    vi.mocked(getSecurityPosture).mockResolvedValue(posture("NO_DATA"));
    vi.mocked(getFindings).mockResolvedValue({ data: [] });
    vi.mocked(getRemediationActions).mockResolvedValue({ data: [] });
    vi.mocked(getAWSResources).mockResolvedValue({ data: [] });
    vi.mocked(getDashboardAIInsight).mockResolvedValue({
      data: { state: "NO_DATA", insight: "Run a scan first." },
    });
  });

  it("invites the user to run the first scan", async () => {
    renderDashboard();

    expect(
      await screen.findByText("Your AWS account is connected")
    ).toBeInTheDocument();
    expect(screen.getByText("Waiting for first scan")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /run scan/i })).toBeInTheDocument();
    expect(screen.queryByText("Overall security posture")).not.toBeInTheDocument();
  });
});

describe("when loading fails", () => {
  it("shows the real error with no invented numbers, and recovers on retry", async () => {
    const user = userEvent.setup();

    vi.mocked(getSecurityPosture).mockRejectedValueOnce(
      new ApiError(500, "The database is down")
    );

    renderDashboard();

    expect(
      await screen.findByText("We could not load your dashboard")
    ).toBeInTheDocument();
    expect(screen.getByText("The database is down")).toBeInTheDocument();
    expect(screen.queryByText("Security score")).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /try again/i }));

    expect(await screen.findByText("Open findings by severity")).toBeInTheDocument();
    expect(screen.queryByText("We could not load your dashboard")).not.toBeInTheDocument();
  });
});

describe("running a scan", () => {
  it("shows the result and reloads the data", async () => {
    const user = userEvent.setup();

    vi.mocked(fullAWSSync).mockResolvedValue({
      data: {
        connectionsSynced: 1,
        resourcesSynced: 6,
        findingsSynced: 3,
        lastSyncedAt: now,
      },
    });

    renderDashboard();

    await user.click(await screen.findByRole("button", { name: /run scan/i }));

    expect(
      await screen.findByText(
        "Scan complete: 6 resources and 3 findings across 1 connection."
      )
    ).toBeInTheDocument();
    expect(fullAWSSync).toHaveBeenCalledTimes(1);
    expect(getSecurityPosture).toHaveBeenCalledTimes(2);
  });

  it("explains when there is nothing to scan", async () => {
    const user = userEvent.setup();

    vi.mocked(fullAWSSync).mockResolvedValue({
      data: { connectionsSynced: 0, resourcesSynced: 0, findingsSynced: 0 },
    });

    renderDashboard();

    await user.click(await screen.findByRole("button", { name: /run scan/i }));

    expect(
      await screen.findByText(
        "There is no AWS connection to scan yet. Connect an AWS account first."
      )
    ).toBeInTheDocument();
  });

  it("shows the server's message when the scan fails", async () => {
    const user = userEvent.setup();

    vi.mocked(fullAWSSync).mockRejectedValue(
      new ApiError(500, "Failed to sync AWS resources and security findings")
    );

    renderDashboard();

    await user.click(await screen.findByRole("button", { name: /run scan/i }));

    expect(
      await screen.findByText("Failed to sync AWS resources and security findings")
    ).toBeInTheDocument();
  });
});

describe("the AI insight", () => {
  it("renders bold text and bullets without showing raw markdown", async () => {
    renderDashboard();

    const bold = await screen.findByText("Public bucket");

    expect(bold.tagName).toBe("STRONG");
    expect(screen.getByText("Fix it now")).toBeInTheDocument();
    expect(screen.queryByText(/\*\*/)).not.toBeInTheDocument();
  });

  it("shows HTML in an insight as plain text, never as markup", async () => {
    vi.mocked(getDashboardAIInsight).mockResolvedValue({
      data: {
        state: "READY",
        insight: "<img src=x onerror=alert(1)> <script>alert(1)</script>",
      },
    });

    const { container } = renderDashboard();

    expect(await screen.findByText(/<img src=x/)).toBeInTheDocument();
    expect(container.querySelector("img")).toBeNull();
    expect(container.querySelector("script")).toBeNull();
  });

  it("forces a new insight when Refresh insight is clicked", async () => {
    const user = userEvent.setup();

    renderDashboard();

    await screen.findByText("Public bucket");

    expect(getDashboardAIInsight).toHaveBeenLastCalledWith(false);

    await user.click(screen.getByRole("button", { name: /refresh insight/i }));

    expect(getDashboardAIInsight).toHaveBeenLastCalledWith(true);
  });

  it("shows the reason when the insight fails, and keeps the dashboard", async () => {
    vi.mocked(getDashboardAIInsight).mockRejectedValue(
      new ApiError(429, "Too many AI requests. Please wait a minute and try again.")
    );

    renderDashboard();

    expect(
      await screen.findByText(
        "Too many AI requests. Please wait a minute and try again."
      )
    ).toBeInTheDocument();
    expect(screen.getByText("Open findings by severity")).toBeInTheDocument();
  });
});
