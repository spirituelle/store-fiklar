"use client"

import { Separator } from "@/components/ui/separator"
import { useCart } from "@/providers/cart-provider"

export function CartSummary() {
  const { cartTotal, cartProducts } = useCart()

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "MAD",
    }).format(price)
  }

  const shipping = 0 // Free shipping
  const taxRate = 0.08
  const tax = cartTotal * taxRate
  const total = cartTotal + shipping + tax

  return (
    <div className="space-y-3">
      <div className="flex justify-between text-sm">
        <span className="text-gray-600">Subtotal ({cartProducts?.length} items)</span>
        <span>{formatPrice(cartTotal)}</span>
      </div>

      <div className="flex justify-between text-sm">
        <span className="text-gray-600">Shipping</span>
        <span className="text-green-600">Free</span>
      </div>

      <div className="flex justify-between text-sm">
        <span className="text-gray-600">Tax</span>
        <span>{formatPrice(tax)}</span>
      </div>

      <Separator />

      <div className="flex justify-between font-semibold text-lg">
        <span>Total</span>
        <span>{formatPrice(total)}</span>
      </div>
    </div>
  )
}
