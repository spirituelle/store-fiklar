"use client"

import { useState, useEffect } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { useQuery } from "@tanstack/react-query"
import { productsApi } from "@/lib/api/products"
import { ProductsGrid } from "@/components/products/products-grid"
import { ProductsFilters } from "@/components/products/products-filters"
import { ProductsTopBar } from "@/components/products/products-top-bar"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Filter } from "lucide-react"
import type { Attribute, ProductFilters, Category, Brand } from "@/lib/types"
import {getPrododucts} from "@/server/actions"

interface ProductsPageContentProps {
  // initialProducts: ProductsResponse
  attributes: Attribute[]
  initialFilters: ProductFilters
  categories: Category[]
  brands: Brand[]
}

export function ProductsPageContent({categories, brands, attributes, initialFilters}: ProductsPageContentProps) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [filters, setFilters] = useState<ProductFilters>(initialFilters)
  const [isFilterOpen, setIsFilterOpen] = useState(false)

  // Fetch products with React Query
  const {
    data: products,
    error,
    isLoading,
    isFetching,
  } = useQuery({
    queryKey: ["product", filters],
    queryFn: () => productsApi.getProducts(filters),
    // initialData: initialProducts,
    // staleTime: 0, // Always refetch when filters change
  })
 
  // Update URL when filters change
  useEffect(() => {
      console.log(attributes)

    const params = new URLSearchParams()

    if (filters.page > 1) params.set("page", filters.page.toString())
    if (filters.search) params.set("search", filters.search)
    if (filters.categories.length > 0) params.set("categories", filters.categories.join(","))
    // if (filters.attributes.length > 0) params.set("attributes", filters.attributes.join(","))
    if (filters.brands.length > 0) params.set("brands", filters.brands.join(","))
    if (filters.availability) params.set("availability", filters.availability)
    // if (Object.keys(filters.attributes).length > 0) {
    //   // params.set("attributes", encodeURIComponent(JSON.stringify(filters.attributes)))
    //   // console.log(Object.keys(filters.attributes))
    //   Object.keys(filters.attributes).map((attName) => {
    //     setArrayParam(filters.attributes[attName], attName);
    //     // console.log(filters.attributes[attName])
    //     // filters.attributes[attName].map((attNameValue) => {
    //     //   params.set(attName, attNameValue)
    //     // })
        
    //   })
    // }
     // Handle attributes as separate parameters
    Object.entries(filters.attributes).forEach(([attributeName, values]) => {
      values.forEach((value) => {
        params.append(`filter_${attributeName}`, value)
      })
    })
    if (filters.minPrice !== undefined) params.set("minPrice", filters.minPrice.toString())
    if (filters.maxPrice !== undefined) params.set("maxPrice", filters.maxPrice.toString())
    if (filters.minRating !== undefined) params.set("minRating", filters.minRating.toString())
    if (filters.sortBy !== "name_asc") params.set("sortBy", filters.sortBy)
    if (filters.perPage !== 12) params.set("perPage", filters.perPage.toString())
    if (filters.itemsPerRow !== 4) params.set("itemsPerRow", filters.itemsPerRow.toString())

    const newUrl = params.toString() ? `?${params.toString()}` : ""
    router.replace(`/products${newUrl}`, { scroll: false })
  }, [filters, router])

  const handleFilterChange = (newFilters: Partial<ProductFilters>) => {
    setFilters((prev) => ({ ...prev, ...newFilters, page: 1 }))
  }

  const handlePageChange = (page: number) => {
    setFilters((prev) => ({ ...prev, page }))
  }

  const clearFilters = () => {
    setFilters({
      page: 1,
      search: "",
      categories: [],
      brands: [],
      availability: "",
      attributes: {},
      minPrice: undefined,
      maxPrice: undefined,
      minRating: undefined,
      sortBy: "name_asc",
      perPage: 12,
      itemsPerRow: 4,
    })
  }

  return (
    <div className="">
      <div className="mb-6">
        <h1 className="text-3xl font-bold mb-4">Products</h1>

        {/* Mobile Filter Toggle */}
        <div className="lg:hidden mb-4">
          <Sheet open={isFilterOpen} onOpenChange={setIsFilterOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" className="w-full bg-transparent">
                <Filter className="h-4 w-4 mr-2" />
                Filters
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-80 p-0">
              <ProductsFilters
                filters={filters}
                categories={categories}
                brands={brands}
                attributes={attributes}
                onFilterChange={handleFilterChange}
                onClearFilters={clearFilters}
                isMobile={true}
              />
            </SheetContent>
          </Sheet>
        </div>

        {/* Top Bar */}
        <ProductsTopBar
          filters={filters}
          onFilterChange={handleFilterChange}
          totalProducts={products?.meta.total || 0}
          isLoading={isFetching}
        />
      </div>

      <div className="flex gap-8">
        {/* Desktop Sidebar Filters */}
        <div className="hidden lg:block w-80 flex-shrink-0">
          <ProductsFilters
            filters={filters}
            categories={categories}
            brands={brands}
            attributes={attributes}
            onFilterChange={handleFilterChange}
            onClearFilters={clearFilters}
          />
        </div>

        {/* Products Grid */}
        <div className="flex-1">
          <ProductsGrid
            products={products}
            isLoading={isLoading || isFetching}
            itemsPerRow={filters.itemsPerRow}
            onPageChange={handlePageChange}
            currentPage={filters.page}
          />
        </div>
      </div>
    </div>
  )
}
