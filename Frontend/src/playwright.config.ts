import { fileURLToPath } from "node:url";
import { defineConfig, devices } from "@playwright/test";

// The end-to-end backend must use the TEST database, never the development one.
process.loadEnvFile(fileURLToPath(new URL("../Backend/.env.test", import.meta.url)));

const databaseUrl = process.env.DATABASE_URL ?? "";

const parseDatabase = () => {
  try {
    const url = new URL(databaseUrl);

    return {
      host: url.hostname,
      name: decodeURIComponent(url.pathname.replace(/^\//, "")),
    };
  } catch {
    return { host: "", name: "" };
  }
};

const database = parseDatabase();

if (
  !["localhost", "127.0.0.1"].includes(database.host) ||
  !database.name.endsWith("_test")
) {
  throw new Error(
    `REFUSING TO RUN END-TO-END TESTS: Backend/.env.test must point at a local database whose name ends in _test (got host "${database.host}", database "${database.name}").`
  );
}

// Different ports from the normal dev servers (5000 and 5173).
const BACKEND_PORT = 5100;
const FRONTEND_PORT = 5273;

const backendUrl = `http://localhost:${BACKEND_PORT}`;
const frontendUrl = `http://localhost:${FRONTEND_PORT}`;

export default defineConfig({
  testDir: "./e2e",
  // All tests share one database.
  fullyParallel: false,
  workers: 1,
  retries: 0,
  timeout: 45_000,
  expect: { timeout: 10_000 },
  reporter: [["list"]],
  use: {
    baseURL: frontendUrl,
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
  },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
  webServer: [
    {
      command: "npx tsx src/server.ts",
      cwd: "../Backend",
      url: `${backendUrl}/api/health`,
      reuseExistingServer: false,
      timeout: 60_000,
      env: {
        PORT: String(BACKEND_PORT),
        // "test" turns off the login and register rate limits for these runs.
        NODE_ENV: "test",
        DATABASE_URL: databaseUrl,
        FRONTEND_URL: frontendUrl,
        // Fake values: end-to-end runs can never reach Gemini or AWS.
        JWT_SECRET: "e2e-jwt-secret-for-end-to-end-tests-0123456789",
        GEMINI_API_KEY: "e2e-fake-gemini-key",
        AWS_ACCESS_KEY_ID: "e2e-fake-access-key",
        AWS_SECRET_ACCESS_KEY: "e2e-fake-secret-key",
        AWS_REGION: "us-east-1",
      },
    },
    {
      command: `npm run dev -- --port ${FRONTEND_PORT} --strictPort`,
      url: frontendUrl,
      reuseExistingServer: false,
      timeout: 60_000,
      env: {
        VITE_API_URL: `${backendUrl}/api`,
      },
    },
  ],
});
