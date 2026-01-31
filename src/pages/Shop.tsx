import React, { useState } from 'react';
import { Header, ProductCard, Button } from '../components';

const MOCK_PRODUCTS = [
  {
    id: '1',
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400',
    title: 'Modern Sofa Set with Cushions',
    brand: 'Oker Living',
    price: 45000,
    originalPrice: 52000,
    onSale: true
  },
  {
    id: '2',
    image: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=400',
    title: 'Handcrafted Ceramic Vase',
    brand: 'Artisan Co',
    price: 2500
  },
  {
    id: '3',
    image: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=400',
    title: 'Solid Wood Coffee Table',
    brand: 'Timber Craft',
    price: 18000,
    originalPrice: 22000,
    onSale: true
  },
  {
    id: '4',
    image: 'https://images.unsplash.com/photo-1538688525198-9b88f6f53126?w=400',
    title: 'Designer Throw Pillows Set of 4',
    brand: 'Comfort Zone',
    price: 3200
  },
  {
    id: '5',
    image: 'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=400',
    title: 'Contemporary Floor Lamp',
    brand: 'Lumina',
    price: 8500
  },
  {
    id: '6',
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=400',
    title: 'Abstract Wall Art Print',
    brand: 'Gallery',
    price: 4500
  },
  {
    id: '7',
    image: 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?w=400',
    title: 'Decorative Table Runner',
    brand: 'Textile House',
    price: 1800
  },
  {
    id: '8',
    image: 'https://images.unsplash.com/photo-1615529182904-14819c35db37?w=400',
    title: 'Woven Storage Basket',
    brand: 'Craft & Co',
    price: 2200
  }
];

export function Shop({ onProductClick }: { onProductClick?: (id: string) => void }) {
  const [showFilters, setShowFilters] = useState(false);
  const [showSort, setShowSort] = useState(false);

  return (
    <div className="min-h-screen bg-white-pure pb-20">
      {/* Header with category and count */}
      <div className="sticky top-0 bg-white-pure border-b border-charcoal-10 px-4 py-3 z-40">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button className="w-6 h-6 flex items-center justify-center">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M15 18l-6-6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            <h1 className="text-base font-semibold text-charcoal-500">Tableware</h1>
          </div>
          <span className="text-sm text-charcoal-100">{MOCK_PRODUCTS.length} items</span>
        </div>
      </div>

      {/* Filter Bar with pill buttons */}
      <div className="sticky top-[56px] bg-white-pure px-4 py-3 z-30">
        <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide">
          <button
            onClick={() => setShowSort(!showSort)}
            className="flex items-center gap-2 px-4 py-2 bg-white-off rounded-full text-sm font-semibold text-charcoal-500 whitespace-nowrap transition-colors hover:bg-charcoal-10"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M3 6h18M7 12h10M11 18h2" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
            Sort
          </button>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2 px-4 py-2 bg-white-off rounded-full text-sm font-semibold text-charcoal-500 whitespace-nowrap transition-colors hover:bg-charcoal-10"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Filter
          </button>
          <button className="px-4 py-2 bg-white-off rounded-full text-sm font-semibold text-charcoal-500 whitespace-nowrap transition-colors hover:bg-charcoal-10">
            Colour
          </button>
          <button className="px-4 py-2 bg-white-off rounded-full text-sm font-semibold text-charcoal-500 whitespace-nowrap transition-colors hover:bg-charcoal-10">
            Price
          </button>
        </div>
      </div>

      {/* Product Grid */}
      <div className="px-4 py-6">
        <div className="grid grid-cols-2 gap-4 mb-6">
          {MOCK_PRODUCTS.map((product) => (
            <ProductCard
              key={product.id}
              {...product}
              onClick={() => onProductClick?.(product.id)}
            />
          ))}
        </div>

        {/* Collections You Might Like */}
        <div className="mt-8 bg-gradient-to-b from-white-off to-accent-blush rounded-2xl p-6">
          <h3 className="text-base font-semibold text-charcoal-500 mb-4">
            Collections you might like
          </h3>
          <div className="flex gap-4 overflow-x-auto scrollbar-hide">
            {['Vases we love', 'The essentials', 'Trending now'].map((collection, index) => (
              <div
                key={collection}
                className="flex-shrink-0 w-40 h-40 bg-white-pure rounded-xl overflow-hidden"
              >
                <div className="w-full h-full flex items-center justify-center text-xs text-charcoal-50">
                  {collection}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Filter Modal */}
      {showFilters && (
        <div className="fixed inset-0 bg-charcoal-500/50 z-50" onClick={() => setShowFilters(false)}>
          <div
            className="absolute bottom-0 left-0 right-0 bg-white-pure rounded-t-2xl p-6 max-h-[80vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-charcoal-500">Filters</h3>
              <button
                onClick={() => setShowFilters(false)}
                className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-charcoal-10"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <line x1="18" y1="6" x2="6" y2="18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                  <line x1="6" y1="6" x2="18" y2="18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                </svg>
              </button>
            </div>

            <div className="space-y-6">
              <div>
                <h4 className="text-sm font-semibold text-charcoal-500 mb-3">Category</h4>
                <div className="space-y-2">
                  {['All', 'Furniture', 'Decor', 'Lighting', 'Textiles'].map((category) => (
                    <label key={category} className="flex items-center gap-3">
                      <input type="checkbox" className="w-4 h-4 rounded border-charcoal-30" />
                      <span className="text-sm text-charcoal-500">{category}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-sm font-semibold text-charcoal-500 mb-3">Price Range</h4>
                <div className="space-y-2">
                  {['Under ₹5,000', '₹5,000 - ₹15,000', '₹15,000 - ₹30,000', 'Over ₹30,000'].map((range) => (
                    <label key={range} className="flex items-center gap-3">
                      <input type="checkbox" className="w-4 h-4 rounded border-charcoal-30" />
                      <span className="text-sm text-charcoal-500">{range}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex gap-3 mt-8 pt-4 border-t border-charcoal-10">
              <Button variant="secondary" size="md" fullWidth onClick={() => setShowFilters(false)}>
                Clear All
              </Button>
              <Button variant="primary" size="md" fullWidth onClick={() => setShowFilters(false)}>
                Apply Filters
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
