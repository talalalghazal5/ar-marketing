import { PortfolioItem } from "@/data/types"

const baseUrl = process.env.LARAVEL_BASE_URL

export const normalizePortfolioItem = (item: any): PortfolioItem => {
  const categoryMap: Record<string, string> = {
    "برمجة وتطوير": "Development",
    "تصميم": "Design",
    "تسويق": "Marketing",
    "تصوير": "Photography",
    "مؤثرات بصرية": "Vfx",
  }

  const relMap: Record<string, string> = {
    "برمجة وتطوير": "development",
    "تصميم": "design",
    "تسويق": "marketing",
    "تصوير": "photography",
    "مؤثرات بصرية": "vfx",
  }

  const category = categoryMap[item.itemCategory] || "Development"
  const relKey = relMap[item.itemCategory] || "development"
  const typeRel = item[relKey] || {}

  const parseJsonSafe = (data: any) => {
    if (!data) return []
    if (typeof data === "string") {
      try {
        return JSON.parse(data)
      } catch {
        return []
      }
    }
    return Array.isArray(data) ? data : []
  }

  console.log(
    "Normalizing item: ",
    item,
    "with typeRel: ",
    typeRel,
    "and category: ",
    item.itemCategory,
    "Relation key: ",
    relKey
  )

  return {
    ...item,
    itemCategory: category as any,
    status: item.status == true || item.status == 1 ? "Completed" : "In Progress",
    timeTook: item.timeTook ? `${item.timeTook} أيام` : "غير معروف",
    image: item.image
      ? item.image
      : "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=2026&auto=format&fit=crop",
    technologies: parseJsonSafe(typeRel.technologies),
    features: parseJsonSafe(typeRel.features),
    category: typeRel.category || "Unknown",
    url: typeRel.url || "#",
    brandOverview: typeRel.brandOverview || "",
    brandGoals: parseJsonSafe(typeRel.brand_goals),
    platforms: parseJsonSafe(typeRel.platforms),
    results: parseJsonSafe(typeRel.results),
    gallery: parseJsonSafe(
      typeRel.galleryPhotography || typeRel.galleryVfx || typeRel.galleryDesign
    ),
    result: typeRel.result || item.result || "",
    overview: typeRel.overview || item.overview || "",
  }
}

export async function getPortfolioItems(): Promise<PortfolioItem[] | null> {
  try {
    const response = await fetch(`${baseUrl}/api/items`, {
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      signal: AbortSignal.timeout(10_000),
      method: "GET",
    })
    if (!response.ok) {
      return null
    }
    const data = await response.json()
    const items = data.data || data.items || data
    const normalizedItems = items.map(normalizePortfolioItem)
    console.log(normalizedItems)
    return Array.isArray(items) ? normalizedItems : []
  } catch (error) {
    console.error("Failed to fetch portfolio items:", error)
    return null
  }
}
