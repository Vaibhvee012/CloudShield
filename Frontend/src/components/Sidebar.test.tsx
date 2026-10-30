import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("../services/api", async (importOriginal) => ({
  ...(await importOriginal<typeof import("../services/api")>()),
  getSecurityPosture: vi.fn(),
}));

import { getSecurityPosture } from "../services/api";
import { posture } from "../test/factories";
import Sidebar from "./Sidebar";

const renderSidebar = (open = false, onClose = () => {}) =>
  render(
    <MemoryRouter initialEntries={["/dashboard"]}>
      <Sidebar open={open} onClose={onClose} />
    </MemoryRouter>
  );

const withFindings = (totalFindings: number) => ({
  data: { ...posture("READY").data, totalFindings },
});

beforeEach(() => {
  vi.clearAllMocks();
  vi.mocked(getSecurityPosture).mockResolvedValue(posture("READY"));
});

describe("navigation", () => {
  it.each([
    ["Dashboard", "/dashboard"],
    ["AWS Resources", "/resources"],
    ["Security Findings", "/findings"],
    ["Security Score", "/score"],
    ["AI Assistant", "/assistant"],
    ["Remediation", "/remediation"],
    ["Audit Logs", "/audit-logs"],
    ["Settings", "/settings"],
  ])("links %s to %s", (name, href) => {
    renderSidebar();

    expect(
      screen.getByRole("link", { name: new RegExp(name) })
    ).toHaveAttribute("href", href);
  });
});

describe("the status card tells the truth about the account", () => {
  it("says it is checking while the status is unknown", () => {
    vi.mocked(getSecurityPosture).mockReturnValue(new Promise(() => {}));

    renderSidebar();

    expect(screen.getByText("Checking status...")).toBeInTheDocument();
  });

  it("does not claim protection for an account with nothing connected", async () => {
    vi.mocked(getSecurityPosture).mockResolvedValue(posture("NOT_CONNECTED"));

    renderSidebar();

    expect(await screen.findByText("No AWS account connected")).toBeInTheDocument();
    expect(screen.getByText("Connect one to start scanning")).toBeInTheDocument();
    expect(screen.queryByText(/system protected/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/security active/i)).not.toBeInTheDocument();
  });

  it("says a connected account is waiting for its first scan", async () => {
    vi.mocked(getSecurityPosture).mockResolvedValue(posture("NO_DATA"));

    renderSidebar();

    expect(await screen.findByText("AWS account connected")).toBeInTheDocument();
    expect(screen.getByText("Waiting for your first scan")).toBeInTheDocument();
  });

  it.each([
    [3, "3 open findings"],
    [1, "1 open finding"],
    [0, "No open findings"],
  ])("shows %s findings as '%s'", async (count, text) => {
    vi.mocked(getSecurityPosture).mockResolvedValue(withFindings(count));

    renderSidebar();

    expect(await screen.findByText(text)).toBeInTheDocument();
  });

  it("says the status is unavailable when the server cannot be reached", async () => {
    vi.mocked(getSecurityPosture).mockRejectedValue(new Error("down"));

    renderSidebar();

    expect(await screen.findByText("Status unavailable")).toBeInTheDocument();
    expect(screen.queryByText("AWS account connected")).not.toBeInTheDocument();
  });

  it("checks again when the user moves to another page", async () => {
    const user = userEvent.setup();

    renderSidebar();

    await screen.findByText("AWS account connected");

    expect(getSecurityPosture).toHaveBeenCalledTimes(1);

    await user.click(screen.getByRole("link", { name: /Audit Logs/ }));

    await waitFor(() => expect(getSecurityPosture).toHaveBeenCalledTimes(2));
  });
});

describe("the mobile menu", () => {
  it("is hidden off-screen when closed and visible when open", () => {
    const closed = renderSidebar(false);

    expect(closed.container.querySelector("aside")).toHaveClass("-translate-x-full");

    closed.unmount();

    const open = renderSidebar(true);

    expect(open.container.querySelector("aside")).toHaveClass("translate-x-0");
  });

  it("closes from the close button", async () => {
    const onClose = vi.fn();
    const user = userEvent.setup();

    renderSidebar(true, onClose);

    await user.click(screen.getByRole("button", { name: "Close menu" }));

    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("closes after a page is chosen", async () => {
    const onClose = vi.fn();
    const user = userEvent.setup();

    renderSidebar(true, onClose);

    await user.click(screen.getByRole("link", { name: /Security Score/ }));

    expect(onClose).toHaveBeenCalled();
  });
});
