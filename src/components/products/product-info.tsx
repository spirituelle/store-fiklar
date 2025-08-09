"use client"

import { useMemo, useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Star, Heart, ShoppingCart, Truck, Shield, RotateCcw } from "lucide-react"
import { useCart } from "@/providers/cart-provider"
import { ProductVariants } from "./product-variants"
import type { Product, ProductState } from "@/lib/types"
import { Variation } from "@/lib/types"
import { useAuth } from "@/providers/auth-provider"

interface ProductInfoProps {
  product: Product
  selectedVariant: Variation | null
  onVariantChange: (variant: Variation) => void
}

export function ProductInfo({  product, selectedVariant, onVariantChange }: ProductInfoProps) {
  const { addToCart, updateCartQuantity, wishlist, cartProducts } = useCart()
  const [isAddingToCart, setIsAddingToCart] = useState(false)
  const [quantity, setQuantity] = useState(0)
  const { isAuthenticated } = useAuth()

  // const [isAddingToWishlist, setIsAddingToWishlist] = useState(false)
// console.log(product)
  // const isInWishlist = wishlist.some((item) => item.product_id === product.id)

  const getSelectedVariant = useMemo(() => {
    if(product.type === "classified"){
      const thisVariation =  cartProducts?.find((elem) => elem.product_id === product.id && elem.variation_id === selectedVariant?.id  );
      setQuantity(thisVariation?.quantity ?? 0);
      return thisVariation
    }
    const thisVariation =  cartProducts?.find((elem) => elem.product_id === product.id);
    setQuantity(thisVariation?.quantity ?? 0);
    return thisVariation
  }, [cartProducts, selectedVariant, isAuthenticated]);

  // Calculate current price based on variant
  const getCurrentPrice = () => {
      return selectedVariant?.sale_price || product.sale_price
  }

  const currentPrice = getCurrentPrice()

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "MAD",
    }).format(price)
  }

  const handleAddToCart = (newQuantity: number) => {
    setIsAddingToCart(true)
    try {
      if(getSelectedVariant){ 
        return updateCartQuantity(getSelectedVariant, newQuantity)

      }
       addToCart(product, newQuantity, selectedVariant ? selectedVariant?.id ?? null : null)
    } catch (error) {
      console.error("Failed to add to cart:", error)
    } finally {
      setIsAddingToCart(false)
    }
  }

