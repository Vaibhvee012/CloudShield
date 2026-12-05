
import {
  afterAll,
  beforeAll,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from "vitest";

const { sendEmailMock } = vi.hoisted(() => ({
  sendEmailMock: vi.fn(),
}));

vi.mock("../src/services/emailService", () => ({
  sendEmail: sendEmailMock,
}));

import prisma from "../src/lib/prisma";
import {
  cleanupTestUsers,
  createTestUser,
  send,
} from "./helpers";

let testUser: Awaited<ReturnType<typeof createTestUser>>;
let otherUser: Awaited<ReturnType<typeof createTestUser>>;

const notificationBase = "/notifications";

beforeAll(async () => {
  await cleanupTestUsers();

  testUser = await createTestUser("notifications");
  otherUser = await createTestUser("notifications-other");
});

beforeEach(async () => {
  sendEmailMock.mockReset();

  await prisma.user.update({
    where: { id: testUser.userId },
    data: {
      notificationEmail: null,
      emailNotificationsEnabled: false,
      criticalFindingAlerts: true,
      highFindingAlerts: true,
      scoreRiskAlerts: true,
    },
  });

  await prisma.notificationLog.deleteMany({
    where: { userId: testUser.userId },
  });
});

afterAll(async () => {
  await cleanupTestUsers();
  await prisma.$disconnect();
});

describe("notification authentication", () => {
  it("rejects unauthenticated preference requests", async () => {
    const response = await send(
      "get",
      `${notificationBase}/preferences`
    );

    expect(response.status).toBe(401);
  });

  it("rejects unauthenticated history requests", async () => {
    const response = await send(
      "get",
      `${notificationBase}/history`
    );

    expect(response.status).toBe(401);
  });
});

describe("notification preferences", () => {
  it("returns the account email as the default notification email", async () => {
    const response = await send(
      "get",
      `${notificationBase}/preferences`,
      testUser.token
    );

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.preferences.email).toBe(testUser.email);
    expect(response.body.preferences.notificationEmail).toBe(
      testUser.email
    );
  });

  it("updates and normalizes notification preferences", async () => {
    const response = await send(
      "put",
      `${notificationBase}/preferences`,
      testUser.token,
      {
        notificationEmail: "  ALERTS@EXAMPLE.COM  ",
        emailNotificationsEnabled: true,
        criticalFindingAlerts: false,
        highFindingAlerts: true,
        scoreRiskAlerts: false,
      }
    );

    expect(response.status).toBe(200);
    expect(response.body.preferences.notificationEmail).toBe(
      "alerts@example.com"
    );
    expect(response.body.preferences.emailNotificationsEnabled).toBe(
      true
    );
    expect(response.body.preferences.criticalFindingAlerts).toBe(
      false
    );
    expect(response.body.preferences.highFindingAlerts).toBe(true);
    expect(response.body.preferences.scoreRiskAlerts).toBe(false);
  });

  it("rejects an invalid notification email", async () => {
    const response = await send(
      "put",
      `${notificationBase}/preferences`,
      testUser.token,
      { notificationEmail: "invalid-email" }
    );

    expect(response.status).toBe(400);
  });

  it("rejects non-boolean preference values", async () => {
    const response = await send(
      "put",
      `${notificationBase}/preferences`,
      testUser.token,
      { emailNotificationsEnabled: "true" }
    );

    expect(response.status).toBe(400);
  });

  it("rejects an empty preference update", async () => {
    const response = await send(
      "put",
      `${notificationBase}/preferences`,
      testUser.token,
      {}
    );

    expect(response.status).toBe(400);
  });
});

describe("notification history", () => {
  it("returns only the authenticated user's latest 30 notifications", async () => {
    const now = Date.now();

    await prisma.notificationLog.createMany({
      data: Array.from({ length: 32 }, (_, index) => ({
        userId: testUser.userId,
        eventKey: `notification-test-${testUser.userId}-${index}`,
        type: "TEST",
        subject: `Test notification ${index}`,
        message: `Test message ${index}`,
        recipientEmail: testUser.email,
        status: "SENT",
        createdAt: new Date(now + index * 1000),
      })),
    });

    await prisma.notificationLog.create({
      data: {
        userId: otherUser.userId,
        eventKey: `notification-other-${Date.now()}`,
        type: "TEST",
        subject: "Other user's notification",
        message: "Must not be visible",
        recipientEmail: otherUser.email,
        status: "SENT",
      },
    });

    const response = await send(
      "get",
      `${notificationBase}/history`,
      testUser.token
    );

    expect(response.status).toBe(200);
    expect(response.body.notifications).toHaveLength(30);
    expect(
      response.body.notifications.every(
        (notification: { recipientEmail: string }) =>
          notification.recipientEmail === testUser.email
      )
    ).toBe(true);
  });
});

describe("test email notification", () => {
  it("sends a test email to the account email by default", async () => {
    sendEmailMock.mockResolvedValue(true);

    const response = await send(
      "post",
      `${notificationBase}/test`,
      testUser.token
    );

    expect(response.status).toBe(200);
    expect(sendEmailMock).toHaveBeenCalledTimes(1);
    expect(sendEmailMock).toHaveBeenCalledWith(
      expect.objectContaining({
        to: testUser.email,
        subject: "CloudShield - Test Email Notification",
      })
    );
  });

  it("uses the configured notification email", async () => {
    sendEmailMock.mockResolvedValue(true);

    await prisma.user.update({
      where: { id: testUser.userId },
      data: {
        notificationEmail: "alerts@example.com",
      },
    });

    const response = await send(
      "post",
      `${notificationBase}/test`,
      testUser.token
    );

    expect(response.status).toBe(200);
    expect(sendEmailMock).toHaveBeenCalledWith(
      expect.objectContaining({
        to: "alerts@example.com",
      })
    );
  });

  it("returns 502 when email delivery fails", async () => {
    sendEmailMock.mockResolvedValue(false);

    const response = await send(
      "post",
      `${notificationBase}/test`,
      testUser.token
    );

    expect(response.status).toBe(502);
    expect(response.body.success).toBe(false);
  });
});
