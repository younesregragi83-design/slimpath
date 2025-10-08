import React from 'react';
import type { Product } from '../types';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden transform hover:-translate-y-2 transition-transform duration-300 flex flex-col">
      <div className="relative">
        <img className="w-full h-56 object-cover" src={product.imageUrl} alt={product.name} />
        <span className="absolute top-4 left-4 bg-wellness-green text-white text-xs font-semibold px-3 py-1 rounded-full">{product.category}</span>
      </div>
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-bold text-wellness-charcoal mb-2">{product.name}</h3>
        <p className="text-gray-600 flex-grow mb-4">{product.description}</p>
        <a 
          href={product.affiliateUrl} 
          target="_blank" 
          rel="noopener noreferrer" 
          className="mt-auto block text-center w-full bg-wellness-charcoal text-white font-semibold py-3 px-4 rounded-lg hover:bg-wellness-green transition-colors duration-300"
        >
          Learn More
        </a>
      </div>
    </div>
  );
};

export default ProductCard;