
/* eslint-disable @typescript-eslint/no-unused-expressions */

"use client"

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react"
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { cartApi, cartResData } from "@/lib/api/cart"
// import { wishlistApi } from "@/lib/api/wishlist"
import type { CartItem, Product, Variation, WishlistItem } from "@/lib/types"
import { toast } from "sonner"
// import { localCartUtils } from "@/lib/utils/local-cart"
import { useAuth } from "./auth-provider"

interface CartContextType {
  cartProducts: CartItem[]
  wishlist: WishlistItem[]
  isCartLoading: boolean
  AddCartLoading: boolean
  replaceCartLoader: boolean
  addToCart: (product: Product, quantity: number, variationId?: number | null) => Promise<cartResData> | string
  // removeFromCart: (itemId: number) => Promise<void>
  updateCartQuantity: (  item: CartItem, quantity: number) => Promise<cartResData> | string
  cartTotal: number
  // cartCount: number
  setCartProductsDispatch: (cartProducts: CartItem[]) => void
  setWishlistDispatch: (cartProducts: number) => void
  setCartTotalDispatch: (total: number) => void
  removeCart: ( cartItem: CartItem) => void
  getTotal: ( value: CartItem[]) => number
}

const CartContext = createContext<CartContextType | null>(null)

export function useCart() {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error("useCart must be used within CartProvider")
  }
  return context
}

