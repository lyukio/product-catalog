import { notFound } from 'next/navigation'

import { getProductById } from '@/lib/products'

type ProductDetailProps = {
  params: {
    id: string
  }
}

export default async function ProductDetail({ params }: ProductDetailProps) {
  const product = await getProductById(params.id)

  if (!product) {
    notFound()
  }

  return (
    <div>
      <h1 className="text-3xl font-bold">{product.name}</h1>
      <p className="mt-2">{product.description}</p>
      <p className="mt-4 font-semibold">${product.price}</p>
    </div>
  )
}
