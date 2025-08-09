"use client"

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Grid, List, Loader2 } from "lucide-react"
import type { ProductFilters } from "@/lib/types"

interface ProductsTopBarProps {
  filters: ProductFilters
  onFilterChange: (filters: Partial<ProductFilters>) => void
  totalProducts: number
  isLoading: boolean
}

const sortOptions = [
  { value: "name_asc", label: "Name: A to Z" },
  { value: "name_desc", label: "Name: Z to A" },
  { value: "price_asc", label: "Price: Low to High" },
  { value: "price_desc", label: "Price: High to Low" },
  { value: "rating_desc", label: "Highest Rated" },
  { value: "rating_asc", label: "Lowest Rated" },
  { value: "newest", label: "Newest First" },
  { value: "oldest", label: "Oldest First" },
  { value: "popularity", label: "Most Popular" },
]

const perPageOptions = [
  { value: "12", label: "12 per page" },
  { value: "24", label: "24 per page" },
  { value: "36", label: "36 per page" },
  { value: "48", label: "48 per page" },
]

const itemsPerRowOptions = [
  { value: "2", label: "2 per row" },
  { value: "3", label: "3 per row" },
  { value: "4", label: "4 per row" },
  { value: "5", label: "5 per row" },
  { value: "6", label: "6 per row" },
]

export function ProductsTopBar({ filters, onFilterChange, totalProducts, isLoading }: ProductsTopBarProps) {
  return (
    <div className="bg-white border rounded-lg p-4 mb-6">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        {/* Results Info */}
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-600">Showing {totalProducts} products</span>
          {isLoading && <Loader2 className="h-4 w-4 animate-spin" />}
        </div>

        {/* Controls */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
          {/* Sort By */}
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-600 whitespace-nowrap">Sort by:</span>
            <Select value={filters.sortBy} onValueChange={(value) => onFilterChange({ sortBy: value })}>
              <SelectTrigger className="w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {sortOptions.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Per Page */}
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-600 whitespace-nowrap">Show:</span>
            <Select
              value={filters.perPage.toString()}
              onValueChange={(value) => onFilterChange({ perPage: Number.parseInt(value) })}
            >
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {perPageOptions.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Items Per Row */}
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-600 whitespace-nowrap">Per row:</span>
            <Select
              value={filters.itemsPerRow.toString()}
              onValueChange={(value) => onFilterChange({ itemsPerRow: Number.parseInt(value) })}
            >
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {itemsPerRowOptions.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* View Toggle */}
          <div className="flex items-center border rounded-md">
            <Button
              variant={filters.itemsPerRow <= 2 ? "default" : "ghost"}
              size="sm"
              onClick={() => onFilterChange({ itemsPerRow: 1 })}
              className="rounded-r-none"
            >
              <List className="h-4 w-4" />
            </Button>
            <Button
              variant={filters.itemsPerRow > 2 ? "default" : "ghost"}
              size="sm"
              onClick={() => onFilterChange({ itemsPerRow: 4 })}
              className="rounded-l-none"
            >
              <Grid className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Active Filters Summary */}
      <div className="flex flex-wrap items-center gap-2 mt-4 pt-4 border-t">
        <span className="text-sm text-gray-600">Active filters:</span>

        {filters.categories.length > 0 && <Badge variant="outline">Categories: {filters.categories.length}</Badge>}

        {filters.brands.length > 0 && <Badge variant="outline">Brands: {filters.brands.length}</Badge>}

        {filters.availability && <Badge variant="outline">{filters.availability.replace("_", " ")}</Badge>}

        {Object.keys(filters.attributes).length > 0 && (
          <Badge variant="outline">Attributes: {Object.values(filters.attributes).flat().length}</Badge>
        )}

        {(filters.minPrice !== undefined || filters.maxPrice !== undefined) && (
          <Badge variant="outline">
            Price: ${filters.minPrice || 0} - ${filters.maxPrice || "∞"}
          </Badge>
        )}

        {filters.minRating !== undefined && <Badge variant="outline">Rating: {filters.minRating}+ stars</Badge>}

        {filters.search && <Badge variant="outline">Search: "{filters.search}"</Badge>}
      </div>
    </div>
  )
}
