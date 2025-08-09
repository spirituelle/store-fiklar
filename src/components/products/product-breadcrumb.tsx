import Link from "next/link"
import { ChevronRight, Home } from "lucide-react"
import type { Product } from "@/lib/types"

interface ProductBreadcrumbProps {
  product: Product
}

export function ProductBreadcrumb({ product }: ProductBreadcrumbProps) {
  return (
    <nav className="flex items-center space-x-2 text-sm text-gray-600">
      <Link href="/" className="hover:text-primary transition-colors flex items-center">
        <Home className="h-4 w-4" />
      </Link>
      <ChevronRight className="h-4 w-4" />
      <Link href="/products" className="hover:text-primary transition-colors">
        Products
      </Link>
      <ChevronRight className="h-4 w-4" />
      <Link href={`/products?categories=${product.category}`} className="hover:text-primary transition-colors">
        {product.category}
      </Link>
      <ChevronRight className="h-4 w-4" />
      <span className="text-gray-900 font-medium truncate">{product.name}</span>
    </nav>
  )
}
