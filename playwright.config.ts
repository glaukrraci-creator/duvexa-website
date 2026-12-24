import { defineConfig, devices } from "@playwright/test";

const PORT = Number(process.env.PORT ?? 3100);

export default defineConfig({
  testDir: "./tests",
  timeout: 60_000,
  fullyParallel: true,
  reporter: [["list"]],
  use: {
    baseURL: `http://127.0.0.1:${PORT}`,
    // Uses the installed Google Chrome, so no separate browser download is needed.
    channel: "chrome",
  },
  webServer: {
    command: `npx next start -p ${PORT}`,
    url: `http://127.0.0.1:${PORT}/en`,
    reuseExistingServer: true,
    timeout: 120_000,
  },
  projects: [
    { name: "smoke", testMatch: /(smoke|a11y|tokens|content|work|forms)\.spec\.ts/, use: { ...devices["Desktop Chrome"], channel: "chrome" } },
    { name: "shots", testMatch: /shots\.spec\.ts/, workers: 2 },
  ],
});
