import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "e2e", fullyParallel: true, workers: 4, timeout: 40_000,
  use: { baseURL: "http://localhost:3100", permissions: ["clipboard-read", "clipboard-write"], viewport: { width: 1280, height: 900 } },
  webServer: { command: "npx next start -p 3100", url: "http://localhost:3100", reuseExistingServer: true },
});
