import { defineConfig } from "@playwright/test";

const baseURL = "http://127.0.0.1:3400";

export default defineConfig({
  testDir: "./tests",
  workers: 1,
  use: {
    baseURL,
    launchOptions: {
      executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH,
    },
  },
  webServer: {
    command: "npm run start -- --hostname 127.0.0.1 --port 3400",
    url: baseURL + "/api/healthz",
    env: {
      APP_ORIGIN: baseURL,
      CLINIC_WHATSAPP: "5511999990000",
    },
    reuseExistingServer: false,
  },
});
