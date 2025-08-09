"use client"

import { useMemo, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Plus, Minus, Trash2, Loader2 } from "lucide-react"
import { useCart } from "@/providers/cart-provider"
import type { CartItem } from "@/lib/types"

interface CartItemCardProps {
  item: CartItem
}

export function CartItemCard({ item }: CartItemCardProps) {
  const { removeCart, cartProducts, updateCartQuantity } = useCart()
  const [isUpdating, setIsUpdating] = useState(false)
  const [isRemoving, setIsRemoving] = useState(false)

  
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "MAD",
    }).format(price)
  }

  const handleQuantityChange = async (newQuantity: number) => {
    // if (newQuantity < 1) return

    setIsUpdating(true)
    try {
      const res = await updateCartQuantity(item, newQuantity)
    } catch (error) {
      console.error("Failed to update quantity:", error)
    } finally {
      setIsUpdating(false)
    }
  }

  const handleRemove = async () => {
    removeCart(item)
  
  }

  const getAttributeValue = (attId: number) => {
    const result = item.variation?.attribute_values?.find((att) => att.attribute_id === attId);
    if(result) return result.value
    return "name"
  }
  const itemTotal = item.product.sale_price * item.quantity

  return (
    <div className="flex gap-3 p-3 bg-white rounded-lg border hover:shadow-sm transition-shadow">
      {/* Product Image */}
      <div className="flex-shrink-0">
        <Link href={`/products/${item.product.id}`}>
          <Image
            src={item.product?.product_thumbnail?.original_url || "/placeholder.svg?height=80&width=80"}
            alt={item.product.name}
            width={80}
            height={80}
            className="rounded-md object-cover hover:opacity-80 transition-opacity"
          />
        </Link>
      </div>

      {/* Product Details */}
      <div className="flex-1 min-w-0">
        <div className="flex justify-between items-start mb-2">
          <Link
            href={`/products/${item.product.id}`}
            className="font-medium text-sm hover:text-primary transition-colors line-clamp-1"
          >
            {item.product.name}
          </Link>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleRemove}
            disabled={isRemoving}
            className="text-gray-400 hover:text-red-500 p-1 h-auto"
          >
            {isRemoving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Trash2 className="h-4 w-4" />}
          </Button>
        </div>

        {/* Product Attributes */}
        {
          item.product.type === "classified" && (
            item.product?.attributes.map(attribute => (
              <Badge key={attribute.id} variant="outline" className="text-xs">
                  {attribute.name}: {getAttributeValue(attribute.id)}
                </Badge>
            ))
          )
        }

        {/* Stock Status */}
        {item.product.stock < 10 && item.product.stock > 0 && (
          <Badge variant="destructive" className="text-xs mb-2">
            Only {item.product.stock} left
          </Badge>
        )}

        {/* Price and Quantity */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-sm">{formatPrice(itemTotal)}</span>
            {item.quantity > 1 && <span className="font-semibold text-sm">{formatPrice(item.product.sale_price)}</span>}
          </div>

          {/* Quantity Controls */}
          <div className="flex items-center gap-1">
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleQuantityChange( item.quantity - 1 )}
              disabled={item.quantity <= 1 || isUpdating}
              className="h-8 w-8 p-0"
            >
              <Minus className="h-3 w-3" />
            </Button>

            <div className="flex items-center justify-center min-w-[2rem] h-8 text-sm font-medium">
              {isUpdating ? <Loader2 className="h-3 w-3 animate-spin" /> : item.quantity}
            </div>

            <Button
              variant="outline"
              size="sm"
              onClick={() => handleQuantityChange( item.quantity + 1 )}
              disabled={item.quantity >= item.product.stock || isUpdating}
              className="h-8 w-8 p-0"
            >
              <Plus className="h-3 w-3" />
            </Button>
          </div>
        </div>

        {/* Out of Stock Warning */}
        {item.quantity > item.product.stock && (
          <div className="mt-2 text-xs text-red-600 bg-red-50 p-2 rounded">
            Only {item.product.stock} available. Quantity will be adjusted.
          </div>
        )}
      </div>
    </div>
  )
}
