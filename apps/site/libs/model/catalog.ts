import type { FrameworkId } from "./frameworks";

export const CATEGORIES = [
  { id: "layout", icon: "layout-grid" },
  { id: "element", icon: "package" },
  { id: "form", icon: "square-check" },
  { id: "data", icon: "analytics" },
  { id: "navigation", icon: "map" },
  { id: "overlay", icon: "copy" },
  { id: "page", icon: "document" },
  { id: "chat", icon: "sparkles" },
  { id: "editor", icon: "edit" },
  { id: "media", icon: "image" },
  { id: "flow", icon: "workflow" },
] as const;

export type CategoryId = (typeof CATEGORIES)[number]["id"];

export interface CatalogEntry {
  slug: string;
  name: string;
  category: CategoryId;
  frameworks: FrameworkId[];
}

export interface ApiMember {
  name: string;
  type: string;
  default?: string;
  required?: boolean;
  model?: boolean;
  description?: string;
}

export interface ApiPart {
  name: string;
  selector: string;
  description: string;
  props: ApiMember[];
  events: ApiMember[];
}

interface FrameworkDocs {
  source: string | null;
  imports: string | null;
}

export interface ComponentDocs {
  storybook: string;
  angular: FrameworkDocs & { parts: ApiPart[] };
  vue: FrameworkDocs & { names: string[] };
  react: FrameworkDocs & { names: string[]; parts: ApiPart[] };
  native: FrameworkDocs & { names: string[] };
}

export const docsFor = (docs: ComponentDocs, id: FrameworkId): FrameworkDocs =>
  id === "react-native" ? docs.native : docs[id];

export const matches = (text: string, query: string) =>
  text
    .toLowerCase()
    .replace(/[\s-]/g, "")
    .includes(query.toLowerCase().replace(/[\s-]/g, ""));

export const groupByCategory = (entries: readonly CatalogEntry[]) =>
  CATEGORIES.map((category) => ({
    ...category,
    entries: entries.filter((entry) => entry.category === category.id),
  })).filter((group) => group.entries.length > 0);
