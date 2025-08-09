"use client"

import Link from "next/link"
import { ShoppingCart, Heart, Search, User, Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { useCart } from "@/providers/cart-provider"
// import { useWishlist } from "@/providers/wishlist-provider"
import { useState } from "react"
import { Brand } from "@/lib/types"
import { CartSheet } from "@/components/cart/cart-sheet"
import { UserMenu } from "@/components/auth/user-menu"

export function Header({brands}: {brands: Brand[]}) {
  const { cartProducts, wishlist } = useCart()
//   const {  wishlist } = useWishlist()

  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="border-b bg-white sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="text-2xl font-bold text-primary">
            fiklar
          </Link>

          {/* Search Bar - Hidden on mobile */}
          <div className="hidden md:flex flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input type="search" placeholder="Search products..." className="pl-10 w-full" />
            </div>
          </div>

          {/* Navigation - Desktop */}
          <nav className="hidden md:flex items-center space-x-6">
            <Link href="/products" className="text-gray-600 hover:text-primary">
              Products
            </Link>
            <Link href="/categories" className="text-gray-600 hover:text-primary">
              Categories
            </Link>
            <Link href="/about" className="text-gray-600 hover:text-primary">
              About
            </Link>
            {
              brands?.length > 0 ?
              brands.map((brand) =>(
                 <Link key={brand.id} href={brand.slug} className="text-gray-600 hover:text-primary">
                    {brand.name}
                  </Link>
              )): null
            }
          </nav>

          {/* Actions */}
          <div className="flex items-center space-x-4">
            {/* Wishlist */}
            <Link href="/wishlist">
              <Button variant="ghost" size="icon" className="relative">
                <Heart className="h-5 w-5" />
                {wishlist.length > 0 && (
                  <Badge className="absolute -top-2 -right-2 h-5 w-5 flex items-center justify-center p-0 text-xs">
                    {wishlist.length}
                  </Badge>
                )}
              </Button>
            </Link>

            {/* Cart */}
            <CartSheet>
              <Button variant="ghost" size="icon" className="relative">
                <ShoppingCart className="h-5 w-5" />
                {cartProducts?.length > 0 && (
                  <Badge className="absolute -top-2 -right-2 h-5 w-5 flex items-center justify-center p-0 text-xs">
                    {cartProducts?.length}
                  </Badge>
                )}
              </Button>
            </CartSheet>
            {/* User Menu */}
            <UserMenu />

            {/* Mobile Menu Toggle */}
            <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              <Menu className="h-5 w-5" />
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden border-t py-4">
            <div className="flex flex-col space-y-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input type="search" placeholder="Search products..." className="pl-10 w-full" />
              </div>
              <nav className="flex flex-col space-y-2">
                <Link href="/products" className="text-gray-600 hover:text-primary py-2">
                  Products
                </Link>
                <Link href="/categories" className="text-gray-600 hover:text-primary py-2">
                  Categories
                </Link>
                <Link href="/about" className="text-gray-600 hover:text-primary py-2">
                  About
                </Link>
              </nav>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}