"use client"
import Link from "next/link";

import { useCart } from "@/context/CartContext";

export function Navbar() {
  const { cart } = useCart();
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <nav className="flex justify-between items-center px-6 py-4 bg-gray-800 text-white">
      <h1 className="text-xl font-bold">Product Catalog</h1>

      <ul className="flex gap-4">
        <li>
          <Link href="/" className="hover:text-blue-400">
            Home
          </Link>
        </li>
        <li>
          <Link href="/products" className="hover:text-blue-400">
            Products
          </Link>
        </li>
        <li>
          <Link href="/about" className="hover:text-blue-400">
            About
          </Link>
        </li>
        <li>
          <Link href="/cart" className="hover:text-blue-400">
            🛒 Cart ({totalItems})
          </Link>
        </li>
      </ul>
    </nav>
  )
}
