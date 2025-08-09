"use client"

import { ProductCard } from "@/components/common/product-card"
import { ProductCardSkeleton } from "@/components/common/product-card-skeleton"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight } from "lucide-react"
import type { ProductsResponse } from "@/lib/types/response"

interface ProductsGridProps {
  products?: ProductsResponse
  isLoading: boolean
  itemsPerRow: number
  onPageChange: (page: number) => void
  currentPage: number
}

export function ProductsGrid({ products, isLoading, itemsPerRow, onPageChange, currentPage }: ProductsGridProps) {
  const getGridCols = () => {
    switch (itemsPerRow) {
      case 1:
        return "grid-cols-1"
      case 2:
        return "grid-cols-1 sm:grid-cols-2"
      case 3:
        return "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
      case 4:
        return "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
      case 5:
        return "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5"
      case 6:
        return "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-6"
      default:
        return "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
    }
  }

  if (isLoading) {
    return (
      <div className={`grid ${getGridCols()} gap-6`}>
        {Array.from({ length: 12 }).map((_, i) => (
          <ProductCardSkeleton key={i} />
        ))}
      </div>
    )
  }

  if (!products || products.data.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-500 text-lg mb-2">No products found</div>
        <div className="text-gray-400">Try adjusting your filters or search terms</div>
      </div>
    )
  }

  return (
    <div>
      {/* Products Grid */}
      <div className={`grid ${getGridCols()} gap-6 mb-8`}>
        {products.data.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {/* Pagination */}
      {products.meta.last_page > 1 && (
        <div className="flex items-center justify-center gap-2">
          <Button variant="outline" onClick={() => onPageChange(currentPage - 1)} disabled={currentPage === 1}>
            <ChevronLeft className="h-4 w-4 mr-1" />
            Previous
          </Button>

          <div className="flex items-center gap-1">
            {/* First page */}
            {currentPage > 3 && (
              <>
                <Button
                  variant={1 === currentPage ? "default" : "outline"}
                  onClick={() => onPageChange(1)}
                  className="w-10"
                >
                  1
                </Button>
                {currentPage > 4 && <span className="px-2">...</span>}
              </>
            )}

            {/* Pages around current */}
            {Array.from({ length: products.meta.last_page }, (_, i) => i + 1)
              .filter(
                (page) =>
                  page >= Math.max(1, currentPage - 2) && page <= Math.min(products.meta.last_page, currentPage + 2),
              )
              .map((page) => (
                <Button
                  key={page}
                  variant={page === currentPage ? "default" : "outline"}
                  onClick={() => onPageChange(page)}
                  className="w-10"
                >
                  {page}
                </Button>
              ))}

            {/* Last page */}
            {currentPage < products.meta.last_page - 2 && (
              <>
                {currentPage < products.meta.last_page - 3 && <span className="px-2">...</span>}
                <Button
                  variant={products.meta.last_page === currentPage ? "default" : "outline"}
                  onClick={() => onPageChange(products.meta.last_page)}
                  className="w-10"
                >
                  {products.meta.last_page}
                </Button>
              </>
            )}
          </div>

          <Button
            variant="outline"
            onClick={() => onPageChange(currentPage + 1)}
            disabled={currentPage === products.meta.last_page}
          >
            Next
            <ChevronRight className="h-4 w-4 ml-1" />
          </Button>
        </div>
      )}

      {/* Results Info */}
      <div className="text-center text-sm text-gray-600 mt-4">
        Showing {(currentPage - 1) * products.meta.per_page + 1} to{" "}
        {Math.min(currentPage * products.meta.per_page, products.meta.total)} of {products.meta.total} results
      </div>
    </div>
  )
}