export function CartProvider({ children }: { children: React.ReactNode }) {
    let isCookie = null;
     if (typeof window !== "undefined") {
      isCookie = localStorage.getItem("uat")
    }
    const [cartProducts, setCartProducts] = useState<CartItem[]>([] as CartItem[] );
    const [wishlist, setWishlist] = useState<WishlistItem[]>([] as WishlistItem[] );
    const [hasInitialized, setHasInitialized] = useState(false)
    const [cartTotal, setCartTotal] = useState(0);
    const queryClient = useQueryClient()
    const [isSyncing, setIsSyncing] = useState(false)
    // const [localCartCount, setLocalCartCount] = useState(0)
  const { isAuthenticated, user } = useAuth()

  
      // Update local cart count when component mounts and when local storage changes
  useEffect(() => {
    // const updateLocalCartCount = () => {
    //   setLocalCartCount(localCartUtils.getLocalCartCount())
    // }

    // updateLocalCartCount()
    setHasInitialized(true)

    // Listen for storage changes (in case user has multiple tabs)
    // const handleStorageChange = (e: StorageEvent) => {
    //   if (e.key === "fiklar_cart") {
    //     updateLocalCartCount()
    //   }
    // }

    // window.addEventListener("storage", handleStorageChange)
    // return () => window.removeEventListener("storage", handleStorageChange)
  }, [])

  // Setting data to localstroage when UAT is not there
  const storeInLocalStorage = () => {
    setCartTotal(total);
    localStorage.setItem('fiklar_cart', JSON.stringify({ items: cartProducts, total: total }));
  };

  const setCartProductsDispatch = (cartProducts: CartItem[]) => {
    setCartProducts(cartProducts)
  }
  const setWishlistDispatch = (wishlist: number) => {
    setWishlist( old =>  [...old, {id: wishlist} as WishlistItem])
  }
  const setCartTotalDispatch = (total: number) => {
    setCartTotal(total)
  }
  
  // Total Function for child components
  const getTotal = (value: CartItem[]) => {
    return value?.reduce((prev, curr) => {
      return prev + Number(curr.sub_total);
    }, 0);
  };

 
  
  // Fetch cart data
  const { data: cart, isLoading: isCartLoading} = useQuery({
    queryKey: ["cart"],
    queryFn: cartApi.getCart,
    enabled: isAuthenticated && hasInitialized,
    // refetchInterval: false
  })

  // Cart mutations
  const { data: addData , mutateAsync: addToCartMutation, isPending: AddCartLoading} = useMutation({
    mutationFn: ({  product_id, quantity = 1, variation_id }: {product_id: number; quantity: number, variation_id: number | null }) =>
      cartApi.addToCart(product_id, quantity, variation_id ),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cart"] })
    },
  })

  const {mutateAsync: removeFromCartMutation, isPending: deleteCartLoader} = useMutation({
    mutationFn: (id: number) => cartApi.removeFromCart(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cart"] })
    },
  })

  const {mutateAsync: updateCartMutation, isPending: replaceCartLoader} = useMutation({
    mutationFn: ({ itemId, quantity, product_id, variation_id }: {  itemId: number, quantity: number, product_id: number, variation_id: number | null }) =>
      cartApi.updateCartItem(itemId, product_id, variation_id, quantity ),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cart"] })
    },
  })


   // Sync local cart with database when user logs in
  const syncCartMutation = useMutation({
    mutationFn: (localCartItems: CartItem[]) => cartApi.syncCart(localCartItems),
    onSuccess: (syncedCart) => {
      // Update cart query data with synced cart
      queryClient.setQueryData(["cart"], syncedCart)
      // Clear local cart after successful sync
      localStorage.setItem('fiklar_cart', JSON.stringify({ items: [], total: 0 }));
      // setLocalCartCount(0)
      setIsSyncing(false)
    },
    onError: (error) => {
      console.error("Failed to sync cart:", error)
      setIsSyncing(false)
    },
  })

    // Getting total
  const total = useMemo(() => {
    return cartProducts?.reduce((prev, curr) => {
      return prev + Number(curr.sub_total);
    }, 0);
  }, [isCartLoading, cartProducts, deleteCartLoader]);

  
   // Setting CartAPI data to state and LocalStorage
  useEffect(() => {

    if (isAuthenticated) {
      if (cart) {
        setCartProducts(cart?.items);
        setCartTotal(cart?.total);
      }
    } else {
      const isCartAvaliable = JSON.parse(localStorage.getItem('fiklar_cart') ?? "{}");
      if (isCartAvaliable?.items?.length > 0) {
        setCartProducts(isCartAvaliable?.items);
        setCartTotal(isCartAvaliable?.total);
      }
    }
  }, [cart]);
  // console.log(cart)
    // Adding data in localstorage when not Login
  useEffect(() => {
    if (!isAuthenticated) {
      storeInLocalStorage();
    }
  }, [cartProducts]);

   // Sync cart when user becomes authenticated
  useEffect(() => {
    if (isAuthenticated && user && hasInitialized && !isSyncing) {
      if (cartProducts?.length > 0) {
        setIsSyncing(true)
        syncCartMutation.mutate(cartProducts)
      }
    }
  }, [isAuthenticated, user, hasInitialized])

  const addToCart = ( product: Product,  quantity: number = 1 , variationId?: number | null ) =>{
    // check if product already exist 
    let clonedVariationId = product.type === "classified" ? variationId ?? product.variations[0].id : null;
      if(isAuthenticated){
      return addToCartMutation({product_id: product.id, quantity, variation_id: clonedVariationId ?? null });
    }
    const elementIndex = cartProducts?.findIndex((cartProduct) => cartProduct.product_id == product.id && cartProduct.variation_id == clonedVariationId);
    const selectedVariant = product.type === "classified" ? product.variations.find((variant) => variant.id === clonedVariationId) : null
    if(elementIndex != -1) {
      const newQuantity = cartProducts ? quantity + cartProducts[elementIndex].quantity : 0;
      return updateCartQuantity( cartProducts ? cartProducts[elementIndex] : {} as CartItem , newQuantity );
    }
  
    const params = {
      product,
      product_id: product?.id,
      price: product.sale_price,
      variation_id: clonedVariationId ?? null ,
      variation: selectedVariant ?? null,
      quantity,
      type: product.type,
      sub_total: product.sale_price,
    };
    setCartProducts((prev) => [...prev, params])

    return "saved to local storage"
  }
  const updateCartQuantity = ( item: CartItem, newQuantity: number ) => {
    if(!item || !item.product) return "No item sent"
     if(isAuthenticated){
      if(!item.id) return "no Product found"
      return updateCartMutation({ itemId: item.id, quantity: newQuantity, product_id: item.product_id, variation_id: item.variation_id ?? null });
    }
    if(item.type === "classified"){
      const itemIndex = cartProducts?.findIndex((cartProduct) => cartProduct.product_id === item.product_id && cartProduct.variation_id === item.variation_id );
      if( itemIndex === -1) return "can't find this variation"
      if( newQuantity > (item.variation?.quantity ? item.variation.quantity : item.product.quantity )){
        toast( `You can not add more items than available. In stock ${ item.product.stock} items.`, {classNames:{toast:  "error"}});
          return `You can not add more items than available. In stock ${ item.product.stock} items.`;
      }
      let clonedProductCart = [...cartProducts]
      clonedProductCart[itemIndex] = {...item, quantity: newQuantity}

      setCartProducts(clonedProductCart)
      return "saved in local storage"

    }
    const itemIndex = cartProducts?.findIndex((cartProduct) => cartProduct.product_id === item.product_id)

    if( newQuantity > item.product.stock ){
       toast( `You can not add more items than available. In stock ${ item.product.stock} items.`, {classNames:{toast:  "error"}});
        return `You can not add more items than available. In stock ${ item.product.stock} items.`;
    }
   
    let clonedProductCart = [...cartProducts]
    clonedProductCart[itemIndex] = {...item, quantity: newQuantity}

    setCartProducts(clonedProductCart)
    return "saved in local storage"
  }
   // Remove and Delete cart data from API and State
  const removeCart = ( cartItem: CartItem ) => {
     if (isAuthenticated && cartItem.id) {
      return removeFromCartMutation(cartItem.id);
    }
    if(cartItem.type === "classified"){
      let clonedItems = [...cartProducts]
      const itemIndex = cartProducts?.findIndex((item) =>  item.product_id === cartItem.product_id && item.variation_id === cartItem.variation_id  );
      clonedItems.splice(itemIndex, 1)

        // const updatedCart = cartProducts?.filter((item) => item.product_id !== cartItem.product_id && item.variation_id !== cartItem.variation_id );
        return setCartProducts(clonedItems);

    }
    const updatedCart = cartProducts?.filter((item) => item.product_id !== cartItem.product_id );
    setCartProducts(updatedCart);
   
  };


  // Calculate totals
  // const cartCount = cart?.data?.items.reduce((count, item) => count + item.quantity, 0)

  const value: CartContextType = {
    cartProducts, 
    wishlist,
    addToCart,
    setCartProductsDispatch, 
    cartTotal, 
    setCartTotalDispatch, 
    removeCart, 
    getTotal, 
    // cartCount,
    AddCartLoading, 
    replaceCartLoader, 
    isCartLoading,
    // removeFromCart: removeFromCartMutation,
    updateCartQuantity,
    setWishlistDispatch
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
