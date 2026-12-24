import {
  groupByCategory,
  type CatalogEntry,
  type ComponentDocs,
} from "@docs/model";

import catalog from "../generated/catalog.json";

const entries = catalog as CatalogEntry[];
const groups = groupByCategory(entries);
const loaders = import.meta.glob<{ default: ComponentDocs }>(
  "../generated/components/*.json",
);

export const useCatalog = () => ({ entries, groups });

export const loadComponentDocs = async (slug: string) =>
  (await loaders[`../generated/components/${slug}.json`]?.())?.default;
