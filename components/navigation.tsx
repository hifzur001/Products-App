"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

export default function Navigation() {
  const pathname = usePathname()

  return (
    <nav className="bg-white shadow-sm border-b">
      <div className="container mx-auto px-4">
        <div className="flex space-x-8 py-4">
          <Link
            href="/"
            className={`px-4 py-2 rounded-md transition-colors ${
              pathname === "/"
                ? "bg-blue-100 text-blue-700 font-medium"
                : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
            }`}
          >
            Home
          </Link>
          <Link
            href="/products"
            className={`px-4 py-2 rounded-md transition-colors ${
              pathname.startsWith("/products")
                ? "bg-blue-100 text-blue-700 font-medium"
                : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
            }`}
          >
            Products
          </Link>
        </div>
      </div>
    </nav>
  )
}
