import type { Type } from "@angular/core";
import type { ResolveFn, Routes } from "@angular/router";

import { CATALOG } from "./catalog/catalog";
import { DEMOS } from "./demos/registry";
import {
  TEMPLATES,
  type TemplateSlug,
  templateName,
} from "./templates/registry";

type Screen = Type<unknown> | null;

/** Resolved before render, so the prerendered HTML already contains the screen. */
const demoResolver: ResolveFn<Screen> = async (route) =>
  (await DEMOS[route.paramMap.get("slug") ?? ""]?.())?.default ?? null;

const templateResolver: ResolveFn<Screen> = async (route) =>
  (await TEMPLATES[route.paramMap.get("slug") as TemplateSlug]?.())?.default ??
  null;

export const routes: Routes = [
  {
    path: "",
    pathMatch: "full",
    title: "SurfaceOne demos",
    loadComponent: () => import("./pages/index.page"),
  },
  {
    path: "components/:slug",
    title: (route) => {
      const slug = route.paramMap.get("slug");
      return `${CATALOG.find((e) => e.slug === slug)?.name ?? slug} — SurfaceOne demos`;
    },
    loadComponent: () => import("./pages/demo.page"),
    resolve: { demo: demoResolver },
  },
  {
    path: "templates/:slug",
    title: (route) =>
      `${templateName(route.paramMap.get("slug") ?? "")} — SurfaceOne demos`,
    loadComponent: () => import("./pages/template.page"),
    resolve: { template: templateResolver },
  },
];
