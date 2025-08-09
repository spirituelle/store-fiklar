"use client"

import { useState } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ChevronLeft, ChevronRight, Expand } from "lucide-react"
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog"
import type { Product, Variation } from "@/lib/types"

interface ProductImageGalleryProps {
  product: Product
  selectedVariant: Variation | null
}

export function ProductImageGallery({ product, selectedVariant }: ProductImageGalleryProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  // // Get images based on selected variant or use default product images
  // const getProductImages = () => {
  //   // If variant is selected and has specific images, use those
  //   if (Object.keys(selectedVariant).length > 0 && product.product_galleries) {
  //     const variantKey = Object.entries(selectedVariant)
  //       .map(([key, value]) => `${key}:${value}`)
  //       .join(",")

  //     if (product.product_galleries[variantKey]) {
  //       return product.product_galleries[variantKey]
  //     }
  //   }

  //   // Fallback to default product images
  //   return product.images && product.images.length > 0 ? product.images : [product.image]
  // }

  const images = product.product_galleries;
  const currentImage = product?.product_galleries ? product?.product_galleries[currentImageIndex] : {original_url: "/placeholder.svg?height=600&width=600"}

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) %( images?.length ?? 0))
  }

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + (images?.length ?? 0) ) % (images?.length ?? 0))
  }

  const goToImage = (index: number) => {
    setCurrentImageIndex(index)
  }

  return (
    <div className="space-y-4">
      {/* Main Image */}
      <div className="relative aspect-square bg-gray-100 rounded-lg overflow-hidden group">
        <Image
          src={currentImage?.original_url || "/placeholder.svg"}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          priority
        />

        {/* Navigation Arrows */}
        {(images?.length && images?.length  > 1 )&& (
          <>
            <Button
              variant="secondary"
              size="icon"
              className="absolute left-2 top-1/2 transform -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity"
              onClick={prevImage}
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button
              variant="secondary"
              size="icon"
              className="absolute right-2 top-1/2 transform -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity"
              onClick={nextImage}
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </>
        )}

        {/* Expand Button */}
        <Dialog>
          <DialogTrigger asChild>
            <Button
              variant="secondary"
              size="icon"
              className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <Expand className="h-4 w-4" />
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-4xl w-full">
            <div className="relative aspect-square">
              <Image src={currentImage?.original_url || "/placeholder.svg"} alt={product.name} fill className="object-contain" />
            </div>
          </DialogContent>
        </Dialog>

        {/* Stock Badge */}
        {product.stock === 0 && (
          <Badge className="absolute top-2 left-2" variant="destructive">
            Out of Stock
          </Badge>
        )}
        {product.stock > 0 && product.stock < 10 && (
          <Badge className="absolute top-2 left-2" variant="destructive">
            Low Stock
          </Badge>
        )}

        {/* Image Counter */}
        {(images?.length && images?.length > 1) && (
          <div className="absolute bottom-2 right-2 bg-black/50 text-white px-2 py-1 rounded text-sm">
            {currentImageIndex + 1} / {images.length}
          </div>
        )}
      </div>

      {/* Thumbnail Images */}
      {(images?.length && images?.length > 1) && (
        <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
          {images.map((image, index) => (
            <button
              key={index}
              onClick={() => goToImage(index)}
              className={`relative aspect-square bg-gray-100 rounded-md overflow-hidden border-2 transition-colors ${
                index === currentImageIndex ? "border-primary" : "border-transparent hover:border-gray-300"
              }`}
            >
              <Image
                src={image.original_url || "/placeholder.svg"}
                alt={`${product.name} ${index + 1}`}
                fill
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
