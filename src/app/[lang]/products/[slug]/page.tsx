// import { getPrododuct } from "@/server/actions";


// export default async function Product({params}: {params: Promise<{lang: string, slug: string}>}){


//     const {lang, slug} = await params;
//     const product = getPrododuct(slug);

//     return(
//         <div className="container mx-auto px-4 py-8">
//             <h1> Product details </h1>
//             <div className="flex">
//                 <div className="">

//                 </div>

//             </div>
//         </div>
//     )
// }
import { Suspense } from "react"
import { notFound } from "next/navigation"
import { productsApi } from "@/lib/api/products"
import { ProductPageContent } from "@/components/products/product-page-content"
import { ProductPageSkeleton } from "@/components/products/product-page-skeleton"
import { getPrododuct } from "@/server/actions";
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from '@tanstack/react-query'

interface ProductPageProps {
  params: {
    id: string
  }
}

export default async function ProductPage({params}: {params: Promise<{lang: string, slug: string}>}) {
    const {lang, slug} = await params;

    // Fetch product data on server
    // const product = await getPrododuct(slug);
      // Fetch initial data on server
    
      const queryClient = new QueryClient()
    
       await queryClient.prefetchQuery({
        queryKey: ["product", slug],
        queryFn: () => getPrododuct(slug),
      })
    

    return (
      <div className="container mx-auto px-4 py-6">
        <HydrationBoundary state={dehydrate(queryClient)}>
            <ProductPageContent slug={slug} />
        </HydrationBoundary>
        {/* <Suspense fallback={<ProductPageSkeleton />}>
          <ProductPageContent initialProduct={product} />
        </Suspense> */}
      </div>
    )
 
}
