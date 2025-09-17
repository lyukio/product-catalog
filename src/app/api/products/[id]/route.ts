import { NextRequest, NextResponse } from 'next/server';

import { products } from '@/data/products';

interface Params {
  id: string;
}

export async function GET(req: NextRequest, { params }: { params: Params }) {
  const product = products.find(p => p.id === params.id);

  if (!product) {
    return NextResponse.json({ error: 'Produto não encontrado' }, { status: 404 });
  }

  return NextResponse.json(product);
}
