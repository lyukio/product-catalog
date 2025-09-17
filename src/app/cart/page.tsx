"use client"
import { useCart } from "@/context/CartContext"

export default function CartPage() {
  const { cart, removeFromCart } = useCart()

  if (cart.length === 0) {
    return <p className="p-6">Seu carrinho está vazio 🛒</p>
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Seu Carrinho</h1>
      <ul className="space-y-3">
        {cart.map(item => (
          <li key={item.id} className="flex justify-between items-center border p-3 rounded">
            <div>
              <p className="font-semibold">{item.name}</p>
              <p className="text-sm text-gray-600">${item.price} x {item.quantity}</p>
            </div>
            <button 
              onClick={() => removeFromCart(item.id)} 
              className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
            >
              Remover
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
