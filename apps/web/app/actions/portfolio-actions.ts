"use server"

import { PortfolioItem } from "@/data/types"
import {
  getPortfolioItems,
  normalizePortfolioItem as normalizeItem,
} from "@/lib/portfolio-data"

const baseUrl = process.env.LARAVEL_BASE_URL

export async function getItems(): Promise<PortfolioItem[] | null> {
  return getPortfolioItems()
}

// Get a single item by ID
export async function getItem(id: string): Promise<PortfolioItem | null> {
  try {
    const response = await fetch(`${baseUrl}/api/items/${id}`)
    if (!response.ok) {
      return null
    }
    const data = await response.json();
    console.log("Raw item data: ", data)
    // Extract item from response (assuming standard API response format)
    const itemData = data.item || data
    console.log("Normalized item: ", normalizeItem(itemData))
    return itemData ? normalizeItem(itemData) : null
  } catch (error) {
    console.log('Error in getItem:', error)
    return null
  }
}

// Create a new item
export async function createItem(
  item: Omit<PortfolioItem, "id">
): Promise<PortfolioItem | null> {
  try {
    const response = await fetch(`${baseUrl}/api/items`, {
      method: "POST",
      headers: {
        "Accept" : "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify(item),
    })
    if (!response.ok) {
      return null
    }
    const data = await response.json()
    // Assuming the response structure is { item: ... }
    return data
  } catch (error) {
    console.error(error)
    return null
  }
}

// Update an existing item (partial update)
export async function updateItem(
  id: string,
  updates: Partial<PortfolioItem>
): Promise<PortfolioItem | null> {
  try {
    const response = await fetch(`${baseUrl}/api/items/${id}`, {
      method: "PUT", // Using PUT for updates
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(updates),
    })
    if (!response.ok) {
      return null
    }
    const data = await response.json()
    // Assuming the response structure is { item: ... }
    return data.item
  } catch (error) {
    console.log(error)
    return null
  }
}

// Delete an item by ID
export async function deleteItem(id: string): Promise<boolean | null> {
  try {
    const response = await fetch(`${baseUrl}/api/items/${id}`, {
      method: "DELETE",
    })
    if (!response.ok) {
      return null
    }
    // Assuming the deletion was successful
    return true
  } catch (error) {
    console.log(error)
    return null
  }
}

// Search items by title
export async function searchByTitle(
  title: string
): Promise<PortfolioItem[] | null> {
  try {
    const response = await fetch(`${baseUrl}/api/searchByTitle/${encodeURIComponent(title)}`)
    if (!response.ok) return null
    const result = await response.json()
    const items = result.data?.items || result.data || (Array.isArray(result) ? result : [])
    return Array.isArray(items) ? items.map(normalizeItem) : []
  } catch (error) {
    console.error(error)
    return null
  }
}

// Search items by type/category
export async function searchByType(
  type: string
): Promise<PortfolioItem[] | null> {
  try {
    const arabicCategoryMap: Record<string, string> = {
      development: "برمجة وتطوير",
      design: "تصميم",
      marketing: "تسويق",
      photography: "تصوير",
      vfx: "مؤثرات بصرية",
    }
    const mappedType = arabicCategoryMap[type.toLowerCase()] || type
    
    const response = await fetch(`${baseUrl}/api/searchByType/${encodeURIComponent(mappedType)}`)
    if (!response.ok) return null
    const result = await response.json()
    const items = result.data?.items || result.data || (Array.isArray(result) ? result : [])
    return Array.isArray(items) ? items.map(normalizeItem) : []
  } catch (error) {
    console.error(error)
    return null
  }
}

// Search items by slug
export async function searchBySlug(
  slug: string
): Promise<PortfolioItem | null> {
  try {
    const response = await fetch(`${baseUrl}/api/searchBySlug/${encodeURIComponent(slug)}`)
    if (!response.ok) return null
    const result = await response.json()
    const item = result.data?.item || result.data || result
    return item ? normalizeItem(item) : null
  } catch (error) {
    console.error(error)
    return null
  }
}