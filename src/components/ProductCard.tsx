import Link from "next/link"

import { Product } from "@/types/product"

export function ProductCard({ 
  product, 
  onAddToCart, 
  onToggleFavorite, 
  isFavorite 
}: { 
  product: Product, 
  onAddToCart: () => void, 
  onToggleFavorite: (id: string) => void, 
  isFavorite: boolean 
}) {
  return (
    <div className="border rounded-lg p-4 shadow-sm hover:shadow-md bg-gray-200">
      <h2 className="font-semibold text-black">{product.name}</h2>
      <p className="text-sm text-gray-600 font-light">{product.description || "-"}</p>
      <p className="text-base text-gray-800 font-semibold">${product.price}</p>

      <div className="flex gap-2 mt-4">
        <button 
          onClick={onAddToCart}
          className="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          Add to Cart
        </button>
        <button 
          onClick={() => onToggleFavorite(product.id)}
          className={`px-3 py-1 rounded ${isFavorite ? "bg-red-500 text-white" : "bg-gray-300 text-black"}`}
        >
          {isFavorite ? "Unfavorite" : "Favorite"}
        </button>
        <Link 
          href={`/products/${product.id}`} 
          className="px-3 py-1 bg-gray-400 text-white rounded hover:bg-gray-500"
        >
          View Details
        </Link>
      </div>
    </div>
  )
}
