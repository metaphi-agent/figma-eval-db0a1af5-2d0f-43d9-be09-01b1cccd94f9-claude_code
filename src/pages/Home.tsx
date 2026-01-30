import React from 'react';
import { Header, ProductCard } from '../components';

const MOCK_PRODUCTS = [
  {
    id: '1',
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400',
    title: 'Modern Sofa Set',
    brand: 'Oker Living',
    price: 45000,
    originalPrice: 52000,
    onSale: true
  },
  {
    id: '2',
    image: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=400',
    title: 'Ceramic Vase Collection',
    brand: 'Artisan Co',
    price: 2500
  },
  {
    id: '3',
    image: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=400',
    title: 'Wooden Coffee Table',
    brand: 'Timber Craft',
    price: 18000,
    originalPrice: 22000,
    onSale: true
  },
  {
    id: '4',
    image: 'https://images.unsplash.com/photo-1538688525198-9b88f6f53126?w=400',
    title: 'Throw Pillows Set',
    brand: 'Comfort Zone',
    price: 3200
  },
  {
    id: '5',
    image: 'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=400',
    title: 'Floor Lamp',
    brand: 'Lumina',
    price: 8500
  },
  {
    id: '6',
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=400',
    title: 'Wall Art Print',
    brand: 'Gallery',
    price: 4500
  }
];

const CATEGORIES = [
  'All',
  'Boho',
  'Bedroom',
  'Modern',
  'Living Room',
  'Kitchen'
];

export function Home({ onProductClick }: { onProductClick?: (id: string) => void }) {
  const [selectedCategory, setSelectedCategory] = React.useState('All');

  return (
    <div className="min-h-screen bg-white-pure pb-20">
      <Header />

      {/* Hero Section */}
      <div className="px-4 py-6">
        <div className="bg-accent-blush rounded-2xl p-6 mb-6">
          <h2 className="text-xl font-bold text-charcoal-500 mb-2">
            Discover your style
          </h2>
          <p className="text-sm text-charcoal-100 mb-4">
            Curated collections for every room
          </p>
          <button className="bg-charcoal-500 text-white-pure px-6 py-2 rounded-lg text-sm font-semibold">
            Shop Now
          </button>
        </div>

        {/* Category Filter */}
        <div className="flex gap-2 overflow-x-auto pb-4 scrollbar-hide mb-6">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-colors ${
                selectedCategory === category
                  ? 'bg-charcoal-500 text-white-pure'
                  : 'bg-white-pure text-charcoal-100 border border-charcoal-10'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Section Header */}
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-charcoal-500">
            Featured Products
          </h3>
          <button className="text-sm text-charcoal-100">View all</button>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-2 gap-4">
          {MOCK_PRODUCTS.map((product) => (
            <ProductCard
              key={product.id}
              {...product}
              onClick={() => onProductClick?.(product.id)}
            />
          ))}
        </div>

        {/* Brand Spotlight */}
        <div className="mt-8 bg-white-off rounded-2xl p-6">
          <h3 className="text-lg font-semibold text-charcoal-500 mb-3">
            Brand Spotlight
          </h3>
          <div className="flex gap-4 overflow-x-auto scrollbar-hide">
            {['Jaipur Rugs', 'Nicobar', 'Good Earth'].map((brand) => (
              <div
                key={brand}
                className="flex-shrink-0 w-32 h-32 bg-white-pure rounded-xl flex items-center justify-center border border-charcoal-10"
              >
                <span className="text-sm font-semibold text-charcoal-500">
                  {brand}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
