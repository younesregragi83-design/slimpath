import React from 'react';
import type { Product } from '../types';
import ProductCard from './ProductCard';

interface FeaturedProductsProps {
  products: Product[];
}

const FeaturedProducts: React.FC<FeaturedProductsProps> = ({ products }) => {
  return (
    <section id="products" className="py-20 bg-wellness-cream">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-wellness-charcoal">Curated Tools for Your Path</h2>
          <p className="text-lg text-gray-600 mt-2">Science-backed products to support your sustainable health goals.</p>
        </div>
        {products.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-10">
            <p className="text-gray-600 text-xl">No products found.</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default FeaturedProducts;