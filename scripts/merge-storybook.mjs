// Publishes the Storybook build under /storybook/ of the docs site, so the docs
// can deep-link into it (`SITE.storybook` in apps/site/libs/model/site.ts) from the same origin.
import { cpSync, existsSync, rmSync } from "node:fs";
import { SITE_OUT, abs } from "./lib/repo.mjs";

const from = abs("dist/storybook");
const to = abs(`${SITE_OUT}/storybook`);
if (!existsSync(from))
  throw new Error(
    "dist/storybook is missing — run `npm run build-storybook` first",
  );
rmSync(to, { recursive: true, force: true });
cpSync(from, to, { recursive: true });
console.log(`storybook → ${SITE_OUT}/storybook/`);
