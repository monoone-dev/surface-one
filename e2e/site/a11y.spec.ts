import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { existsSync, readdirSync } from "node:fs";

const BASE = "/surface-one";
const CONTENT = "apps/site/content";

const slugs = (folder: string) =>
  readdirSync(`${CONTENT}/en/${folder}`).map((file) => file.slice(0, -3));
const COMPONENTS = slugs("components");
const GUIDE = slugs("guide");
const TEMPLATES = readdirSync("apps/demos/src/app/templates/vue").map((file) =>
  file.slice(0, -".vue".length),
);

/** Every page type in English, plus a sample of other locales (CJK included). */
const PAGES = [
  "/",
  "/components/",
  ...COMPONENTS.map((slug) => `/components/${slug}/`),
  ...GUIDE.map((slug) => `/guide/${slug}/`),
  "/theme/",
  "/templates/",
  ...TEMPLATES.map((slug) => `/templates/${slug}/`),
  "/changelog/",
  "/pl/",
  "/pl/components/button/",
  "/de/guide/installation/",
  "/ja/theme/",
  "/zh/templates/",
];

const MODES = ["light", "dark"] as const;
const SKINS = [
  "surface",
  "linen",
  "studio",
  "paper",
  "neumorphism",
  "minimalist",
] as const;

const open = async (page: Page, path: string) => {
  await page.goto(BASE + path);
  await page.waitForLoadState("networkidle");
};

const audit = async (page: Page) => {
  const { violations } = await new AxeBuilder({ page })
    .withTags([
      "wcag2a",
      "wcag2aa",
      "wcag21a",
      "wcag21aa",
      "wcag22aa",
      "best-practice",
    ])
    .analyze();
  const summary = violations.map(
    (v) =>
      `${v.id} (${v.impact}): ${v.help}\n  ${v.nodes
        .map((n) => n.target.join(" "))
        .slice(0, 5)
        .join("\n  ")}`,
  );
  expect(summary, summary.join("\n\n")).toEqual([]);
};

for (const mode of MODES) {
  test.describe(`site, ${mode} mode`, () => {
    test.use({
      colorScheme: mode,
      contextOptions: { reducedMotion: "reduce" },
    });

    for (const path of PAGES) {
      test(`${path} has no axe violations`, async ({ page }) => {
        await open(page, path);
        await audit(page);
      });
    }

    for (const skin of SKINS) {
      for (const path of ["/", "/components/button/", "/theme/"]) {
        test(`${path} (${skin} skin) has no axe violations`, async ({
          page,
        }) => {
          await page.addInitScript((value) => {
            localStorage.setItem("sone-docs-look", value);
          }, JSON.stringify({ skin }));
          await open(page, path);
          await expect(page.locator("html")).toHaveAttribute("data-skin", skin);
          await audit(page);
        });
      }
    }
  });
}

test("the framework choice switches the code and survives a reload", async ({
  page,
}) => {
  await open(page, "/components/popover/");
  const code = page.getByRole("tab", { name: "Code", exact: true });
  await code.click();
  await expect(page.getByText("popover.vue").first()).toBeVisible();
  await page.getByRole("button", { name: /^Framework/ }).click();
  await page.getByRole("menuitemradio", { name: "React / Next.js" }).click();
  await expect(page.getByText("popover.tsx").first()).toBeVisible();
  await audit(page);
  await page.reload();
  await page.waitForLoadState("networkidle");
  await code.click();
  await expect(page.getByText("popover.tsx").first()).toBeVisible();
});

test("every page has one h1, a lang attribute, a title and a description", async ({
  page,
}) => {
  for (const path of [
    "/",
    "/components/dialog/",
    "/pl/guide/fonts/",
    "/ja/changelog/",
  ]) {
    await page.goto(BASE + path);
    await expect(page.locator("h1")).toHaveCount(1);
    expect(await page.getAttribute("html", "lang")).toBeTruthy();
    expect(await page.title()).not.toBe("");
    await expect(page.locator('meta[name="description"]')).toHaveAttribute(
      "content",
      /.{20,}/,
    );
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      `https://monoone.dev${BASE}${path}`,
    );
    for (const locale of readdirSync(CONTENT))
      await expect(
        page.locator(`link[rel="alternate"][hreflang="${locale}"]`),
      ).toHaveCount(1);
  }
});

test("the skip link moves focus to the main content", async ({ page }) => {
  await open(page, "/components/");
  await page.keyboard.press("Tab");
  await expect(page.locator(".skip-link")).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#main$/);
});

test("every entry point of @surface-one/angular has a page", () => {
  const utilities = ["chart-utils", "core", "format", "graph-layout"];
  const entryPoints = readdirSync("packages/angular")
    .filter((name) => existsSync(`packages/angular/${name}/ng-package.json`))
    .filter((name) => !utilities.includes(name));
  expect([...COMPONENTS].sort()).toEqual(entryPoints.sort());
});
