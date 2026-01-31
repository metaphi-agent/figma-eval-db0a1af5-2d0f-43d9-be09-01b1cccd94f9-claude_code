import React, { useState } from 'react';
import { Header } from '../components/blocks/Header';
import { ProductCard } from '../components/blocks/ProductCard';
import { CategoryPill } from '../components/ui/CategoryPill';
import { products, categories } from '../data/sampleData';

interface HomePageProps {
  onProductClick?: (productId: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onProductClick }) => {
  const [activeTab, setActiveTab] = useState('shop');
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredProducts = activeCategory === 'all'
    ? products
    : products.filter((p) => p.brand.toLowerCase().includes(activeCategory));

  return (
    <div className="min-h-screen bg-white pb-20">
      <Header
        variant="home"
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />

      {/* Categories */}
      <div className="px-4 py-3 border-b border-[#E8E8E8]">
        <div className="flex gap-2 overflow-x-auto hide-scrollbar">
          {categories.map((category) => (
            <CategoryPill
              key={category.id}
              label={category.label}
              active={activeCategory === category.id}
              onClick={() => setActiveCategory(category.id)}
            />
          ))}
        </div>
      </div>

      {/* Content */}
      {activeTab === 'shop' ? (
        <div className="p-4">
          {/* Product Grid */}
          <div className="grid grid-cols-2 gap-4">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onClick={onProductClick}
              />
            ))}
          </div>
        </div>
      ) : (
        <div className="p-4">
          {/* Inspiration Tab - Collections/Ideas */}
          <div className="space-y-6">
            {/* Featured Collection */}
            <section>
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-lg font-semibold text-[#1A1A1A]">Collections you might like</h2>
              </div>
              <div className="space-y-4">
                <div className="relative h-48 rounded-xl overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800&h=400&fit=crop"
                    alt="Bar inspiration"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-4 left-4 text-white">
                    <h3 className="text-lg font-semibold">Bar inspiration</h3>
                    <p className="text-sm opacity-80">By me | 3 products</p>
                  </div>
                </div>
                <div className="relative h-48 rounded-xl overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1612198188060-c7c2a3b66eae?w=800&h=400&fit=crop"
                    alt="Vases we love"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-4 left-4 text-white">
                    <h3 className="text-lg font-semibold">Vases we love</h3>
                    <p className="text-sm opacity-80">Oker | 4 products</p>
                  </div>
                </div>
              </div>
            </section>

            {/* Recommended Products */}
            <section>
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-lg font-semibold text-[#1A1A1A]">Recommended for you</h2>
              </div>
              <div className="flex gap-3 overflow-x-auto hide-scrollbar pb-2">
                {products.slice(0, 4).map((product) => (
                  <div key={product.id} className="w-36 flex-shrink-0">
                    <ProductCard
                      product={product}
                      onClick={onProductClick}
                    />
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      )}
    </div>
  );
};

export default HomePage;
