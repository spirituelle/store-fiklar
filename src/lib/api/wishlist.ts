import { apiClient } from "./client"
import type { WishlistItem } from "@/lib/types"

export const wishlistApi = {
  getWishlist: async (): Promise<WishlistItem[]> => {
    return apiClient.get<WishlistItem[]>("/wishlist")
  },

  addToWishlist: async (productId: number): Promise<WishlistItem> => {
    return apiClient.post<WishlistItem>("/wishlist", { product_id: productId })
  },

  removeFromWishlist: async (itemId: number): Promise<void> => {
    return apiClient.delete<void>(`/wishlist/${itemId}`)
  },
}
