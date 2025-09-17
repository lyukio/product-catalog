import { Navbar } from '@/components/Navbar'
import { CartProvider } from "@/context/CartContext";

import './globals.css'

export const metadata = {
  title: 'Product Catalog',
  description: 'Simple product catalog built with Next.js',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900">
        <CartProvider>
          <Navbar />
          <main className="p-6">{children}</main>
        </CartProvider>
      </body>
    </html>
  )
}
