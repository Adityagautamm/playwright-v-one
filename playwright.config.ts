import { defineConfig, devices } from "@playwright/test";
import { defineBddConfig } from "playwright-bdd";
import dotenv from "dotenv";
import * as fs from "fs";
dotenv.config();

const env = process.env.ENV;
const baseUrl = process.env.BASE_URL || `https://palms-${env}.riotinto.org`;
// seems like removed from Palms at some point, seems uselss by claude
//const fullyParallel = process.env.FULLY_PARALLEL || true;
// setting jwt token to be used for api calls
const token = fs.readFileSync("token.txt", "utf8");

const testDir = defineBddConfig({
  disableWarnings: { importTestFrom: true },
  importTestFrom: "src/fixtures/fixtures.ts",
  features: "tests/ui/features/**/*.feature",
  steps: ["tests/ui/steps/*.ts", "tests/ui/hooks/*.ts"],
});
/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
  // Look for test files in the "tests" directory, relative to this configuration file.
  timeout: 5 * 60 * 1000,

  testDir: "./tests",
  // Set up everything in the Global Setup file
  globalSetup: require.resolve("./src/setup/global.setup.ts"),

  // Run all tests in parallel.
  fullyParallel: true,

  //Set default timeout
  expect: {
    timeout: 10 * 1000,
  },

  maxFailures: Infinity,

  // Fail the build on CI if you accidentally left test.only in the source code.
  forbidOnly: !!process.env.CI,

  // Retry on CI only.
  retries: process.env.CI ? 1 : 0,

  // Opt out of parallel tests on CI.
  workers: process.env.CI ? parseInt(process.env.WORKERS) : 3,

  // Reporter to use
  reporter: [
    ["html"],
    ["list"],
    ["allure-playwright", { detail: true, suiteTitle: true }],
    ["json", { outputFile: "test-results/test-results.json" }],
  ],

  use: {
    // Base URL to use in actions like `await page.goto('/')`.
    baseURL: baseUrl,
    //timeout
    actionTimeout: 30 * 1000,
    navigationTimeout: 60 * 1000,
    // Collect trace when retrying the failed test.
    trace: "retain-on-failure",
    viewport: { width: 1920, height: 1080 },
  },

  /* Configure projects for major browsers */
  projects: [
    { name: "setup", testMatch: /.*\.setup\.ts/ },
    { name: "setup-api", testDir: "./api.setup.ts" },
    { name: "setup-database", testDir: "./database.setup.ts" },
    {
      name: "chromium",
      testDir: "./tests/ui",
      use: {
        ...devices["Desktop Chrome"],
        viewport: { width: 1920, height: 1080 },
        launchOptions: {
          args: ["--start-maximized"],
        },
      },
      dependencies: ["setup", "setup-database"],
    },
    {
      name: "edge",
      testDir: "./tests/ui",
      use: {
        ...devices["Desktop Edge"],
        channel: "msedge",
        viewport: { width: 1920, height: 1080 },
        launchOptions: {
          args: ["--start-maximized"],
        },
      },
      dependencies: ["setup", "setup-database"],
    },
    {
      name: "api",
      testDir: "./tests/api",
      dependencies: ["setup-api", "setup-database"],
      use: {
        extraHTTPHeaders: {
          Authorization: `Bearer ${token}`,
        },
        ignoreHTTPSErrors: true,
      },
    },
    {
      name: "bdd",
      testDir,
      dependencies: ["setup-api", "setup-database"],
      use: {
        ...devices["Desktop Edge"],
        channel: "msedge",
        viewport: { width: 1920, height: 1080 },
        launchOptions: {
          args: ["--start-maximized"],
        },
        ignoreHTTPSErrors: true,
      },
    },
  ],
  // Run your local dev server before starting the tests.
  //   webServer: {
  //     command: 'npm run start',
  //     url: 'http://localhost:8080',
  //     reuseExistingServer: !process.env.CI,
  //   },
});
