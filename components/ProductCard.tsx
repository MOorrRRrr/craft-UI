import React from 'react';

export interface Product {
  id: string;
  name: string;
  imageUrl: string;
}

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <div className="flex-shrink-0 w-40">
      <div
        className="h-28 bg-[#c8bd7f] rounded-md bg-cover bg-center mb-2"
        style={{ backgroundImage: `url(${product.imageUrl})` }}
        role="img"
        aria-label={product.name}
      />
      <p className="text-sm font-medium">{product.name}</p>
      <button className="text-xs underline">Learn more &gt;</button>
    </div>
  );
}