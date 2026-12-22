import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "e2e", fullyParallel: true, workers: 4, timeout: 40_000,
  use: { baseURL: "http://localhost:3100/copy-component/", permissions: ["clipboard-read", "clipboard-write"], viewport: { width: 1280, height: 900 } },
  webServer: { command: "node scripts/serve.mjs 3100", url: "http://localhost:3100/copy-component/", reuseExistingServer: true },
});
