"use client"

import { useEffect, useState } from "react"
import { useQuery } from "@tanstack/react-query"
import { productsApi } from "@/lib/api/products"
import { ProductBreadcrumb } from "./product-breadcrumb"
import { ProductImageGallery } from "./product-image-gallery"
import { ProductInfo } from "./product-info"
import { ProductTabs } from "./product-tabs"
import type { Product, ProductState, Variation } from "@/lib/types"
import { ProductResponse } from "@/lib/types/response"
import { getPrododuct } from "@/server/actions";

interface ProductPageContentProps {
  slug: string
}

export function ProductPageContent({ slug }: ProductPageContentProps) {
  const [selectedVariant, setSelectedVariant] = useState<Variation | null>(null)

// console.log(initialProduct)
  // Fetch product with React Query for real-time updates
  const { data: product, isLoading: isLoading } = useQuery({
    queryKey: ["product", slug],
    queryFn: () => getPrododuct(slug),
    // initialData: initialProduct,
    // staleTime:  0
    
    select: (res) => res.data
  })
  useEffect(()=>{
    if(product?.variations && product.variations.length > 0){
      setSelectedVariant(product.variations[0])
    }

  },[product])

  if (!product) {
    return <div>Product not found</div>
  }
  
  return (
    <div className="space-y-8">
      {/* Breadcrumb */}
      <ProductBreadcrumb product={product} />

      {/* Main Product Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        {/* Image Gallery */}
        <div className="order-2 lg:order-1">
          <ProductImageGallery product={product} selectedVariant={selectedVariant} />
        </div>

        {/* Product Info */}
        <div className="order-1 lg:order-2">
          <ProductInfo product={product} selectedVariant={selectedVariant} onVariantChange={setSelectedVariant} />
        </div>
      </div>

      {/* Product Tabs */}
      <ProductTabs product={product} />
    </div>
  )
}
