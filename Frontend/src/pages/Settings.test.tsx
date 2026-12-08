import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { beforeEach, describe, expect, it, vi } from "vitest";

const {
  disconnectAWS,
  getAWSConnections,
  getNotificationHistory,
  getNotificationPreferences,
  sendTestNotification,
  updateNotificationPreferences,
} = vi.hoisted(() => ({
  disconnectAWS: vi.fn(),
  getAWSConnections: vi.fn(),
  getNotificationHistory: vi.fn(),
  getNotificationPreferences: vi.fn(),
  sendTestNotification: vi.fn(),
  updateNotificationPreferences: vi.fn(),
}));

vi.mock("../services/api", () => ({
  ApiError: class ApiError extends Error {},
  disconnectAWS,
  getAWSConnections,
  getNotificationHistory,
  getNotificationPreferences,
  getSecurityPosture: vi.fn(),
  sendTestNotification,
  updateNotificationPreferences,
}));

import Settings from "./Settings";

const connection = {
  id: "connection-one",
  accountId: "123456789012",
  region: "ap-south-1",
  status: "CONNECTED",
  lastSyncAt: null,
};

const preferences = {
  email: "user@example.com",
  notificationEmail: "user@example.com",
  emailNotificationsEnabled: false,
  criticalFindingAlerts: true,
  highFindingAlerts: true,
  scoreRiskAlerts: true,
};

const renderSettings = () =>
  render(
    <MemoryRouter>
      <Settings />
    </MemoryRouter>
  );

beforeEach(() => {
  vi.clearAllMocks();
  localStorage.clear();
  getAWSConnections.mockResolvedValue({ data: [connection] });
  getNotificationPreferences.mockResolvedValue({ preferences });
  getNotificationHistory.mockResolvedValue({ notifications: [] });
  sendTestNotification.mockResolvedValue({ success: true });
  updateNotificationPreferences.mockResolvedValue({ success: true });
});

describe("AWS connection disconnection", () => {
  it("requires confirmation and cancel leaves the connection untouched", async () => {
    renderSettings();

    fireEvent.click(
      await screen.findByRole("button", {
        name: "Disconnect AWS account 123456789012",
      })
    );

    const dialog = screen.getByRole("dialog", {
      name: "Disconnect AWS Account?",
    });

    expect(
      within(dialog).getByText(/Are you sure you want to disconnect/)
    ).toBeInTheDocument();
    expect(disconnectAWS).not.toHaveBeenCalled();

    fireEvent.click(within(dialog).getByRole("button", { name: "Cancel" }));

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(
      screen.getByText("Account 123456789012")
    ).toBeInTheDocument();
    expect(disconnectAWS).not.toHaveBeenCalled();
  });

  it("removes the account after backend confirmation and refreshes the list", async () => {
    getAWSConnections
      .mockResolvedValueOnce({ data: [connection] })
      .mockResolvedValueOnce({ data: [] });
    disconnectAWS.mockResolvedValue({ success: true });

    renderSettings();

    fireEvent.click(
      await screen.findByRole("button", {
        name: "Disconnect AWS account 123456789012",
      })
    );
    fireEvent.click(
      within(screen.getByRole("dialog")).getByRole("button", {
        name: "Disconnect Account",
      })
    );

    await waitFor(() => {
      expect(disconnectAWS).toHaveBeenCalledWith(connection.id);
      expect(
        screen.getByText("No AWS account connected")
      ).toBeInTheDocument();
    });
    expect(screen.getByRole("status")).toHaveTextContent(
      "AWS account 123456789012 was disconnected."
    );
    expect(getAWSConnections).toHaveBeenCalledTimes(2);
  });

  it("keeps the account and confirmation open when disconnection fails", async () => {
    disconnectAWS.mockRejectedValueOnce(new Error("Server could not disconnect"));

    renderSettings();

    fireEvent.click(
      await screen.findByRole("button", {
        name: "Disconnect AWS account 123456789012",
      })
    );
    const dialog = screen.getByRole("dialog");
    fireEvent.click(
      within(dialog).getByRole("button", { name: "Disconnect Account" })
    );

    expect(await within(dialog).findByRole("alert")).toHaveTextContent(
      "Server could not disconnect"
    );
    expect(screen.getByText("Account 123456789012")).toBeInTheDocument();
    expect(getAWSConnections).toHaveBeenCalledTimes(1);
  });
});
