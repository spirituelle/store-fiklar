export interface Product {
  id: number
  name: string
  slug: string
  sku: string
  product_thumb: string
  description: string
  short_description: string
  price: number
  weight: number
  material: number
  dimensions: number
  sale_price: number
  quantity: number
  productQty: number
  variation_id: number
  image: string
  discount: string
  stock_status: string
  images: string[]
  category: string
  stock: number
  attributes: Attribute[]
  rating: number
  reviews_count: number
  created_at: string
  updated_at: string
  variations: Variation[]
  variants: Variation[]
  product_thumbnail?: Attachement
  product_galleries?: Attachement[]
  specifications: Attachement
  qna: QNA[]
  tax: Tax
  brand?: Brand
  type: string
  categories: Categories[]
  reviews: Reviews[]

}
export interface QNA {
  id: number
  name: string
  value: string
  question: string
  answer: string
  consumer_id?: number
}
export interface Variation {
  id: number
  product_id: number
  name: string
  description: string
  price: number
  sale_price: number
  image: string
  images: string[]
  quantity: number
  // selected_variation: string
  variation_image: string
  attribute_values: Values[]
  attribute_value_id: number
  category: string
  stock: number
  stock_status: string
  rating: number
  reviews_count: number
  discount: string
  created_at: string
  updated_at: string
  variation_id: number
  productQty?: number
  selectedVariation: {
    id: number
    product_id: number
    sale_price: number
    variation_id: number
  }
}
export interface ProductState{
  // attributeValues: number[]
  // product: Product
  // productQty: number
  selectedVariation: Variation
  // variantIds: number[]
}

export interface CartItem {
  id?: number | null
  variation_id?: number | null
  type: string
  product_id: number
  quantity: number
  price: number
  product: Product
  sub_total: number
  created_at?: string | null
  updated_at?: string | null
  variation?: Variation | null 
  selectedVariation?: Variation | null
  productQty?: number

}

export interface WishlistItem {
  id: number
  product_id: number
  product: Product
  created_at: string
  updated_at: string
}

export interface User {
  id: number
  name: string
  email: string
  email_verified_at: string | null
  created_at: string
  updated_at: string
}

export interface Values {
  id: number
  value: string
  name: string
  attribute_id: number
  slug: string
  hex_color: string
  variation_image: string
  products_count: number
}
export interface Delivery {
  title: string
  description: string
  status: boolean
  name: string
  meta_data:{
    label: string
    value: string
  }[]
}
export interface Setting {
  id: number
  deliveries: Delivery[]
  payment_methods:  Delivery[]

}

export interface Tax {
  id: number
  rate: string

}

export interface Brand {
  id: number
  name: string
  slug: string
  products_count: number
}

export interface Attachement {
  id: number
  collection_name: string
  disk: string
  file_name: string
  original_url: string
}

export interface Categories {
  id: number
  name: string
  slug: string
}
export interface Category {
  id: number
  name: string
  slug: string
  products_count: number
}
export interface Reviews {
  id: number
  name: string
  slug: string
  products_count: number
}

export interface Attribute {
  id: number
  name: string
  slug: string
  style: string
  attribute_values: Values[]
  selected_value: string
}


export interface ProductFilters {
  page: number
  search: string
  categories: string[]
  brands: string[]
  availability: string
  attributes: Record<string, string[]>
  minPrice?: number
  maxPrice?: number
  minRating?: number
  sortBy: string
  perPage: number
  itemsPerRow: number
}


export interface FilterOptions {
  data: Attribute[]
  // attributes: {
  //   name: string
  //   values: {
  //     value: string
  //     label: string
  //     count: number
  //   }[]
  // }[]
}


interface ProductsPageProps {
  searchParams: FilterType
}

export interface FilterType {
    page?: number
    search?: string
    categories?: string[]
    brands?: string[]
    availability?: string
    attributes?: string
    minPrice?: number
    maxPrice?: number
    minRating?: number
    sortBy?: string
    perPage?: number
    itemsPerRow?: number
  }