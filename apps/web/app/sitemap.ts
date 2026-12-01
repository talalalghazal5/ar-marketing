import type { MetadataRoute } from "next"

const BASE_URL = "https://ar-growth.com"
const API_URL = "https://ar-marketing.onrender.com"

export const dynamic = "force-dynamic"

type SitemapItem = {
  id: string | number
  updated_at?: string | null
}

function isSitemapItem(item: unknown): item is SitemapItem {
  return (
    typeof item === "object" &&
    item !== null &&
    "id" in item &&
    (typeof item.id === "string" || typeof item.id === "number") &&
    (!("updated_at" in item) ||
      item.updated_at === null ||
      typeof item.updated_at === "string")
  )
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const response = await fetch(`${API_URL}/api/items`, {
    signal: AbortSignal.timeout(10_000),
  })

  if (!response.ok) {
    throw new Error(
      `Failed to fetch sitemap items: ${response.status} ${response.statusText}`
    )
  }

  const payload: unknown = await response.json()
  const items =
    typeof payload === "object" && payload !== null && "data" in payload
      ? payload.data
      : payload

  if (!Array.isArray(items) || !items.every(isSitemapItem)) {
    throw new Error("The sitemap items API returned an invalid response")
  }

  return [
    {
      url: BASE_URL,
      lastModified: new Date(),
    },
    {
      url: `${BASE_URL}/portfolio`,
      lastModified: new Date(),
    },
    {
      url: `${BASE_URL}/terms`,
      lastModified: new Date(),
    },
    ...items.map((item) => ({
      url: `${BASE_URL}/portfolio/${item.id}`,
      lastModified: item.updated_at ? new Date(item.updated_at) : new Date(),
    })),
  ]
}
