import { apiClient } from "./client"
import type { CartItem } from "@/lib/types"

export interface cartResData {
    items: CartItem[]
    total: number,
  
}
export const cartApi = {
  getCart: async (): Promise<cartResData> => {
    return apiClient.get<cartResData>("/cart")
  },

  addToCart: async (productId: number, quantity: number, variation_id: number | null): Promise<cartResData> => {
    return apiClient.post<cartResData>("/cart", { product_id: productId, quantity , variation_id})
  },

  updateCartItem: async (itemId: number | null, product_id: number, variation_id: number | null, quantity: number): Promise<cartResData> => {
    return apiClient.put<cartResData>(`/cart/${itemId}`, { quantity, product_id, variation_id })
  },

  removeFromCart: async (itemId: number): Promise<void> => {
    return apiClient.delete<void>(`/cart/${itemId}`)
  },

  clearCart: async (): Promise<void> => {
    return apiClient.delete<void>("/cart")
  },

   // Sync local cart with database
  syncCart: async (localCartItems: CartItem[]): Promise<CartItem[]> => {
    return apiClient.post<CartItem[]>("/sync/cart", localCartItems)
  },

}
