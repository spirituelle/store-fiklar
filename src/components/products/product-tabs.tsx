"use client"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent } from "@/components/ui/card"
import { Star, Truck, CreditCard, Shield, RotateCcw } from "lucide-react"
import type { Delivery, Product } from "@/lib/types"
import { useSetting } from "@/providers/setting-provider"
import { useState } from "react"
import QnATab from "./product-tab/qna-tab"

interface ProductTabsProps {
  product: Product
}

export function ProductTabs({ product }: ProductTabsProps) {
  const [selectedDelivery, setSelectedDelivery] = useState<Delivery>({} as Delivery)
  const {settingData} = useSetting()
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "MAD",
    }).format(price)
  }
  const handleDelivery = (delivery: Delivery) => {
    setSelectedDelivery(delivery)
  }

  return (
    <Tabs defaultValue="description" className="w-full">
      <TabsList className="grid w-full grid-cols-4">
        <TabsTrigger value="description">Description</TabsTrigger>
        <TabsTrigger value="qanda">Question Réponse </TabsTrigger>
        <TabsTrigger value="reviews">Reviews ({product.reviews_count})</TabsTrigger>
        <TabsTrigger value="shipping">Shipping & Returns</TabsTrigger>
      </TabsList>

      {/* Description Tab */}
      <TabsContent value="description" className="mt-6">
        <Card>
          <CardContent className="p-6">
            <div className="prose max-w-none">
              {product.description ? (
                <div dangerouslySetInnerHTML={{ __html: product.description }} />
              ) : (
                <div>
                  <h3 className="text-lg font-semibold mb-4">Product Description</h3>
                  <p className="text-gray-700 leading-relaxed mb-4">{product.description}</p>

                  <h4 className="font-semibold mb-2">Key Features:</h4>
                  <ul className="list-disc list-inside space-y-1 text-gray-700">
                    <li>High-quality materials and construction</li>
                    <li>Designed for durability and performance</li>
                    <li>Easy to use and maintain</li>
                    <li>Backed by manufacturer warranty</li>
                  </ul>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </TabsContent>

      {/* Specifications Tab */}
      <TabsContent value="qanda" className="mt-6">
        <Card>
          <CardContent className="p-6">
            <h3 className="text-lg font-semibold mb-4">Questions Réponse</h3>

            <QnATab product={product} />
            
          </CardContent>
        </Card>
      </TabsContent>

      {/* Reviews Tab */}
      <TabsContent value="reviews" className="mt-6">
        <Card>
          <CardContent className="p-6">
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-4">Customer Reviews</h3>

              {/* Rating Summary */}
              <div className="flex items-center gap-4 mb-6 p-4 bg-gray-50 rounded-lg">
                <div className="text-center">
                  <div className="text-3xl font-bold">{product.rating}</div>
                  <div className="flex items-center justify-center mb-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${
                          i < Math.floor(product.rating) ? "text-yellow-400 fill-current" : "text-gray-300"
                        }`}
                      />
                    ))}
                  </div>
                  <div className="text-sm text-gray-600">{product.reviews_count} reviews</div>
                </div>

                <div className="flex-1">
                  {[5, 4, 3, 2, 1].map((rating) => (
                    <div key={rating} className="flex items-center gap-2 mb-1">
                      <span className="text-sm w-3">{rating}</span>
                      <Star className="h-3 w-3 text-yellow-400 fill-current" />
                      <div className="flex-1 bg-gray-200 rounded-full h-2">
                        <div className="bg-yellow-400 h-2 rounded-full" style={{ width: `${Math.random() * 100}%` }} />
                      </div>
                      <span className="text-sm text-gray-600 w-8">{Math.floor(Math.random() * 50)}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sample Reviews */}
            {product.reviews ? (
              <div className="space-y-6">
                {product.reviews.map((review: any, index: number) => (
                  <div key={index} className="border-b border-gray-100 pb-6 last:border-b-0">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="flex items-center">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={`h-4 w-4 ${
                              i < review.rating ? "text-yellow-400 fill-current" : "text-gray-300"
                            }`}
                          />
                        ))}
                      </div>
                      <span className="font-medium">{review.user_name}</span>
                      <span className="text-sm text-gray-500">{review.created_at}</span>
                    </div>
                    <p className="text-gray-700">{review.comment}</p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-gray-500">No reviews yet. Be the first to review this product!</div>
            )}
          </CardContent>
        </Card>
      </TabsContent>

      {/* Shipping & Returns Tab */}
      <TabsContent value="shipping" className="mt-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Shipping Information */}
          <Card>
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <Truck className="h-5 w-5" />
                Shipping Information
              </h3>
              <div className="flex gap-4">
                {
                settingData.deliveries?.map((delivery, index) => (
                  delivery.status &&
                  <div key={delivery.title}
                    className={`rounded-md border-1 cursor-pointer flex flex-col px-6 py-4 ${selectedDelivery.title === delivery.title ? "border-sky-300": "border-gray"}  `} 
                    onClick={ () => handleDelivery(delivery)} >
                    <h4 className="font-semibold text-md"> {delivery.title} </h4>
                    <p className="text-gray-500 text-sm"> {delivery.description} </p>
                  </div>
                ))
              }
              </div>
            </CardContent>
          </Card>

          {/* Returns & Warranty */}
          <Card>
            <CardContent className="p-6">
              {  Array.isArray(selectedDelivery.meta_data) &&
                selectedDelivery.meta_data?.map((option)=> (
                  <div key={option.label} className="space-y-4">
                    <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      <div>
                        <div className="font-medium text-blue-800"> {option.label} </div>
                        <div className="text-sm text-blue-600">{option.value}</div>
                      </div>
                    </div>
                  </div>
                ))
              }
            </CardContent>
          </Card>
        </div>

        {/* Payment Methods */}
        <Card className="mt-6">
          <CardContent className="p-6">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <CreditCard className="h-5 w-5" />
              Payment Methods
            </h3>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              { Array.isArray(settingData.payment_methods) &&
              settingData.payment_methods.map((method) => (
                <div key={method.name} className="flex items-center justify-center p-3 border rounded-lg">
                  <span className="text-sm font-medium">{method.title}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  )
}
