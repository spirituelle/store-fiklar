import { apiClient } from "./client"
import type { Setting } from "@/lib/types"

interface ResData {
  data : {
    data: Setting
  }
}
export const settingApi = {
  getSetting: async (): Promise<Setting> => {
    return apiClient.get<Setting>("/settings")
  },

  addToSetting: async (productId: number, quantity: number): Promise<ResData> => {
    return apiClient.post<ResData>("/settings", { product_id: productId, quantity })
  },

  updateSettingItem: async (itemId: number, quantity: number, product_id: number, variation_id: number | null): Promise<Setting> => {
    return apiClient.put<Setting>(`/settings/${itemId}`, { quantity, product_id, variation_id  })
  },

  removeFromSetting: async (itemId: number): Promise<void> => {
    return apiClient.delete<void>(`/settings/${itemId}`)
  },

  clearSetting: async (): Promise<void> => {
    return apiClient.delete<void>("/settings")
  },
}
