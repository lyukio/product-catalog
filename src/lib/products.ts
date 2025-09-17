import { Product } from "@/types/product"

const mockProducts: Product[] = [
  { id: "1", name: 'Keyboard', description: 'Mechanical keyboard', price: 99 },
  { id: "2", name: 'Mouse', description: 'Wireless mouse', price: 49 },
  { id: "3", name: 'Monitor', description: '24-inch display', price: 199 },
]

export async function getProducts(): Promise<Product[]> {
  const res = await fetch("http://localhost:3000/api/products", {
    cache: "no-store", // garante dados sempre atualizados no ambiente local
  });

  if (!res.ok) {
    throw new Error("Erro ao carregar produtos");
  }
  
  return res.json();
}

export async function getProductById(id: string): Promise<Product | undefined> {
  return mockProducts.find(p => p.id === id)
}
