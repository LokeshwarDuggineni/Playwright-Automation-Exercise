// @ts-check
const { defineConfig, devices } = require("@playwright/test");

module.exports = defineConfig({
  testDir: "./tests",

  reporter: "html",
  // retries: process.env.CI ? 2 : 1,
  workers: process.env.CI ? 2 : 3,
  // timeout:100*1000,

  use: {
    baseURL: "https://www.automationexercise.com/",
    headless: process.env.CI ? true : false,
    trace: "on",
    screenshot: "only-on-failure",
    video: "retain-on-failure",
  },

  projects: [
    {
      name: "chromium",
      use: {
        ...devices["Desktop Chrome"],
      },
    },
  ],
});
