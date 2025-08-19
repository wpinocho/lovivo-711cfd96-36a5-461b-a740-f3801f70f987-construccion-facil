import React from 'react';
import { Star } from 'lucide-react';
import { products } from '../data/products';
import ProductCard from './ProductCard';
import { Product } from '../types/product';

interface FeaturedProductsProps {
  onProductClick: (product: Product) => void;
}

const FeaturedProducts: React.FC<FeaturedProductsProps> = ({ onProductClick }) => {
  const featuredProducts = products.filter(product => product.featured);

  return (
    <section className="py-12 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Star className="h-6 w-6 text-yellow-500" />
            <h2 className="text-3xl font-bold text-gray-900">Productos Destacados</h2>
            <Star className="h-6 w-6 text-yellow-500" />
          </div>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Descubre nuestros productos más populares y de mejor calidad para tu proyecto de construcción
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onProductClick={onProductClick}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;