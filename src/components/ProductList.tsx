"use client"
import { useState } from "react"

import { useCart } from "@/context/CartContext"

import { ProductCard } from './ProductCard'

import { Product } from "@/types/product"

export function ProductList({ products }: { products: Product[] }) {
  const [favorites, setFavorites] = useState<string[]>([])
  const [search, setSearch] = useState("")

  const { addToCart } = useCart()

  const toggleFavorite = (id: string) => {
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]
    )
  }

  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <>
      <input 
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search products..."
        className="mb-4 p-2 border rounded w-full"
      />
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredProducts.map(p => (
          <ProductCard
            key={p.id}
            product={p}
            onAddToCart={() => addToCart(p)}
            onToggleFavorite={toggleFavorite}
            isFavorite={favorites.includes(p.id)}
          />
        ))}
      </div>

      <div className="mt-6 text-sm text-gray-700">
        <p>Favorites: {favorites.join(", ") || "None"}</p>
      </div>
    </>
  )
}
