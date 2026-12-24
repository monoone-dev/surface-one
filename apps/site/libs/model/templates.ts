export const TEMPLATES = [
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

export type TemplateSlug = (typeof TEMPLATES)[number];
export const isTemplate = (slug: string): slug is TemplateSlug =>
  (TEMPLATES as readonly string[]).includes(slug);
