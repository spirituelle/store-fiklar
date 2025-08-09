import { ProductsResponse, ProductResponse } from "../types/response"
import { apiClient } from "./client"
import type { Product, Attribute, ProductFilters, QNA } from "@/lib/types"

type qandA = {
  data: QNA[]
}
export const productsApi = {
  getProducts: async (params?: ProductFilters): Promise<ProductsResponse> => {
    const searchParams = new URLSearchParams()

    if (params?.page) searchParams.append("page", params.page.toString())
    if (params?.search) searchParams.append("search", params.search)
    if (params?.categories?.length) searchParams.append("categories", params.categories.join(","))
    if (params?.brands?.length) searchParams.append("brands", params.brands.join(","))
    if (params?.availability) searchParams.append("availability", params.availability)
    if (params?.attributes && Object.keys(params.attributes).length > 0) {
      searchParams.append("attributes", JSON.stringify(params.attributes))
    }
    if (params?.minPrice !== undefined) searchParams.append("min_price", params.minPrice.toString())
    if (params?.maxPrice !== undefined) searchParams.append("max_price", params.maxPrice.toString())
    if (params?.minRating !== undefined) searchParams.append("min_rating", params.minRating.toString())
    if (params?.sortBy) searchParams.append("sort_by", params.sortBy)
    if (params?.perPage) searchParams.append("per_page", params.perPage.toString())

    const query = searchParams.toString()
    return apiClient.get<ProductsResponse>(`/product${query ? `?${query}` : ""}`)
  },

  getProduct: async (slug: string): Promise<ProductResponse> => {
    return apiClient.get<ProductResponse>(`/product/slug/${slug}`)
  },

  getFeaturedProducts: async (): Promise<ProductsResponse> => {
    return apiClient.get<ProductsResponse>("/product")
  },
    getQandA: async ({product_id}: {product_id: number}): Promise<qandA> => {
    return apiClient.get<qandA>(`/question-and-answer?product_id=${product_id}`)
  },

  getCategories: async (): Promise<string[]> => {
    return apiClient.get<string[]>("/category")
  },
}