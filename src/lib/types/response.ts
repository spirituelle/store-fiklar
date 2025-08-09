import { Attribute, Brand, Category, Product } from "@/lib/types"

export interface ProductsResponse {
  data: Product[]
  meta: {
    current_page: number
    last_page: number
    per_page: number
    total: number
  }
}

export interface ProductResponse {
  data: Product

}

export interface BrandsResponse {
  data: Brand[]
  meta: {
    current_page: number
    last_page: number
    per_page: number
    total: number
  }
}

export interface CategoriesResponse {
  data: Category[]
  meta: {
    current_page: number
    last_page: number
    per_page: number
    total: number
  }
}

export interface AttributeResponse {
  data: Attribute[]
  meta: {
    current_page: number
    last_page: number
    per_page: number
    total: number
  }
}