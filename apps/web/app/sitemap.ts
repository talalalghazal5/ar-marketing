import type { MetadataRoute } from "next"
import { packages } from "@/data/packages"
import { SITE_URL } from "@/lib/site"

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
    },
    {
      url: `${SITE_URL}/packages`,
    },
    {
      url: `${SITE_URL}/packages/designer`,
    },
    {
      url: `${SITE_URL}/portfolio`,
    },
    {
      url: `${SITE_URL}/terms`,
    },
    ...packages.map(({ slug }) => ({ url: `${SITE_URL}/packages/${slug}` })),
  ]
}
