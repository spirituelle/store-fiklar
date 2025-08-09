import type { CartItem, Product, Variation } from "@/lib/types"

const CART_STORAGE_KEY = "fiklar_cart"

export const localCartUtils = {
  // Get cart from localStorage
  getLocalCart: (): CartItem[] => {
    if (typeof window === "undefined") return []

    try {
      const cartData = localStorage.getItem(CART_STORAGE_KEY)
      return cartData ? JSON.parse(cartData).items : []
    } catch (error) {
      console.error("Error reading local cart:", error)
      return []
    }
  },

  // Save cart to localStorage
  setLocalCart: (items: CartItem[]): void => {
    if (typeof window === "undefined") return

    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items))
    } catch (error) {
      console.error("Error saving local cart:", error)
    }
  },

  // Add item to local cart
  addToLocalCart: (productId: number, quantity: number,  product: Product, variation?: Variation): void => {
    const currentCart = localCartUtils.getLocalCart()

    // Check if item already exists (same product and variation)
    const existingItemIndex = currentCart.findIndex(
      (item) => item.product_id === productId && JSON.stringify(item.variation || {}) === JSON.stringify(variation || {}),
    )

    if (existingItemIndex >= 0) {
      // Update quantity if item exists
      currentCart[existingItemIndex].quantity += quantity
    } else {
      // Add new item
      currentCart.push({
        product_id: productId,
        price: product.sale_price,
        type: product.type,
        product,
        sub_total: product.sale_price * quantity,
        quantity,
        variation,
      })
    }

    localCartUtils.setLocalCart(currentCart)
  },

  // Update item quantity in local cart
  updateLocalCartItem: (productId: number, quantity: number, variation?: Variation): void => {
    const currentCart = localCartUtils.getLocalCart()

    const itemIndex = currentCart.findIndex(
      (item) => item.product_id === productId && JSON.stringify(item.variation || {}) === JSON.stringify(variation || {}),
    )

    if (itemIndex >= 0) {
      if (quantity <= 0) {
        // Remove item if quantity is 0 or less
        currentCart.splice(itemIndex, 1)
      } else {
        // Update quantity
        currentCart[itemIndex].quantity = quantity
      }

      localCartUtils.setLocalCart(currentCart)
    }
  },

  // Remove item from local cart
  removeFromLocalCart: (productId: number, variation?: Variation): void => {
    const currentCart = localCartUtils.getLocalCart()

    const filteredCart = currentCart.filter(
      (item) =>
        !(item.product_id === productId && JSON.stringify(item.variation || {}) === JSON.stringify(variation || {})),
    )

    localCartUtils.setLocalCart(filteredCart)
  },

  // Clear local cart
  clearLocalCart: (): void => {
    if (typeof window === "undefined") return
    localStorage.removeItem(CART_STORAGE_KEY)
  },

  // Get cart count
  getLocalCartCount: (): number => {
    const cart = localCartUtils.getLocalCart()
    console.log(cart)
    return cart?.reduce((total, item) => total + item.quantity, 0)
  },
}
