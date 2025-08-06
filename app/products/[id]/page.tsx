import Link from "next/link"
import { ArrowLeft, Star, ShoppingCart, Heart, Truck, Shield, RotateCcw } from "lucide-react"

interface Product {
  id: number
  title: string
  description: string
  category: string
  price: number
  discountPercentage: number
  rating: number
  stock: number
  tags: string[]
  brand: string
  sku: string
  weight: number
  dimensions: {
    width: number
    height: number
    depth: number
  }
  warrantyInformation: string
  shippingInformation: string
  availabilityStatus: string
  reviews: Array<{
    rating: number
    comment: string
    date: string
    reviewerName: string
    reviewerEmail: string
  }>
  returnPolicy: string
  minimumOrderQuantity: number
  meta: {
    createdAt: string
    updatedAt: string
    barcode: string
    qrCode: string
  }
  images: string[]
  thumbnail: string
}

async function getProduct(id: string): Promise<Product> {
  const res = await fetch(`https://dummyjson.com/products/${id}`, {
    cache: "no-store",
  })

  if (!res.ok) {
    throw new Error("Failed to fetch product")
  }

  return res.json()
}

export default async function ProductDetail({ params }: { params: { id: string } }) {
  const product = await getProduct(params.id)
  const discountedPrice = product.price - (product.price * product.discountPercentage) / 100

  return (
    <div className="max-w-7xl mx-auto">
      {/* Back Button */}
      <Link
        href="/products"
        className="inline-flex items-center text-blue-600 hover:text-blue-800 mb-8 bg-blue-50 px-4 py-2 rounded-lg hover:bg-blue-100 transition-colors"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back to Products
      </Link>

      <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
        <div className="grid lg:grid-cols-2 gap-12 p-8">
          {/* Product Images */}
          <div className="space-y-6">
            <div className="relative">
              <img
                src={product.thumbnail || "/placeholder.svg"}
                alt={product.title}
                className="w-full h-96 lg:h-[500px] object-cover rounded-2xl shadow-lg"
              />
              {product.discountPercentage > 0 && (
                <div className="absolute top-4 right-4">
                  <span className="bg-red-500 text-white text-sm font-bold px-3 py-2 rounded-full shadow-lg">
                    -{Math.round(product.discountPercentage)}% OFF
                  </span>
                </div>
              )}
            </div>

            {product.images && product.images.length > 1 && (
              <div className="grid grid-cols-4 gap-3">
                {product.images.slice(0, 4).map((image, index) => (
                  <img
                    key={index}
                    src={image || "/placeholder.svg"}
                    alt={`${product.title} ${index + 1}`}
                    className="w-full h-24 object-cover rounded-xl shadow-md hover:shadow-lg transition-shadow cursor-pointer"
                  />
                ))}
              </div>
            )}
          </div>

          {/* Product Details */}
          <div className="space-y-8">
            {/* Header */}
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <span className="bg-gradient-to-r from-blue-100 to-purple-100 text-blue-800 text-sm font-semibold px-4 py-2 rounded-full">
                  {product.category}
                </span>
                <span className="text-green-600 font-medium text-sm">{product.availabilityStatus}</span>
              </div>

              <h1 className="text-4xl font-bold text-gray-900 mb-4 leading-tight">{product.title}</h1>

              <div className="flex items-center space-x-4 text-gray-600 mb-4">
                <span className="font-semibold text-gray-800">Brand: {product.brand}</span>
                <span>•</span>
                <span>SKU: {product.sku}</span>
              </div>
            </div>

            {/* Rating and Stock */}
            <div className="flex items-center space-x-6 py-4 border-y border-gray-200">
              <div className="flex items-center space-x-2">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${
                        i < Math.floor(product.rating) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
                      }`}
                    />
                  ))}
                </div>
                <span className="text-lg font-semibold">{product.rating}</span>
                <span className="text-gray-500">({product.reviews?.length || 0} reviews)</span>
              </div>
              <div className="h-6 w-px bg-gray-300"></div>
              <span className="text-lg font-medium text-gray-700">{product.stock} in stock</span>
            </div>

            {/* Pricing */}
            <div className="space-y-3">
              <div className="flex items-center space-x-4">
                {product.discountPercentage > 0 ? (
                  <>
                    <span className="text-4xl font-bold text-green-600">${discountedPrice.toFixed(2)}</span>
                    <span className="text-2xl text-gray-500 line-through">${product.price}</span>
                  </>
                ) : (
                  <span className="text-4xl font-bold text-blue-600">${product.price}</span>
                )}
              </div>
              <p className="text-sm text-gray-600">Minimum order quantity: {product.minimumOrderQuantity}</p>
            </div>

            {/* Description */}
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Description</h3>
              <p className="text-gray-700 leading-relaxed text-lg">{product.description}</p>
            </div>

            {/* Product Specifications */}
            <div className="bg-gray-50 p-6 rounded-2xl">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Product Specifications</h3>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="font-medium text-gray-700">Weight:</span>
                  <span className="ml-2 text-gray-600">{product.weight}g</span>
                </div>
                <div>
                  <span className="font-medium text-gray-700">Barcode:</span>
                  <span className="ml-2 text-gray-600">{product.meta.barcode}</span>
                </div>
                <div className="col-span-2">
                  <span className="font-medium text-gray-700">Dimensions:</span>
                  <span className="ml-2 text-gray-600">
                    {product.dimensions.width} × {product.dimensions.height} × {product.dimensions.depth} cm
                  </span>
                </div>
              </div>
            </div>

            {/* Tags */}
            {product.tags && product.tags.length > 0 && (
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Tags</h3>
                <div className="flex flex-wrap gap-2">
                  {product.tags.map((tag, index) => (
                    <span key={index} className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex space-x-4">
              <button className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 px-8 rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all duration-300 font-semibold text-lg shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center justify-center space-x-2">
                <ShoppingCart className="w-5 h-5" />
                <span>Add to Cart</span>
              </button>
              <button className="px-6 py-4 border-2 border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 hover:border-gray-400 transition-all duration-300 flex items-center justify-center">
                <Heart className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Additional Information */}
        <div className="border-t border-gray-200 p-8">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            {/* Shipping Info */}
            <div className="flex items-start space-x-4 p-6 bg-blue-50 rounded-2xl">
              <Truck className="w-8 h-8 text-blue-600 mt-1" />
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Shipping</h4>
                <p className="text-gray-600 text-sm">{product.shippingInformation}</p>
              </div>
            </div>

            {/* Warranty */}
            <div className="flex items-start space-x-4 p-6 bg-green-50 rounded-2xl">
              <Shield className="w-8 h-8 text-green-600 mt-1" />
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Warranty</h4>
                <p className="text-gray-600 text-sm">{product.warrantyInformation}</p>
              </div>
            </div>

            {/* Returns */}
            <div className="flex items-start space-x-4 p-6 bg-purple-50 rounded-2xl">
              <RotateCcw className="w-8 h-8 text-purple-600 mt-1" />
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Returns</h4>
                <p className="text-gray-600 text-sm">{product.returnPolicy}</p>
              </div>
            </div>
          </div>

          {/* Product Metadata */}
          <div className="bg-gray-50 p-6 rounded-2xl mb-8">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Product Information</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="font-medium text-gray-700">Created:</span>
                  <span className="text-gray-600">{new Date(product.meta.createdAt).toLocaleDateString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium text-gray-700">Last Updated:</span>
                  <span className="text-gray-600">{new Date(product.meta.updatedAt).toLocaleDateString()}</span>
                </div>
              </div>
              <div className="flex items-center justify-center">
                <div className="text-center">
                  <img
                    src={product.meta.qrCode || "/placeholder.svg"}
                    alt="QR Code"
                    className="w-24 h-24 mx-auto mb-2"
                  />
                  <p className="text-sm text-gray-600">Scan QR Code</p>
                </div>
              </div>
            </div>
          </div>

          {/* Reviews Section */}
          {product.reviews && product.reviews.length > 0 && (
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Customer Reviews</h3>
              <div className="grid md:grid-cols-2 gap-6">
                {product.reviews.map((review, index) => (
                  <div key={index} className="bg-gray-50 p-6 rounded-2xl">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-2">
                        <div className="flex">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`w-4 h-4 ${
                                i < review.rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
                              }`}
                            />
                          ))}
                        </div>
                        <span className="font-semibold text-gray-900">{review.reviewerName}</span>
                      </div>
                      <span className="text-sm text-gray-500">{new Date(review.date).toLocaleDateString()}</span>
                    </div>
                    <p className="text-gray-700 leading-relaxed">{review.comment}</p>
                    <p className="text-xs text-gray-500 mt-2">{review.reviewerEmail}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
