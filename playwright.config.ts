import { defineConfig, devices } from "@playwright/test";

/**
 * Browser checks against the BUILT, prerendered output, served statically. Build first:
 * `npm run build:site` (or `npm run build` when Storybook is not needed).
 *
 * - `site`: the published documentation site (apps/site → dist/site).
 * - `angular`: the unpublished Angular app (apps/demos → dist/demos/browser), which renders
 *   every @surface-one/angular demo and template for the component behaviour tests.
 */
const serve = (dir: string, port: number) => ({
  command: `node scripts/serve-static.mjs ${dir} ${port} /surface-one/`,
  url: `http://127.0.0.1:${port}/surface-one/`,
  reuseExistingServer: !process.env["CI"],
});

const project = (name: string, port: number) => ({
  name,
  use: {
    ...devices["Desktop Chrome"],
    baseURL: `http://127.0.0.1:${port}`,
  },
});

export default defineConfig({
  testDir: "e2e",
  fullyParallel: true,
  forbidOnly: !!process.env["CI"],
  retries: process.env["CI"] ? 1 : 0,
  reporter: process.env["CI"] ? "github" : "list",
  projects: [
    { ...project("site", 4320), testMatch: "site/**/*.spec.ts" },
    { ...project("angular", 4310), testIgnore: "site/**" },
  ],
  webServer: [serve("dist/site", 4320), serve("dist/demos/browser", 4310)],
});
