"use client"
import { ProductList } from '@/components/ProductList'

import { useProducts } from './hooks';

export default function ProductsPage() {
  const { products, isLoading, error } = useProducts();

  if (isLoading) return <p>Carregando...</p>;
  if (error) return <p>Erro: {error}</p>;

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Products</h1>
      <ProductList products={products} />
    </div>
  )
}
