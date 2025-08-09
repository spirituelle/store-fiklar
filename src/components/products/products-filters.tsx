"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Slider } from "@/components/ui/slider"
import { Badge } from "@/components/ui/badge"
import type { ProductFilters, Category, Brand, Attribute } from "@/lib/types"
import { filterPrice } from "@/data/costumData"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { X, Star, ChevronDown, ChevronUp } from "lucide-react"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

interface ProductsFiltersProps {
  filters: ProductFilters
  attributes: Attribute[]
  categories: Category[]
  brands: Brand[]
  onFilterChange: (filters: Partial<ProductFilters>) => void
  onClearFilters: () => void
  isMobile?: boolean
}


export function ProductsFilters({
  filters,
  attributes,
  categories,
  brands,
  onFilterChange,
  onClearFilters,
  isMobile = false,
}: ProductsFiltersProps) {
 const [priceRange, setPriceRange] = useState([
    filters.minPrice || filterPrice.min,
    filters.maxPrice || filterPrice.max,
  ])
 // State for collapsible sections
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    search: true,
    categories: true,
    brands: true,
    availability: true,
    price: true,
    rating: true,
  })

   const toggleSection = (section: string) => {
    setExpandedSections((prev) => ({ ...prev, [section]: !prev[section] }))
  }

  const handleCategoryChange = (categoryId: string, checked: boolean) => {
    const newCategories = checked
      ? [...filters.categories, categoryId]
      : filters.categories?.filter((id) => id !== categoryId)
    onFilterChange({ categories: newCategories })
  }
  const handleBrandChange = (brandId: string, checked: boolean) => {
    const newBrands = checked
      ? [...filters.brands, brandId]
      : filters.brands?.filter((id) => id !== brandId)
    onFilterChange({ brands: newBrands })
  }

  // const handleBrandChange = (brandId: string, checked: boolean) => {
  //   const newBrands = checked ? [...filters.brands, brandId] : filters.brands.filter((id) => id !== brandId)
  //   onFilterChange({ brands: newBrands })
  // }

  // const handleAttributeChange = (attributeName: string, value: string, checked: boolean) => {
  //   const currentValues = filters.attributes.find((att) => att.name == attributeName) || []
  //   // const newValues = checked ? [...currentValues, value] : currentValues.filter((v) => v !== value)

  //   // const newAttributes = { ...filters.attributes }
  //   // if (newValues.length === 0) {
  //   //   delete newAttributes[attributeName]
  //   // } else {
  //   //   newAttributes[attributeName] = newValues
  //   // }

  //   // onFilterChange({ attributes: newAttributes })
  // }

   const handleAttributeChange = (attributeName: string, value: string, checked: boolean) => {
    const currentValues = filters.attributes[attributeName] || []
    const newValues = checked ? [...currentValues, value] : currentValues.filter((v) => v !== value)

    const newAttributes = { ...filters.attributes }
    if (newValues.length === 0) {
      delete newAttributes[attributeName]
    } else {
      newAttributes[attributeName] = newValues
    }

    onFilterChange({ attributes: newAttributes })
  }

  const handlePriceChange = (values: number[]) => {
    setPriceRange(values)
    onFilterChange({
      minPrice: values[0] === filterPrice.min ? undefined : values[0],
      maxPrice: values[1] === filterPrice.max ? undefined : values[1],
    })
  }
  const getActiveFiltersCount = () => {
    let count = 0
    if (filters.categories.length > 0) count++
    if (filters.brands.length > 0) count++
    if (filters.availability) count++
    if (Object.keys(filters.attributes).length > 0) count++
    if (filters.minPrice !== undefined || filters.maxPrice !== undefined) count++
    if (filters.minRating !== undefined) count++
    return count
  }


  const CollapsibleSection = ({
    title,
    sectionKey,
    children,
    defaultOpen = true,
  }: {
    title: string
    sectionKey: string
    children: React.ReactNode
    defaultOpen?: boolean
  }) => {
    const isOpen = expandedSections[sectionKey] ?? defaultOpen

    return (
      <Card>
        <Collapsible open={isOpen} onOpenChange={() => toggleSection(sectionKey)}>
          <CollapsibleTrigger asChild>
            <CardHeader className="pb-3 cursor-pointer hover:bg-gray-50 transition-colors">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm">{title}</CardTitle>
                {isOpen ? (
                  <ChevronUp className="h-4 w-4 text-gray-500" />
                ) : (
                  <ChevronDown className="h-4 w-4 text-gray-500" />
                )}
              </div>
            </CardHeader>
          </CollapsibleTrigger>
          <CollapsibleContent>
            <CardContent>{children}</CardContent>
          </CollapsibleContent>
        </Collapsible>
      </Card>
    )
  }

  return (
    <div className={`space-y-6 ${isMobile ? "p-6" : ""}`}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">Filters</h2>
        {getActiveFiltersCount() > 0 && (
          <Button variant="ghost" size="sm" onClick={onClearFilters}>
            Clear All ({getActiveFiltersCount()})
          </Button>
        )}
      </div>

      <Accordion
        type="multiple"
        // collapsible={false}
        className="w-full"
        // defaultValue="item-1"
      >
      {/* Search */}
      {/* <AccordionItem>
          <AccordionTrigger className="text-sm">Search</AccordionTrigger>
        <AccordionContent>
          <Input
            placeholder="Search products..."
            value={filters.search}
            onChange={(e) => onFilterChange({ search: e.target.value })}
          />
        </AccordionContent>
      </AccordionItem> */}
  {/* Active Filters */}
      {getActiveFiltersCount() > 0 && (
            // <AccordionTrigger className="text-sm">Active Filters</AccordionTrigger>
            <div className="flex flex-wrap gap-2 active-filter-moved">
              {filters.categories?.map((categoryId) => {
                const category = categories.find((c) => c.id.toString() === categoryId)
                return category ? (
                  <Badge key={categoryId} variant="secondary" className="text-xs">
                    {category.name}
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-auto p-0 ml-1"
                      onClick={() => handleCategoryChange(categoryId, false)}
                    >
                      <X className="h-3 w-3" />
                    </Button>
                  </Badge>
                ) : null
              })}

              {filters.brands?.map((brandId) => {
                const brand = brands.find((b) => b.id.toString() === brandId)
                return brand ? (
                  <Badge key={brandId} variant="secondary" className="text-xs">
                    {brand.name}
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-auto p-0 ml-1"
                      onClick={() => handleBrandChange(brandId, false)}
                    >
                      <X className="h-3 w-3" />
                    </Button>
                  </Badge>
                ) : null
              })}

              {/* {
                filters.attributes?.map((value) => (
                  <Badge key={`-${value.id}`} variant="secondary" className="text-xs">
                     {value.name}
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-auto p-0 ml-1"
                      onClick={() => handleAttributeChange(value.name, value.name, false)}
                    >
                      <X className="h-3 w-3" />
                    </Button>
                  </Badge>
                ))
              } */}
            </div>
      )}
       
      {/* Categories */}
      <CollapsibleSection title="Categories" sectionKey="categories">
        <div className="space-y-3 max-h-48 overflow-y-auto">
          {categories.map((category) => (
            <div key={category.id} className="flex items-center space-x-2">
              <Checkbox
                id={`category-${category.id}`}
                checked={filters.categories.includes(category.slug)}
                onCheckedChange={(checked) => handleCategoryChange(category.slug, checked as boolean)}
              />
              <Label htmlFor={`category-${category.id}`} className="text-sm font-normal cursor-pointer flex-1">
                {category.name}
              </Label>
              <Badge variant="secondary" className="text-xs">
                {category.products_count}
              </Badge>
            </div>
          ))}
        </div>
      </CollapsibleSection>

      
         {/* Brands */}
      <CollapsibleSection title="Brands" sectionKey="brands">
        <div className="space-y-3 max-h-48 overflow-y-auto">
          {brands.map((brand) => (
            <div key={brand.id} className="flex items-center space-x-2">
              <Checkbox
                id={`brand-${brand.id}`}
                checked={filters.brands.includes(brand.slug)}
                onCheckedChange={(checked) => handleBrandChange(brand.slug, checked as boolean)}
              />
              <Label htmlFor={`brand-${brand.id}`} className="text-sm font-normal cursor-pointer flex-1">
                {brand.name}
              </Label>
              <Badge variant="secondary" className="text-xs">
                {brand.products_count}
              </Badge>
            </div>
          ))}
        </div>
      </CollapsibleSection>

      {/* Availability */}
      <CollapsibleSection title="Availability" sectionKey="availability">
        <RadioGroup value={filters.availability} onValueChange={(value) => onFilterChange({ availability: value })}>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="" id="availability-all" />
            <Label htmlFor="availability-all" className="text-sm font-normal cursor-pointer">
              All Products
            </Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="in_stock" id="availability-in-stock" />
            <Label htmlFor="availability-in-stock" className="text-sm font-normal cursor-pointer">
              In Stock
            </Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="out_of_stock" id="availability-out-of-stock" />
            <Label htmlFor="availability-out-of-stock" className="text-sm font-normal cursor-pointer">
              Out of Stock
            </Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="low_stock" id="availability-low-stock" />
            <Label htmlFor="availability-low-stock" className="text-sm font-normal cursor-pointer">
              Low Stock
            </Label>
          </div>
        </RadioGroup>
      </CollapsibleSection>

          {/* Dynamic Attributes */}
      {attributes.map((attribute) => (
        <CollapsibleSection
          key={attribute.name}
          title={attribute.name.charAt(0).toUpperCase() + attribute.name.slice(1)}
          sectionKey={attribute.name}
          defaultOpen={Object.keys(filters.attributes).includes(attribute.name)}
        >
          <div className="space-y-3 max-h-48 overflow-y-auto">
            {attribute.attribute_values.map((value) => (
              <div key={value.slug} className="flex items-center space-x-2">
                <Checkbox
                  id={`${attribute.name}-${value.slug}`}
                  checked={(filters.attributes[attribute.name] || []).includes(value.slug)}
                  onCheckedChange={(checked) => handleAttributeChange(attribute.name, value.slug, checked as boolean)}
                />
                <Label
                  htmlFor={`${attribute.name}-${value.slug}`}
                  className="text-sm font-normal cursor-pointer flex-1"
                >
                  {value.value}
                </Label>
                <Badge variant="secondary" className="text-xs">
                  {value.products_count}
                </Badge>
              </div>
            ))}
          </div>
        </CollapsibleSection>
      ))}
      
      {/* Price Range */}
      <CollapsibleSection title="Price Range" sectionKey="price">
        <div className="space-y-4">
          <Slider
            value={priceRange}
            onValueChange={handlePriceChange}
            max={filterPrice.max}
            min={filterPrice.min}
            step={1}
            className="w-full"
          />
          <div className="flex items-center justify-between text-sm text-gray-600">
            <span>${priceRange[0]}</span>
            <span>${priceRange[1]}</span>
          </div>
          <div className="flex items-center space-x-2">
            <Input
              type="number"
              placeholder="Min"
              value={priceRange[0]}
              onChange={(e) => {
                const value = Number.parseInt(e.target.value) || filterPrice.min
                handlePriceChange([value, priceRange[1]])
              }}
              className="w-20"
            />
            <span>-</span>
            <Input
              type="number"
              placeholder="Max"
              value={priceRange[1]}
              onChange={(e) => {
                const value = Number.parseInt(e.target.value) || filterPrice.max
                handlePriceChange([priceRange[0], value])
              }}
              className="w-20"
            />
          </div>
        </div>
      </CollapsibleSection>

      {/* Rating */}
      <AccordionItem value="item-4">
          <AccordionTrigger className="text-sm">Minimum Rating</AccordionTrigger>
        <AccordionContent>
          <RadioGroup
            value={filters.minRating?.toString() || ""}
            onValueChange={(value) => onFilterChange({ minRating: value ? Number.parseFloat(value) : undefined })}
          >
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="" id="rating-all" />
              <Label htmlFor="rating-all" className="text-sm font-normal cursor-pointer">
                All Ratings
              </Label>
            </div>
            {[4, 3, 2, 1].map((rating) => (
              <div key={rating} className="flex items-center space-x-2">
                <RadioGroupItem value={rating.toString()} id={`rating-${rating}`} />
                <Label htmlFor={`rating-${rating}`} className="text-sm font-normal cursor-pointer flex items-center">
                  <div className="flex items-center mr-2">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`h-3 w-3 ${i < rating ? "text-yellow-400 fill-current" : "text-gray-300"}`}
                      />
                    ))}
                  </div>
                  {rating}+ Stars
                </Label>
              </div>
            ))}
          </RadioGroup>
        </AccordionContent>
      </AccordionItem>

      
      </Accordion>
    </div>
  )
}
