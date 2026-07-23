import React from 'react';
import ProductCard, { Product } from './ProductCard';

interface ProductListProps {
  products: Product[];
}

export default function ProductList({ products }: ProductListProps) {
  return (
    <section className="px-8 py-6">
      <h2 className="font-serif text-lg mb-4">Our Product</h2>
      <div className="flex gap-4 overflow-x-auto">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}