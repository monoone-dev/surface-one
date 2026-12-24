import { queryCollection, useAsyncData, useI18n } from "#imports";

import type { Collections } from "@nuxt/content";

type ComponentCollection = Extract<keyof Collections, `components_${string}`>;
type GuideCollection = Extract<keyof Collections, `guide_${string}`>;

const useNames = () => {
  const { locale } = useI18n();

  return {
    locale: locale.value,
    components: `components_${locale.value}` as ComponentCollection,
    guide: `guide_${locale.value}` as GuideCollection,
  };
};

export const useComponentPage = (slug: string) => {
  const { components } = useNames();

  return useAsyncData(`${components}:${slug}`, () =>
    queryCollection(components).path(`/components/${slug}`).first(),
  );
};

export const useComponentSummaries = () => {
  const { components } = useNames();

  return useAsyncData(`${components}:summaries`, async () => {
    const pages = await queryCollection(components)
      .select("path", "description")
      .all();

    return Object.fromEntries(
      pages.map((p) => [p.path.split("/").pop(), p.description]),
    );
  });
};

export const useGuidePage = (slug: string) => {
  const { guide } = useNames();

  return useAsyncData(`${guide}:${slug}`, () =>
    queryCollection(guide).path(`/guide/${slug}`).first(),
  );
};

export const useGuideList = () => {
  const { guide } = useNames();

  return useAsyncData(
    `${guide}:list`,
    () =>
      queryCollection(guide)
        .select("path", "title", "order")
        .order("order", "ASC")
        .all(),
    { default: () => [] },
  );
};
