import { useHead, useSeoMeta } from "#imports";
import { SITE } from "@docs/model";

import { useSitePath } from "./use-site-path";

interface Crumb {
  name: string;
  path: string;
}

interface PageSeo {
  title: () => string;
  description: () => string;
  index?: boolean;
  crumbs?: () => Crumb[];
}

const ORIGIN = new URL(SITE.url).origin;

export const usePageSeo = ({
  title,
  description,
  index = true,
  crumbs,
}: PageSeo) => {
  const sitePath = useSitePath();

  useSeoMeta({
    title,
    description,
    ogTitle: title,
    ogDescription: description,
    ogType: "website",
    ogSiteName: "SurfaceOne",
    ogImage: `${SITE.url}/og-image.png`,
    twitterCard: "summary_large_image",
    robots: index ? "index, follow" : "noindex",
  });

  if (!crumbs) return;

  useHead({
    script: [
      {
        type: "application/ld+json",
        innerHTML: () =>
          JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: crumbs().map(({ name, path }, position) => ({
              "@type": "ListItem",
              position: position + 1,
              name,
              item: `${ORIGIN}/surface-one${sitePath(path)}`,
            })),
          }),
      },
    ],
  });
};
