import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("../services/api", async (importOriginal) => ({
  ...(await importOriginal<typeof import("../services/api")>()),
  getFindings: vi.fn(),
  getSecurityPosture: vi.fn(),
}));

import { ApiError, getFindings, getSecurityPosture } from "../services/api";
import { makeFinding, posture } from "../test/factories";
import Findings from "./Findings";

const renderFindings = () =>
  render(
    <MemoryRouter>
      <Findings />
    </MemoryRouter>
  );

beforeEach(() => {
  vi.clearAllMocks();

  vi.mocked(getSecurityPosture).mockResolvedValue(posture("READY"));
  vi.mocked(getFindings).mockResolvedValue({ data: [] });
});

describe("Findings page", () => {
  it("shows a loading message first", () => {
    vi.mocked(getFindings).mockReturnValue(new Promise(() => {}));

    renderFindings();

    expect(screen.getByText("Loading security findings...")).toBeInTheDocument();
  });

  it("lists the findings", async () => {
    vi.mocked(getFindings).mockResolvedValue({
      data: [
        makeFinding("f1", "Public S3 bucket", "CRITICAL"),
        makeFinding("f2", "Old access key", "HIGH"),
      ],
    });

    renderFindings();

    expect(await screen.findByText("Public S3 bucket")).toBeInTheDocument();
    expect(screen.getByText("Old access key")).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "Security Findings"
    );
  });

  it("shows the server's message when loading fails, and recovers on retry", async () => {
    const user = userEvent.setup();

    vi.mocked(getFindings).mockRejectedValueOnce(
      new ApiError(503, "Service is down")
    );
    vi.mocked(getFindings).mockResolvedValue({
      data: [makeFinding("f1", "Public S3 bucket", "CRITICAL")],
    });

    renderFindings();

    expect(await screen.findByText("Unable to load findings")).toBeInTheDocument();
    expect(screen.getByText("Service is down")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /try again/i }));

    expect(await screen.findByText("Public S3 bucket")).toBeInTheDocument();
  });
});

describe("Findings page with nothing to show", () => {
  it("asks a new user to connect AWS, and never says their environment is clean", async () => {
    vi.mocked(getSecurityPosture).mockResolvedValue(posture("NOT_CONNECTED"));

    renderFindings();

    expect(await screen.findByText("No findings yet")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Connect AWS" })).toHaveAttribute(
      "href",
      "/connect"
    );
    expect(screen.queryByText("No security findings")).not.toBeInTheDocument();
  });

  it("asks a connected user to run their first scan", async () => {
    vi.mocked(getSecurityPosture).mockResolvedValue(posture("NO_DATA"));

    renderFindings();

    expect(await screen.findByText("Waiting for your first scan")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Go to dashboard" })).toHaveAttribute(
      "href",
      "/dashboard"
    );
  });

  it("only says there are no findings once a scan has actually run", async () => {
    renderFindings();

    expect(await screen.findByText("No security findings")).toBeInTheDocument();
    expect(
      screen.getByText("Your latest scan found no security issues.")
    ).toBeInTheDocument();
  });
});
