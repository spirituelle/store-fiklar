// import { Product as ProductType } from "@/lib/types";
// import { notFound } from "next/navigation";



// async function getProducts(lang: string) {
//     try {
//         const res = await fetch(`${process.env.API_PROD_URL}product`, {next: { tags: ["products"] }})
//         const productData = await res.json();
//         if(productData.status === 201 || productData.status === 2000){
//             return productData.data as ProductType[]
//         }
//         return notFound()
//     } catch (error: any) {
//         throw new Error("Une erreur est survenue" +( error?.message ?? "") );
        
//     }
// }

// export default async function Product({params}: {params: Promise<{lang: string}>}){

//     const {lang} = await params;

//     const products = getProducts(lang);
//     return(
//         <div>
//             <h1> Accessoires pour équipement lourd à vendre </h1>
//         </div>
//     )
// }
import { Suspense } from "react"
import { ProductsPageContent } from "@/components/pages/products-page-content"
import { productsApi } from "@/lib/api/products"
import { filtersApi } from "@/lib/api/filters"
import { ProductsPageSkeleton } from "@/components/pages/products-page-skeleton"
import { generalApi } from "@/lib/api/general"
import {getPrododucts, getCategories, getAttributes, getBrands} from "@/server/actions"
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
  useQuery,
} from '@tanstack/react-query'
import { Attribute, ProductFilters } from "@/lib/types"

interface ProductsPageProps {
  searchParams: Promise<{
    page?: string
    search?: string
    categories?: string
    brands?: string
    availability?: string
    attributes?: string
    minPrice?: string
    maxPrice?: string
    minRating?: string
    sortBy?: string
    perPage?: string
    itemsPerRow?: string
  }>
}

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  // Parse search params
    const resolvedSearchParams = await searchParams;
  const [ attributes, categories, brands] = await Promise.all([
    getAttributes(),
    getCategories(),
    getBrands(),
  ])
  // attributes.filter((attribute: Attribute) => resolvedSearchParams.includes(attribute.name))
      // Parse search params
  const attributesFilter: Record<string, string[]> = {}
  Object.entries(resolvedSearchParams).forEach(([key, value]) => {
    if (key.startsWith("filter_")) {
      const attributeName = key.replace("filter_", "")
      if (typeof value === "string") {
        attributesFilter[attributeName] = [value]
      } else if (Array.isArray(value)) {
        attributesFilter[attributeName] = value
      }
    }
  })

  const filters : ProductFilters = {
    page: Number.parseInt(resolvedSearchParams.page || "1"),
    search: resolvedSearchParams.search || "",
    categories: resolvedSearchParams.categories?.split(",").filter(Boolean) || [],
    brands: resolvedSearchParams.brands?.split(",").filter(Boolean) || [],
    availability: resolvedSearchParams.availability || "",
    attributes: attributesFilter,

    // attributes: resolvedSearchParams.attributes ? JSON.parse(decodeURIComponent(resolvedSearchParams.attributes)) : {},
    // attributes: attributes[resolvedSearchParams] ?? {},
    minPrice: resolvedSearchParams.minPrice ? Number.parseFloat(resolvedSearchParams.minPrice) : undefined,
    maxPrice: resolvedSearchParams.maxPrice ? Number.parseFloat(resolvedSearchParams.maxPrice) : undefined,
    minRating: resolvedSearchParams.minRating ? Number.parseFloat(resolvedSearchParams.minRating) : undefined,
    sortBy: resolvedSearchParams.sortBy || "name_asc",
    perPage: Number.parseInt(resolvedSearchParams.perPage || "12"),
    itemsPerRow: Number.parseInt(resolvedSearchParams.itemsPerRow || "4"),
  }

  // Fetch initial data on server

  const queryClient = new QueryClient()

   await queryClient.prefetchQuery({
    queryKey: ['product'],
    queryFn: () => getPrododucts(filters),
  })

  return (
    <div className="container mx-auto px-4 py-8">
      {/* <Suspense fallback={<ProductsPageSkeleton />}>
        <ProductsPageContent initialProducts={initialProducts} categories={categories.data} brands={brands.data} attributes={attributes} initialFilters={filters} />
      </Suspense> */}
      <HydrationBoundary state={dehydrate(queryClient)}>
      <ProductsPageContent categories={categories.data} brands={brands.data} attributes={attributes.data} initialFilters={filters} />
    </HydrationBoundary>
    </div>
  )
}