//   const handleAddToWishlist = async () => {
//     setIsAddingToWishlist(true)
//     try {
//       await addToWishlist(product.id)
//     } catch (error) {
//       console.error("Failed to add to wishlist:", error)
//     } finally {
//       setIsAddingToWishlist(false)
//     }
//   }

  const getStockStatus = () => {
    if (product.stock === 0) {
      return { text: "Out of Stock", color: "destructive" as const }
    }
    if (product.stock < 10) {
      return { text: `Only ${product.stock} left in stock`, color: "destructive" as const }
    }
    return { text: "In Stock", color: "default" as const }
  }

  const stockStatus = getStockStatus()
  return (
    <div className="space-y-6">
      {/* Product Title */}
      <div>
        {/* <h1 className="text-3xl font-bold text-gray-900 mb-2">{selectedVariant.name ? selectedVariant.name :  product.name}</h1> */}
        <h1 className="text-3xl font-bold text-gray-900 mb-2">{product.type === "simple" ? product.name : selectedVariant?.name ? selectedVariant.name : product.variations[0] ? product.variations[0].name : product.name }</h1>

        {/* Rating */}
        {product.reviews_count > 0  && <div className="flex items-center gap-2 mb-2">
          <div className="flex items-center">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={`h-5 w-5 ${
                  i < Math.floor(product.rating) ? "text-yellow-400 fill-current" : "text-gray-300"
                }`}
              />
            ))}
          </div>
          <span className="text-sm text-gray-600">
            {product.rating} ({product.reviews_count} reviews)
          </span>
        </div>}

        {/* Brand */}
        {product.brand && (
          <p className="text-gray-600">
            Brand: <span className="font-medium">{product.brand.name}</span>
          </p>
        )}
      </div>

      {/* Price */}
      <div className="space-y-2">
        <div className="flex items-baseline gap-2">
          <span className="text-3xl font-bold text-primary">{formatPrice(product.type === "simple" ? product.sale_price : selectedVariant?.sale_price ? selectedVariant.sale_price : product.variations[0] ? product.variations[0].sale_price : product.sale_price )}</span>
          {currentPrice !== product.price && (
            <del className="text-lg text-gray-500 line-through">{formatPrice(product.price)}</del>
          )}
          {selectedVariant?.discount || product?.discount ? (
            <span className='offer-top'>
              {selectedVariant ? selectedVariant?.discount : product?.discount}% Off
            </span>
          ) : null}
        </div>

        {/* Stock Status */}
        <Badge variant={stockStatus.color}>{stockStatus.text}</Badge>
      </div>

      {/* Short Description */}
      <p className="text-gray-700 leading-relaxed">{product.short_description}</p>

      {/* Variants */}
      {product.type === "classified" && (
        <ProductVariants
          variants={product.variations}
          attributes={product.attributes}
          selectedVariant={selectedVariant}
          onVariantChange={onVariantChange}
          product={product}
        />
      )}

      <Separator />

      {/* Quantity and Add to Cart */}
      <div className="space-y-4">
        {/* Quantity Selector */}
        <div className="flex items-center gap-4">
          <label htmlFor="quantity" className="font-medium">
            Quantity:
          </label>
          <div className="flex items-center border rounded-md">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => handleAddToCart( quantity -1)}
              disabled={quantity <= 1  }
              className="px-3"
            >
              -
            </Button>
            <div>
                {/* {getSelectedVariant?.quantity ?? 0} */}
            </div>
            <input
              id="quantity"
              type="number"
              min="0"
              max={product.stock}
              value={quantity}
              onChange={(e) => setQuantity(Math.max(1, Math.min(product.stock, Number.parseInt(e.target.value) || 1)))}
              className="w-16 text-center border-0 focus:ring-0"
            />
            <Button
              variant="ghost"
              size="sm"
              onClick={() => handleAddToCart( quantity +1)}
              disabled={  quantity >= product.stock }
              className="px-3"
            >
              +
            </Button>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3">
          <Button
            onClick={ () => handleAddToCart(quantity ?? 1 )}
            disabled={product.stock === 0 || isAddingToCart}
            className="flex-1"
            size="lg"
          >
            <ShoppingCart className="h-5 w-5 mr-2" />
            {isAddingToCart ? "Adding..." : "Add to Cart"}
          </Button>

          {/* <Button
            variant="outline"
            onClick={handleAddToWishlist}
            disabled={isAddingToWishlist}
            size="lg"
            className={isInWishlist ? "text-red-500 border-red-500" : ""}
          >
            <Heart className={`h-5 w-5 ${isInWishlist ? "fill-current" : ""}`} />
          </Button> */}
        </div>
      </div>

      {/* Features */}
      <Card>
        <CardContent className="p-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
            <div className="flex items-center gap-2">
              <Truck className="h-4 w-4 text-green-600" />
              <span>Free Shipping</span>
            </div>
            <div className="flex items-center gap-2">
              <Shield className="h-4 w-4 text-blue-600" />
              <span>2 Year Warranty</span>
            </div>
            <div className="flex items-center gap-2">
              <RotateCcw className="h-4 w-4 text-orange-600" />
              <span>30 Day Returns</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Category */}
      {product.categories && <div className="text-sm text-gray-600">
        Category: { product.categories?.map((category) => ( <Badge key={category.id} variant="outline">{category.name}</Badge>))}
      </div>}
    </div>
  )
}
