import path from "node:path";
import { defineConfig, devices } from "@playwright/test";

const projectRoot = path.resolve(__dirname, "..");
const baseUrl = "http://localhost:3000";
const isContinuousIntegration = Boolean(process.env.CI);

const screens = [
  { name: "small-phone", width: 360, height: 740, touch: true },
  { name: "large-phone", width: 430, height: 932, touch: true },
  { name: "landscape-phone", width: 932, height: 430, touch: true },
  { name: "tablet", width: 820, height: 1180, touch: true },
  { name: "notebook", width: 1366, height: 768, touch: false },
  { name: "full-hd", width: 1920, height: 1080, touch: false },
  { name: "quad-hd", width: 2560, height: 1440, touch: false },
  { name: "ultrawide", width: 3440, height: 1440, touch: false },
];

export default defineConfig({
  testDir: "./e2e",
  outputDir: "../test-results",
  snapshotPathTemplate: "{testDir}/../visual/{projectName}/{testFilePath}/{arg}{ext}",
  forbidOnly: isContinuousIntegration,
  retries: isContinuousIntegration ? 2 : 0,
  workers: 1,
  reporter: isContinuousIntegration
    ? [["github"], ["html", { open: "never", outputFolder: "../playwright-report" }]]
    : "list",
  use: {
    baseURL: baseUrl,
    trace: "on-first-retry",
  },
  projects: screens.map(({ name, width, height, touch }) => ({
    name,
    use: {
      ...devices["Desktop Chrome"],
      viewport: { width, height },
      hasTouch: touch,
      isMobile: touch,
    },
  })),
  webServer: {
    command: "pnpm build && pnpm start",
    cwd: projectRoot,
    url: baseUrl,
    reuseExistingServer: !isContinuousIntegration,
    timeout: 180_000,
  },
});
