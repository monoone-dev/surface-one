import type { Type } from "@angular/core";

export const TEMPLATE_SLUGS = [
  "dashboard",
  "chat",
  "settings",
  "notes",
  "login",
  "signup",
  "form",
  "messages",
  "workspace",
  "editor",
  "media",
  "finances",
  "crm",
  "ecommerce",
  "board",
  "workflow",
  "documentation",
  "changelog",
  "landing",
] as const;
export type TemplateSlug = (typeof TEMPLATE_SLUGS)[number];

const NAMES: Partial<Record<TemplateSlug, string>> = {
  crm: "CRM",
  ecommerce: "E-commerce",
  signup: "Sign up",
};

/** The heading and page title of a template. */
export const templateName = (slug: string): string =>
  NAMES[slug as TemplateSlug] ?? slug.charAt(0).toUpperCase() + slug.slice(1);

/**
 * One lazy chunk per template screen. Its Vue twin (`vue/<slug>.vue`) and React twin
 * (`react/<slug>.tsx`) share `data/<slug>.ts` and `styles/<slug>.css` with it.
 */
export const TEMPLATES: Record<
  TemplateSlug,
  () => Promise<{ default: Type<unknown> }>
> = {
  dashboard: () => import("./dashboard.template"),
  chat: () => import("./chat.template"),
  settings: () => import("./settings.template"),
  notes: () => import("./notes.template"),
  login: () => import("./login.template"),
  signup: () => import("./signup.template"),
  form: () => import("./form.template"),
  messages: () => import("./messages.template"),
  workspace: () => import("./workspace.template"),
  editor: () => import("./editor.template"),
  media: () => import("./media.template"),
  finances: () => import("./finances.template"),
  crm: () => import("./crm.template"),
  ecommerce: () => import("./ecommerce.template"),
  board: () => import("./board.template"),
  workflow: () => import("./workflow.template"),
  documentation: () => import("./documentation.template"),
  changelog: () => import("./changelog.template"),
  landing: () => import("./landing.template"),
};
