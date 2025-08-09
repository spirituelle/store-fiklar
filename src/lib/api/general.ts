import { apiClient } from "./client"
import type { Brand, Category, CategoriesResponse, BrandsResponse } from "@/lib/types"

interface ResData {
  data : {
    data: Brand
  }
}
export const generalApi = {
  getBrands: async (lang?: string): Promise<BrandsResponse> => {
    const params = new URLSearchParams();
     if(lang) params.append('lang', lang);
    return apiClient.get<BrandsResponse>(`/brand`)
  },
   getCategories: async (lang?: string): Promise<CategoriesResponse> => {
    const params = new URLSearchParams();
    if(lang) params.append('lang', lang);
    return apiClient.get<CategoriesResponse>(`/category`)
  },

  addToSetting: async (productId: number, quantity: number): Promise<ResData> => {
    return apiClient.post<ResData>("/settings", { product_id: productId, quantity })
  },

  updateSettingItem: async (itemId: number, quantity: number, product_id: number, variation_id: number | null): Promise<Brand> => {
    return apiClient.put<Brand>(`/settings/${itemId}`, { quantity, product_id, variation_id  })
  },

  removeFromSetting: async (itemId: number): Promise<void> => {
    return apiClient.delete<void>(`/settings/${itemId}`)
  },

  clearSetting: async (): Promise<void> => {
    return apiClient.delete<void>("/settings")
  },
}
