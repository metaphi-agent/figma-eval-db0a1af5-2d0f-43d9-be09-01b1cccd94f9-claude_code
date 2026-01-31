import React, { useState } from 'react';
import { Header } from '../components/blocks/Header';
import { CategoryPill } from '../components/ui/CategoryPill';
import { ProductCard } from '../components/blocks/ProductCard';
import { products, categories, brands } from '../data/sampleData';

interface SearchPageProps {
  onBack?: () => void;
  onProductClick?: (productId: string) => void;
}

export const SearchPage: React.FC<SearchPageProps> = ({
  onBack,
  onProductClick,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'category' | 'brand' | 'collection'>('category');
  const [activeCategory, setActiveCategory] = useState('all');

  const tabs = [
    { id: 'category', label: 'Category' },
    { id: 'brand', label: 'Brand' },
    { id: 'collection', label: 'Collection' },
  ];

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    product.brand.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-white pb-20">
      {/* Search Header */}
      <Header variant="search" onBack={onBack} />

      {/* Tabs */}
      <div className="px-4 py-3 border-b border-[#E8E8E8]">
        <div className="flex gap-6">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`pb-2 text-sm font-medium transition-colors relative ${
                activeTab === tab.id
                  ? 'text-[#1A1A1A]'
                  : 'text-[#808080]'
              }`}
            >
              {tab.label}
              {activeTab === tab.id && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#1A1A1A]" />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Category Pills */}
      {activeTab === 'category' && (
        <div className="px-4 py-3">
          <div className="flex flex-wrap gap-2">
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
      )}

      {/* Brands List */}
      {activeTab === 'brand' && (
        <div className="px-4 py-3">
          <div className="space-y-3">
            {brands.map((brand) => (
              <div
                key={brand.id}
                className="flex items-center gap-3 p-3 bg-[#F5F5F5] rounded-lg cursor-pointer hover:bg-[#E8E8E8] transition-colors"
              >
                <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center text-sm font-bold">
                  {brand.name.charAt(0)}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-[#1A1A1A]">{brand.name}</p>
                  <p className="text-xs text-[#808080]">{brand.products} products</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Search Results */}
      {searchQuery && (
        <div className="px-4 py-3">
          <p className="text-sm text-[#808080] mb-3">
            {filteredProducts.length} results for "{searchQuery}"
          </p>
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
      )}

      {/* Recent Searches / Trending (when no query) */}
      {!searchQuery && activeTab === 'category' && (
        <div className="px-4 py-3">
          <h3 className="text-sm font-semibold text-[#1A1A1A] mb-3">Trending searches</h3>
          <div className="flex flex-wrap gap-2">
            {['Rugs', 'Candles', 'Vases', 'Cushions', 'Lamps'].map((term) => (
              <button
                key={term}
                onClick={() => setSearchQuery(term)}
                className="px-3 py-1.5 bg-[#F5F5F5] rounded-full text-sm text-[#1A1A1A] hover:bg-[#E8E8E8] transition-colors"
              >
                {term}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchPage;
