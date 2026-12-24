import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { readdirSync } from "node:fs";

import { CATALOG } from "../apps/demos/src/app/catalog/catalog";

/** Component slugs: the catalogue (a plain module, no JSON or Angular imports). */
const SLUGS = CATALOG.map((e) => e.slug);
/** Templates: one `<slug>.template.ts` each. */
const TEMPLATES = readdirSync("apps/demos/src/app/templates")
  .filter((f) => f.endsWith(".template.ts"))
  .map((f) => f.slice(0, -".template.ts".length))
  .sort();

/** The index, every component demo and every template. */
const PAGES = [
  "/",
  ...SLUGS.map((slug) => `/components/${slug}`),
  ...TEMPLATES.map((slug) => `/templates/${slug}`),
];

const MODES = ["light", "dark"] as const;

/** The app is built for the site's sub-path (`baseHref` in angular.json). */
const BASE = "/surface-one";

async function audit(page: Page) {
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
  // WCAG 1.4.3 exempts text that is part of an inactive (disabled) control from
  // the contrast minimum. axe cannot know that, so a contrast finding is dropped
  // only when its element sits inside a disabled control; every other rule still
  // applies there.
  const result = [];
  for (const v of violations) {
    if (v.id !== "color-contrast") {
      result.push(v);
      continue;
    }
    const nodes = [];
    for (const n of v.nodes) {
      const selector = n.target.join(" ");
      const disabled = await page.evaluate(
        (sel) =>
          !!document
            .querySelector(sel)
            ?.closest(
              '[data-disabled="true"], .is-disabled, [aria-disabled="true"], fieldset:disabled',
            ),
        selector,
      );
      if (!disabled) nodes.push(n);
    }
    if (nodes.length) result.push({ ...v, nodes });
  }
  return { violations: result };
}

for (const mode of MODES) {
  test.describe(`${mode} mode`, () => {
    test.use({ colorScheme: mode });

    for (const path of PAGES) {
      test(`${path} has no axe violations`, async ({ page }) => {
        await page.goto(BASE + path);
        await page.waitForLoadState("networkidle");
        const { violations } = await audit(page);
        const summary = violations.map(
          (v) =>
            `${v.id} (${v.impact}): ${v.help}\n  ${v.nodes
              .map((n) => n.target.join(" "))
              .slice(0, 5)
              .join("\n  ")}`,
        );
        expect(summary, summary.join("\n\n")).toEqual([]);
      });
    }
  });
}

// The passes above run the app's default skin, Surface (Isles: opaque white islands on a pane of
// glass over a painted sky, ink pills, a lagoon accent). Studio, Linen (flat
// warm greys, translucent hairlines, ink buttons, an ember ring on the current row), Paper,
// Minimalist (the base layer) and Neumorphism (one-colour surfaces shaped by shadows) get their
// own contrast pass in both modes; the token test checks every accent pair, this checks one
// picked accent end to end.
for (const { skin, accent } of [
  { skin: "studio" },
  { skin: "linen" },
  { skin: "paper" },
  { skin: "minimalist" },
  { skin: "neumorphism" },
  { skin: "surface", accent: "teal" },
] as const) {
  for (const mode of MODES) {
    const name = accent ? `${skin} skin, ${accent} accent` : `${skin} skin`;
    test.describe(`${mode} mode, ${name}`, () => {
      test.use({ colorScheme: mode });

      for (const path of [
        "/",
        "/components/button",
        "/components/input",
        "/templates/login",
        "/templates/finances",
      ]) {
        test(`${path} (${name}) has no axe violations`, async ({ page }) => {
          await page.addInitScript((value) => {
            localStorage.setItem("sone-docs-theme", value);
          }, JSON.stringify({ skin, accent }));
          await page.goto(BASE + path);
          await page.waitForLoadState("networkidle");
          await expect(page.locator("html")).toHaveAttribute("data-skin", skin);
          if (accent)
            await expect(page.locator("html")).toHaveAttribute(
              "data-accent",
              accent,
            );
          const { violations } = await audit(page);
          const summary = violations.map(
            (v) =>
              `${v.id} (${v.impact}): ${v.help}\n  ${v.nodes
                .map((n) => n.target.join(" "))
                .slice(0, 5)
                .join("\n  ")}`,
          );
          expect(summary, summary.join("\n\n")).toEqual([]);
        });
      }
    });
  }
}

test("every page has one h1, a lang attribute and a title", async ({
  page,
}) => {
  for (const path of ["/", "/components/dialog", "/templates/login"]) {
    await page.goto(BASE + path);
    await expect(page.locator("h1")).toHaveCount(1);
    expect(await page.getAttribute("html", "lang")).toBeTruthy();
    expect(await page.title()).not.toBe("");
  }
});
