import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("../services/api", async (importOriginal) => ({
  ...(await importOriginal<typeof import("../services/api")>()),
  getSecurityPosture: vi.fn(),
}));

import { ApiError, getSecurityPosture } from "../services/api";
import { posture } from "../test/factories";
import SecurityScore from "./SecurityScore";

const renderScore = () =>
  render(
    <MemoryRouter>
      <SecurityScore />
    </MemoryRouter>
  );

beforeEach(() => {
  vi.clearAllMocks();
  vi.mocked(getSecurityPosture).mockResolvedValue(posture("READY"));
});

describe("Security Score page", () => {
  it("shows a loading message first", () => {
    vi.mocked(getSecurityPosture).mockReturnValue(new Promise(() => {}));

    renderScore();

    expect(screen.getByText("Calculating security score...")).toBeInTheDocument();
  });

  it("shows the real score and breakdown", async () => {
    renderScore();

    expect(await screen.findByText("Security Findings Breakdown")).toBeInTheDocument();
    expect(screen.getAllByText("82").length).toBeGreaterThan(0);
    expect(screen.getByText("Healthy Resources")).toBeInTheDocument();
  });

  it("shows no score and no 'Critical' rating to a user with nothing connected", async () => {
    vi.mocked(getSecurityPosture).mockResolvedValue(posture("NOT_CONNECTED"));

    renderScore();

    expect(await screen.findByText("No security score yet")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Connect AWS" })).toHaveAttribute(
      "href",
      "/connect"
    );
    expect(screen.queryByText("Critical")).not.toBeInTheDocument();
    expect(screen.queryByText("0")).not.toBeInTheDocument();
  });

  it("asks a connected user to run their first scan", async () => {
    vi.mocked(getSecurityPosture).mockResolvedValue(posture("NO_DATA"));

    renderScore();

    expect(await screen.findByText("Waiting for your first scan")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Go to dashboard" })).toHaveAttribute(
      "href",
      "/dashboard"
    );
  });

  it("shows the server's message when loading fails, and recovers on retry", async () => {
    const user = userEvent.setup();

    vi.mocked(getSecurityPosture).mockRejectedValueOnce(
      new ApiError(500, "Could not calculate")
    );

    renderScore();

    expect(await screen.findByText("Unable to load security score")).toBeInTheDocument();
    expect(screen.getByText("Could not calculate")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /try again/i }));

    expect(await screen.findByText("Security Findings Breakdown")).toBeInTheDocument();
  });
});
