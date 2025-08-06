export default function Home() {
  const demoData = [
    {
      id: 1,
      title: "Welcome to Our Store",
      description: "Discover amazing products at great prices. Browse through our collection of high-quality items.",
      image: "/placeholder.svg?height=300&width=400",
    },
    {
      id: 2,
      title: "Featured Categories",
      description: "Explore our wide range of categories including electronics, fashion, home & garden, and more.",
      image: "/placeholder.svg?height=300&width=400",
    },
    {
      id: 3,
      title: "Customer Satisfaction",
      description:
        "We pride ourselves on excellent customer service and fast shipping. Your satisfaction is our priority.",
      image: "/placeholder.svg?height=300&width=400",
    },
  ]

  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <div className="text-center bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 text-white py-20 rounded-3xl shadow-2xl">
        <h1 className="text-6xl font-bold mb-6 bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent">
          Welcome to Products Store
        </h1>
        <p className="text-2xl opacity-90 max-w-3xl mx-auto leading-relaxed">
          Your one-stop destination for quality products and exceptional service
        </p>
        <div className="mt-8">
          <button className="bg-white text-blue-600 px-8 py-4 rounded-2xl font-semibold text-lg hover:bg-blue-50 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105">
            Explore Products
          </button>
        </div>
      </div>

     
    </div>
  )
}
