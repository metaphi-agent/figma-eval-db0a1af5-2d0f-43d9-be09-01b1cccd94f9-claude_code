import React, { useState } from 'react';
import { Header } from '../components/blocks/Header';
import { ProductCard, Product } from '../components/blocks/ProductCard';
import { Button } from '../components/ui/Button';
import { PlusIcon } from '../components/ui/Icons';
import { products, collections } from '../data/sampleData';

interface FavouritesPageProps {
  onBack?: () => void;
  onProductClick?: (productId: string) => void;
}

export const FavouritesPage: React.FC<FavouritesPageProps> = ({
  onBack,
  onProductClick,
}) => {
  const [activeTab, setActiveTab] = useState<'all' | 'my-collections' | 'favourite-collections'>('all');
  const [wishlistedProducts, setWishlistedProducts] = useState<Product[]>(products.slice(0, 5));

  const tabs = [
    { id: 'all', label: 'All' },
    { id: 'my-collections', label: 'My collections' },
    { id: 'favourite-collections', label: 'Favourite collections' },
  ];

  const handleWishlistToggle = (productId: string) => {
    setWishlistedProducts(prev =>
      prev.filter(p => p.id !== productId)
    );
  };

  return (
    <div className="min-h-screen bg-white pb-20">
      {/* Header */}
      <div className="sticky top-0 bg-white z-40 px-4 py-3 border-b border-[#E8E8E8]">
        <div className="flex items-center justify-between">
          <h1 className="text-lg font-semibold text-[#1A1A1A]">Collections</h1>
          <Button variant="primary" size="sm">
            <PlusIcon size={16} className="mr-1" />
            Create new
          </Button>
        </div>
      </div>

      {/* Tabs */}
      <div className="px-4 py-3 border-b border-[#E8E8E8] overflow-x-auto hide-scrollbar">
        <div className="flex gap-2 min-w-max">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                activeTab === tab.id
                  ? 'bg-[#1A1A1A] text-white'
                  : 'bg-[#F5F5F5] text-[#1A1A1A]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      {activeTab === 'all' && (
        <div className="p-4">
          {wishlistedProducts.length > 0 ? (
            <div className="grid grid-cols-2 gap-4">
              {wishlistedProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={{ ...product, isWishlisted: true }}
                  onClick={onProductClick}
                  onWishlistToggle={handleWishlistToggle}
                />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-20">
              <div className="w-16 h-16 bg-[#F5F5F5] rounded-full flex items-center justify-center mb-4">
                <span className="text-2xl">💔</span>
              </div>
              <h3 className="text-lg font-semibold text-[#1A1A1A] mb-2">No favourites yet</h3>
              <p className="text-sm text-[#808080] text-center max-w-[240px]">
                Save products you love to easily find them later
              </p>
            </div>
          )}
        </div>
      )}

      {activeTab === 'my-collections' && (
        <div className="p-4">
          <div className="space-y-4">
            {collections.map((collection) => (
              <div
                key={collection.id}
                className="relative h-48 rounded-xl overflow-hidden cursor-pointer"
              >
                <img
                  src={collection.image}
                  alt={collection.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute top-3 left-3 flex gap-2">
                  <button className="w-8 h-8 bg-white/90 rounded-full flex items-center justify-center">
                    <span className="text-xs">←</span>
                  </button>
                </div>
                <div className="absolute bottom-4 left-4 text-white">
                  <h3 className="text-lg font-semibold">{collection.name}</h3>
                  <p className="text-sm opacity-80">{collection.author} | {collection.productCount} products</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'favourite-collections' && (
        <div className="flex flex-col items-center justify-center py-20 px-4">
          <div className="w-16 h-16 bg-[#F5F5F5] rounded-full flex items-center justify-center mb-4">
            <span className="text-2xl">📁</span>
          </div>
          <h3 className="text-lg font-semibold text-[#1A1A1A] mb-2">No saved collections</h3>
          <p className="text-sm text-[#808080] text-center max-w-[240px]">
            Save collections from other creators to get inspired
          </p>
        </div>
      )}
    </div>
  );
};

export default FavouritesPage;
