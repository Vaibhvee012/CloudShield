
import { useCallback, useEffect, useState } from "react";
import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import {
  Bell,
  Cloud,
  KeyRound,
  Palette,
  Settings as SettingsIcon,
  Shield,
  User,
} from "lucide-react";

import { useApiData } from "../hooks/useApiData";

import {
  getAWSConnections,
  getNotificationPreferences,
  updateNotificationPreferences,
  getNotificationHistory,
  sendTestNotification,
} from "../services/api";

import type {
  NotificationPreferences,
  NotificationHistoryItem,
} from "../services/api";

interface AWSConnectionRow {
  id: string;
  accountId: string;
  region: string;
  status: string;
  lastSyncAt: string | null;
}

const formatRole = (role: string) =>
  role.charAt(0).toUpperCase() + role.slice(1).toLowerCase();

const formatDate = (iso: string) => {
  const date = new Date(iso);

  if (Number.isNaN(date.getTime())) return "Unknown";

  return date.toLocaleString([], {
    dateStyle: "medium",
    timeStyle: "short",
  });
};

function Settings() {
  const storedUser = localStorage.getItem("cloudshield_user");

  let user = null;

  if (storedUser) {
    try {
      user = JSON.parse(storedUser);
    } catch {
      user = null;
    }
  }

  const userName = user?.name || "Not available";
  const userEmail = user?.email || "Not available";

  const userRole =
    typeof user?.role === "string" && user.role
      ? formatRole(user.role)
      : "Not available";

  // AWS connections
  const {
    data: connections,
    loading: connectionsLoading,
    error: connectionsError,
    reload: reloadConnections,
  } = useApiData<AWSConnectionRow[]>(
    getAWSConnections,
    "Failed to load AWS connections"
  );

  // Notification state
  const [preferences, setPreferences] =
    useState<NotificationPreferences | null>(null);

  const [notifications, setNotifications] =
    useState<NotificationHistoryItem[]>([]);

  const [notificationEmail, setNotificationEmail] = useState("");

  const [preferencesLoading, setPreferencesLoading] = useState(true);
  const [historyLoading, setHistoryLoading] = useState(true);

  const [savingPreferences, setSavingPreferences] = useState(false);
  const [sendingTest, setSendingTest] = useState(false);

  const [notificationError, setNotificationError] = useState("");
  const [notificationSuccess, setNotificationSuccess] = useState("");


  // Load notification preferences
  const loadNotificationPreferences = useCallback(async () => {
    try {
      const response = await getNotificationPreferences();

      setNotificationError("");
      setPreferences(response.preferences);

      setNotificationEmail(
        response.preferences.notificationEmail ||
          response.preferences.email
      );
    } catch (error) {
      setNotificationError(
        error instanceof Error
          ? error.message
          : "Failed to load notification preferences"
      );
    } finally {
      setPreferencesLoading(false);
    }
  }, []);

  // Load notification history
  const loadNotificationHistory = useCallback(async () => {
    try {
      const response = await getNotificationHistory();

      setNotifications(response.notifications || []);
    } catch (error) {
      console.error("Failed to load notification history:", error);
    } finally {
      setHistoryLoading(false);
    }
  }, []);

  // Load notification data when Settings opens
  useEffect(() => {
    let active = true;

    const loadPreferences = async () => {
      try {
        const response = await getNotificationPreferences();

        if (!active) return;

        setNotificationError("");
        setPreferences(response.preferences);
        setNotificationEmail(
          response.preferences.notificationEmail ||
            response.preferences.email
        );
      } catch (error) {
        if (!active) return;

        setNotificationError(
          error instanceof Error
            ? error.message
            : "Failed to load notification preferences"
        );
      } finally {
        if (active) {
          setPreferencesLoading(false);
        }
      }
    };

    const loadHistory = async () => {
      try {
        const response = await getNotificationHistory();

        if (active) {
          setNotifications(response.notifications || []);
        }
      } catch (error) {
        if (active) {
          console.error("Failed to load notification history:", error);
        }
      } finally {
        if (active) {
          setHistoryLoading(false);
        }
      }
    };

    void loadPreferences();
    void loadHistory();

    return () => {
      active = false;
    };
  }, []);



  // Load notification data when Settings opens
  useEffect(() => {
    let active = true;

    const loadPreferences = async () => {
      try {
        const response = await getNotificationPreferences();

        if (!active) return;

        setNotificationError("");
        setPreferences(response.preferences);
        setNotificationEmail(
          response.preferences.notificationEmail ||
            response.preferences.email
        );
      } catch (error) {
        if (!active) return;

        setNotificationError(
          error instanceof Error
            ? error.message
            : "Failed to load notification preferences"
        );
      } finally {
        if (active) setPreferencesLoading(false);
      }
    };

    const loadHistory = async () => {
      try {
        const response = await getNotificationHistory();

        if (active) {
          setNotifications(response.notifications || []);
        }
      } catch (error) {
        if (active) {
          console.error("Failed to load notification history:", error);
        }
      } finally {
        if (active) setHistoryLoading(false);
      }
    };

    void loadPreferences();
    void loadHistory();

    return () => {
      active = false;
    };
  }, []);


  // Save notification preferences
  const handleSavePreferences = async () => {
    if (!preferences) return;

    setSavingPreferences(true);
    setNotificationError("");
    setNotificationSuccess("");

    try {
      const response = await updateNotificationPreferences({
        notificationEmail: notificationEmail.trim(),
        emailNotificationsEnabled:
          preferences.emailNotificationsEnabled,
        criticalFindingAlerts: preferences.criticalFindingAlerts,
        highFindingAlerts: preferences.highFindingAlerts,
        scoreRiskAlerts: preferences.scoreRiskAlerts,
      });

      setPreferences(response.preferences);

      setNotificationEmail(
        response.preferences.notificationEmail ||
          response.preferences.email
      );

      setNotificationSuccess(
        "Notification preferences saved successfully."
      );
    } catch (error) {
      setNotificationError(
        error instanceof Error
          ? error.message
          : "Failed to save notification preferences"
      );
    } finally {
      setSavingPreferences(false);
    }
  };

  // Send test email
  const handleSendTest = async () => {
    setSendingTest(true);
    setNotificationError("");
    setNotificationSuccess("");

    try {
      const response = await sendTestNotification();

      setNotificationSuccess(
        response.message || "Test email sent successfully."
      );

      await loadNotificationHistory();
    } catch (error) {
      setNotificationError(
        error instanceof Error
          ? error.message
          : "Failed to send test email"
      );
    } finally {
      setSendingTest(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#8B5CF6]/10">
            <SettingsIcon size={21} className="text-[#A78BFA]" />
          </div>

          <div>
            <h1 className="text-2xl font-bold tracking-tight text-white">
              Settings
            </h1>

            <p className="mt-1 text-sm text-gray-500">
              Your CloudShield account and connections.
            </p>
          </div>
        </div>
      </div>

      {/* Account */}
      <section className="rounded-2xl border border-white/10 bg-[#0B0914]">
        <div className="border-b border-white/10 px-6 py-5">
          <div className="flex items-center gap-3">
            <User size={18} className="text-[#A78BFA]" />

            <div>
              <h2 className="text-sm font-semibold text-white">
                Account
              </h2>

              <p className="mt-1 text-xs text-gray-600">
                The account you are signed in with.
              </p>
            </div>
          </div>
        </div>

        <div className="grid gap-5 p-6 md:grid-cols-2">
          <SettingField label="Name" value={userName} />

          <SettingField label="Email" value={userEmail} />

          <SettingField label="Role" value={userRole} />

          <SettingField
            label="Sign-in method"
            value="Email and password"
          />
        </div>
      </section>

      {/* AWS Connections */}
      <section className="rounded-2xl border border-white/10 bg-[#0B0914]">
        <div className="flex items-center justify-between gap-4 border-b border-white/10 px-6 py-5">
          <div className="flex items-center gap-3">
            <Cloud size={18} className="text-[#A78BFA]" />

            <div>
              <h2 className="text-sm font-semibold text-white">
                AWS connections
              </h2>

              <p className="mt-1 text-xs text-gray-600">
                AWS accounts CloudShield can read from.
              </p>
            </div>
          </div>

          <Link
            to="/connect"
            className="shrink-0 rounded-lg border border-white/10 px-3 py-2 text-xs text-gray-300 transition hover:border-[#8B5CF6]/30 hover:text-white"
          >
            Connect an account
          </Link>
        </div>

        {connectionsLoading ? (
          <p className="px-6 py-8 text-sm text-gray-500">
            Loading connections...
          </p>
        ) : connectionsError ? (
          <div className="px-6 py-6">
            <p className="text-sm text-red-300">
              {connectionsError}
            </p>

            <button
              type="button"
              onClick={reloadConnections}
              className="mt-3 rounded-lg border border-white/10 px-3 py-2 text-xs text-gray-300 hover:border-[#8B5CF6]/30 hover:text-white"
            >
              Try again
            </button>
          </div>
        ) : !connections || connections.length === 0 ? (
          <div className="px-6 py-10 text-center">
            <Cloud size={30} className="mx-auto text-gray-600" />

            <p className="mt-3 text-sm text-gray-300">
              No AWS account connected
            </p>

            <p className="mx-auto mt-1 max-w-sm text-xs leading-5 text-gray-600">
              Connect an AWS account to start scanning your environment.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-white/5">
            {connections.map((connection) => (
              <div
                key={connection.id}
                className="flex flex-col gap-2 px-6 py-5 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-sm font-medium text-white">
                      Account {connection.accountId}
                    </p>

                    <span
                      className={`rounded-lg px-2.5 py-1 text-[10px] font-semibold uppercase ${
                        connection.status === "CONNECTED"
                          ? "bg-[#22C55E]/10 text-[#22C55E]"
                          : "bg-white/5 text-gray-400"
                      }`}
                    >
                      {connection.status.toLowerCase()}
                    </span>
                  </div>

                  <p className="mt-1 text-xs text-gray-600">
                    Region {connection.region}
                  </p>
                </div>

                <p className="text-xs text-gray-500">
                  {connection.lastSyncAt
                    ? `Last scan ${formatDate(connection.lastSyncAt)}`
                    : "Not scanned yet"}
                </p>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Security */}
      <section className="rounded-2xl border border-white/10 bg-[#0B0914]">
        <div className="border-b border-white/10 px-6 py-5">
          <div className="flex items-center gap-3">
            <Shield size={18} className="text-[#A78BFA]" />

            <div>
              <h2 className="text-sm font-semibold text-white">
                Security
              </h2>

              <p className="mt-1 text-xs text-gray-600">
                How your account is protected.
              </p>
            </div>
          </div>
        </div>

        <div className="divide-y divide-white/5">
          <SettingRow
            icon={<KeyRound size={17} />}
            title="Sessions"
            description="You stay signed in for up to 24 hours, then you are asked to sign in again."
            status="24 hour sessions"
          />
        </div>
      </section>

      {/* Notifications */}
      <section className="rounded-2xl border border-white/10 bg-[#0B0914]">
        <div className="border-b border-white/10 px-6 py-5">
          <div className="flex items-center gap-3">
            <Bell size={18} className="text-[#A78BFA]" />

            <div>
              <h2 className="text-sm font-semibold text-white">
                Notifications
              </h2>

              <p className="mt-1 text-xs text-gray-600">
                Configure email alerts for your AWS security posture.
              </p>
            </div>
          </div>
        </div>

        {preferencesLoading ? (
          <p className="px-6 py-8 text-sm text-gray-500">
            Loading notification preferences...
          </p>
        ) : !preferences ? (
          <div className="px-6 py-6">
            <p className="text-sm text-red-300">
              {notificationError ||
                "Unable to load notification preferences."}
            </p>

            <button
              type="button"
              onClick={loadNotificationPreferences}
              className="mt-3 rounded-lg border border-white/10 px-3 py-2 text-xs text-gray-300 hover:text-white"
            >
              Try again
            </button>
          </div>
        ) : (
          <div className="space-y-6 p-6">
            {/* Master Toggle */}
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-medium text-white">
                  Email notifications
                </p>

                <p className="mt-1 text-xs text-gray-500">
                  Receive security alerts directly in your inbox.
                </p>
              </div>

              <input
                type="checkbox"
                checked={preferences.emailNotificationsEnabled}
                onChange={(e) =>
                  setPreferences({
                    ...preferences,
                    emailNotificationsEnabled: e.target.checked,
                  })
                }
                className="h-5 w-5 cursor-pointer accent-[#8B5CF6]"
                aria-label="Enable email notifications"
              />
            </div>

            {/* Notification Email */}
            <div>
              <label
                htmlFor="notificationEmail"
                className="text-xs font-medium text-gray-400"
              >
                Notification email address
              </label>

              <input
                id="notificationEmail"
                type="email"
                value={notificationEmail}
                onChange={(e) =>
                  setNotificationEmail(e.target.value)
                }
                disabled={!preferences.emailNotificationsEnabled}
                placeholder="Enter notification email"
                className="mt-2 w-full rounded-lg border border-white/10 bg-white/[0.025] px-4 py-3 text-sm text-white outline-none transition focus:border-[#8B5CF6]/50 disabled:cursor-not-allowed disabled:opacity-40"
              />

              <p className="mt-2 text-xs text-gray-600">
                Defaults to your registered account email.
              </p>
            </div>

            {/* Individual Alert Preferences */}
            <div className="border-t border-white/5 pt-5">
              <p className="mb-4 text-sm font-medium text-white">
                Alert preferences
              </p>

              <div className="space-y-4">
                <NotificationToggle
                  title="Critical findings"
                  description="When a new or reopened critical finding is detected."
                  checked={preferences.criticalFindingAlerts}
                  disabled={!preferences.emailNotificationsEnabled}
                  onChange={(checked) =>
                    setPreferences({
                      ...preferences,
                      criticalFindingAlerts: checked,
                    })
                  }
                />

                <NotificationToggle
                  title="High findings"
                  description="When a new or reopened high-severity finding is detected."
                  checked={preferences.highFindingAlerts}
                  disabled={!preferences.emailNotificationsEnabled}
                  onChange={(checked) =>
                    setPreferences({
                      ...preferences,
                      highFindingAlerts: checked,
                    })
                  }
                />

                <NotificationToggle
                  title="Security score risk"
                  description="When your overall security risk category worsens."
                  checked={preferences.scoreRiskAlerts}
                  disabled={!preferences.emailNotificationsEnabled}
                  onChange={(checked) =>
                    setPreferences({
                      ...preferences,
                      scoreRiskAlerts: checked,
                    })
                  }
                />
              </div>
            </div>

            {/* Feedback */}
            {notificationError && (
              <p className="rounded-lg border border-red-500/20 bg-red-500/5 px-4 py-3 text-xs text-red-300">
                {notificationError}
              </p>
            )}

            {notificationSuccess && (
              <p className="rounded-lg border border-green-500/20 bg-green-500/5 px-4 py-3 text-xs text-green-300">
                {notificationSuccess}
              </p>
            )}

            {/* Actions */}
            <div className="flex flex-wrap gap-3 border-t border-white/5 pt-5">
              <button
                type="button"
                onClick={handleSavePreferences}
                disabled={savingPreferences}
                className="rounded-lg bg-[#8B5CF6] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#7C3AED] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {savingPreferences ? "Saving..." : "Save Changes"}
              </button>

              <button
                type="button"
                onClick={handleSendTest}
                disabled={sendingTest}
                className="rounded-lg border border-white/10 px-5 py-2.5 text-xs font-medium text-gray-300 transition hover:border-[#8B5CF6]/40 hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
              >
                {sendingTest ? "Sending..." : "Send Test Email"}
              </button>
            </div>
          </div>
        )}
      </section>

      {/* Notification History */}
      <section className="rounded-2xl border border-white/10 bg-[#0B0914]">
        <div className="border-b border-white/10 px-6 py-5">
          <div className="flex items-center gap-3">
            <Bell size={18} className="text-[#A78BFA]" />

            <div>
              <h2 className="text-sm font-semibold text-white">
                Notification History
              </h2>

              <p className="mt-1 text-xs text-gray-600">
                Your latest email notification delivery records.
              </p>
            </div>
          </div>
        </div>

        {historyLoading ? (
          <p className="px-6 py-8 text-sm text-gray-500">
            Loading notification history...
          </p>
        ) : notifications.length === 0 ? (
          <p className="px-6 py-8 text-center text-sm text-gray-500">
            No notification history available yet.
          </p>
        ) : (
          <div className="divide-y divide-white/5">
            {notifications.map((notification) => (
              <div
                key={notification.id}
                className="flex flex-col gap-3 px-6 py-5 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="min-w-0">
                  <p className="text-sm font-medium text-white">
                    {notification.subject}
                  </p>

                  <p className="mt-1 text-xs text-gray-500">
                    {notification.recipientEmail}
                  </p>

                  <p className="mt-1 text-xs text-gray-600">
                    {formatDate(notification.createdAt)}
                  </p>

                  {notification.errorMessage && (
                    <p className="mt-2 text-xs text-red-300">
                      {notification.errorMessage}
                    </p>
                  )}
                </div>

                <span
                  className={`w-fit shrink-0 rounded-lg px-3 py-1.5 text-[10px] font-semibold uppercase ${
                    notification.status === "SENT"
                      ? "bg-green-500/10 text-green-400"
                      : notification.status === "FAILED"
                        ? "bg-red-500/10 text-red-400"
                        : "bg-yellow-500/10 text-yellow-400"
                  }`}
                >
                  {notification.status}
                </span>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Appearance */}
      <section className="rounded-2xl border border-white/10 bg-[#0B0914]">
        <div className="border-b border-white/10 px-6 py-5">
          <div className="flex items-center gap-3">
            <Palette size={18} className="text-[#A78BFA]" />

            <div>
              <h2 className="text-sm font-semibold text-white">
                Appearance
              </h2>

              <p className="mt-1 text-xs text-gray-600">
                The CloudShield interface.
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between p-6">
          <div>
            <p className="text-sm font-medium text-white">Theme</p>

            <p className="mt-1 text-xs text-gray-600">
              CloudShield currently has one theme.
            </p>
          </div>

          <div className="rounded-lg border border-[#8B5CF6]/30 bg-[#8B5CF6]/10 px-4 py-2 text-xs font-medium text-[#A78BFA]">
            Midnight
          </div>
        </div>
      </section>
    </div>
  );
}

function NotificationToggle({
  title,
  description,
  checked,
  disabled,
  onChange,
}: {
  title: string;
  description: string;
  checked: boolean;
  disabled: boolean;
  onChange: (checked: boolean) => void;
}) {
  return (
    <div className="flex items-center justify-between gap-4">
      <div>
        <p className="text-sm text-gray-300">{title}</p>

        <p className="mt-1 text-xs text-gray-600">
          {description}
        </p>
      </div>

      <input
        type="checkbox"
        checked={checked}
        disabled={disabled}
        onChange={(e) => onChange(e.target.checked)}
        className="h-5 w-5 cursor-pointer accent-[#8B5CF6] disabled:cursor-not-allowed disabled:opacity-40"
        aria-label={title}
      />
    </div>
  );
}

function SettingField({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div>
      <p className="text-xs font-medium text-gray-500">{label}</p>

      <div className="mt-2 truncate rounded-lg border border-white/10 bg-white/[0.025] px-4 py-3 text-sm text-gray-300">
        {value}
      </div>
    </div>
  );
}

function SettingRow({
  icon,
  title,
  description,
  status,
}: {
  icon: ReactNode;
  title: string;
  description: string;
  status: string;
}) {
  return (
    <div className="flex items-center justify-between gap-4 px-6 py-5">
      <div className="flex items-center gap-3">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/[0.04] text-gray-400">
          {icon}
        </div>

        <div>
          <p className="text-sm font-medium text-white">{title}</p>

          <p className="mt-1 text-xs text-gray-600">
            {description}
          </p>
        </div>
      </div>

      <span className="shrink-0 rounded-lg border border-white/10 px-3 py-2 text-xs text-gray-500">
        {status}
      </span>
    </div>
  );
}

export default Settings;
