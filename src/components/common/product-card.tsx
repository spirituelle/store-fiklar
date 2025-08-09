"use client"

import Image from "next/image"
import Link from "next/link"
import { Heart, ShoppingCart, Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useCart } from "@/providers/cart-provider"
import type { Product } from "@/lib/types"
import { useMemo, useState } from "react"

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const { cartProducts, wishlist, addToCart } = useCart()
  const [isAddingToCart, setIsAddingToCart] = useState(false)
  const [isAddingToWishlist, setIsAddingToWishlist] = useState(false)

  const isInWishlist = wishlist.some((item) => item.product_id === product.id)
  const getSelectedVariant = useMemo(() => {
    return cartProducts?.find((elem) => elem.product_id === product.id);
  }, [cartProducts]);
  
  const handleAddToCart = async () => {
    console.log("adding to cart")
    setIsAddingToCart(true)
    try {
        const res = addToCart(product, getSelectedVariant?.quantity ? getSelectedVariant?.quantity +  1 : 1 );
        console.log(res)
    } catch (error) {
      console.error("Failed to add to cart:", error)
    } finally {
      setIsAddingToCart(false)
    }
  }

  const handleToggleWishlist = async () => {
    setIsAddingToWishlist(true)
    try {
      if (isInWishlist) {
        const wishlistItem = wishlist.find((item) => item.product_id === product.id)
        if (wishlistItem) {
        //   await removeFromWishlist(wishlistItem.id)
        }
      } else {

      }
    } catch (error) {
      console.error("Failed to toggle wishlist:", error)
    } finally {
      setIsAddingToWishlist(false)
    }
  }
    const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "MAD",
    }).format(price)
  }

// console.log(product.small_image)
  return (
    <Card className="group hover:shadow-lg transition-shadow duration-200">
      <div className="relative overflow-hidden">
        <Link href={`/products/${product.slug}`}>
          <Image
            src={ product.product_thumbnail?.original_url || "/placeholder.svg?height=300&width=300"}
            alt={product.name}
            width={300}
            height={300}
            className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-200"
          />
        </Link>

        {product.stock < 10 && product.stock > 0 && (
          <Badge className="absolute top-2 left-2" variant="destructive">
            Low Stock
          </Badge>
        )}

        {product.stock === 0 && (
          <Badge className="absolute top-2 left-2" variant="secondary">
            Out of Stock
          </Badge>
        )}

        <Button
          variant="ghost"
          size="icon"
          className={`absolute top-2 right-2 ${isInWishlist ? "text-red-500" : "text-gray-400"} hover:text-red-500`}
          onClick={handleToggleWishlist}
          disabled={isAddingToWishlist}
        >
          <Heart className={`h-5 w-5 ${isInWishlist ? "fill-current" : ""}`} />
        </Button>
      </div>

      <CardContent className="p-4">
        <Link href={`/products/${product.slug}`}>
          <h3 className="font-semibold text-lg mb-2 hover:text-primary transition-colors line-clamp-2">
            {product.name}
          </h3>
        </Link>

        <div className="flex items-center mb-2">
          <div className="flex items-center">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={`h-4 w-4 ${
                  i < Math.floor(product.rating) ? "text-yellow-400 fill-current" : "text-gray-300"
                }`}
              />
            ))}
          </div>
          <span className="text-sm text-gray-600 ml-2">({product.reviews_count})</span>
        </div>

        <p className="text-gray-600 text-sm mb-3 line-clamp-2">{product.short_description}</p>

        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-primary">{formatPrice(product.sale_price)}</span>
          <Badge variant="outline">{product.category}</Badge>
        </div>
      </CardContent>

      <CardFooter className="p-4 pt-0">
        <Button className="w-full" onClick={handleAddToCart} disabled={product.quantity === 0 || isAddingToCart}>
          <ShoppingCart className="h-4 w-4 mr-2" />
          {isAddingToCart ? "Adding..." : "Add to Cart"}
        </Button>
      </CardFooter>
    </Card>
  )
}
