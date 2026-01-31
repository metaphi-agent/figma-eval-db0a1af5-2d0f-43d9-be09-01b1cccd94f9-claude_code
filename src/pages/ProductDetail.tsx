import React, { useState } from 'react';
import { Header, Button } from '../components';

const PRODUCT_DETAILS = {
  id: '1',
  title: 'Jaipur rugs',
  collection: 'Cascade - Ebony Ballet Natural white',
  brand: 'Jaipur Rugs',
  rating: 4.8,
  reviews: 134,
  price: 45000,
  originalPrice: 52000,
  images: [
    'https://images.unsplash.com/photo-1600166898405-da9535204843?w=800',
    'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800',
    'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800'
  ],
  colors: [
    { name: 'Natural White', hex: '#F5F5DC' },
    { name: 'Charcoal', hex: '#4A4A4A' },
    { name: 'Beige', hex: '#C4A77D' },
    { name: 'Blue', hex: '#5B7C99' }
  ],
  sizes: ['5x8 ft', '5x10 ft', '7x10 ft', '8.10x12 ft', '9.7'],
  description: 'A contemporary rug that combines traditional craftsmanship with modern design. Handwoven with premium materials, this piece is built to last while adding elegance to your living space.',
  features: [
    { icon: 'check', text: 'Premium quality' },
    { icon: 'leaf', text: 'Eco-friendly materials' },
    { icon: 'truck', text: 'Free shipping' },
    { icon: 'shield', text: '1 year warranty' }
  ],
  shipping: 'Usually ships in 2 days. Check expected delivery date at checkout.',
  returns: '30-day easy returns'
};

export function ProductDetail({ onBack }: { onBack?: () => void }) {
  const [currentImage, setCurrentImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState(0);
  const [selectedSize, setSelectedSize] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [expandedSection, setExpandedSection] = useState<string | null>(null);

  const handleQuantityChange = (delta: number) => {
    const newQuantity = quantity + delta;
    if (newQuantity >= 1) {
      setQuantity(newQuantity);
    }
  };

  const toggleSection = (section: string) => {
    setExpandedSection(expandedSection === section ? null : section);
  };

  return (
    <div className="min-h-screen bg-white-pure pb-24">
      <Header showBack onBack={onBack} title="" />

      {/* Image Gallery */}
      <div className="relative">
        <div className="aspect-square bg-white-off overflow-hidden">
          <img
            src={PRODUCT_DETAILS.images[currentImage]}
            alt={PRODUCT_DETAILS.title}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2">
          {PRODUCT_DETAILS.images.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentImage(index)}
              className={`w-2 h-2 rounded-full transition-all ${
                index === currentImage ? 'w-6 bg-white-pure' : 'bg-white-pure/50'
              }`}
              aria-label={`View image ${index + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Product Info */}
      <div className="px-4 py-6 space-y-6">
        {/* Title and Price */}
        <div>
          <h1 className="text-xl font-semibold text-charcoal-500 mb-1">
            {PRODUCT_DETAILS.title}
          </h1>
          <p className="text-sm text-charcoal-100 mb-2">
            {PRODUCT_DETAILS.collection}
          </p>
          <div className="flex items-center gap-2 mb-3">
            <div className="flex items-center gap-1">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="#FFB800" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
              </svg>
              <span className="text-sm font-semibold text-charcoal-500">{PRODUCT_DETAILS.rating}</span>
              <span className="text-sm text-charcoal-50">({PRODUCT_DETAILS.reviews})</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-2xl font-bold text-charcoal-500">
              ₹{PRODUCT_DETAILS.price.toLocaleString()}
            </span>
            <span className="text-lg text-charcoal-50 line-through">
              ₹{PRODUCT_DETAILS.originalPrice.toLocaleString()}
            </span>
          </div>
          <button className="mt-2 text-sm font-semibold text-accent-yellow bg-accent-blush px-3 py-1 rounded">
            Copy coupon
          </button>
        </div>

        {/* Color Selection */}
        <div>
          <h3 className="text-sm font-semibold text-charcoal-500 mb-3">
            Colour: {PRODUCT_DETAILS.colors[selectedColor].name}
          </h3>
          <div className="flex gap-2">
            {PRODUCT_DETAILS.colors.map((color, index) => (
              <button
                key={color.name}
                onClick={() => setSelectedColor(index)}
                className={`w-10 h-10 rounded-md border-2 transition-all ${
                  index === selectedColor
                    ? 'border-charcoal-500'
                    : 'border-charcoal-10'
                }`}
                style={{ backgroundColor: color.hex }}
                aria-label={`Select ${color.name}`}
              />
            ))}
          </div>
        </div>

        {/* Size Selection */}
        <div>
          <h3 className="text-sm font-semibold text-charcoal-500 mb-3">
            Size: {PRODUCT_DETAILS.sizes[selectedSize]}
          </h3>
          <div className="flex gap-2 flex-wrap">
            {PRODUCT_DETAILS.sizes.map((size, index) => (
              <button
                key={size}
                onClick={() => setSelectedSize(index)}
                className={`px-4 py-2 rounded-md border text-sm font-semibold transition-all ${
                  index === selectedSize
                    ? 'border-charcoal-500 bg-charcoal-500 text-white-pure'
                    : 'border-charcoal-10 text-charcoal-500 hover:border-charcoal-30'
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>

        {/* Product Details with Icons */}
        <div className="bg-white-off rounded-lg p-4">
          <h3 className="text-sm font-semibold text-charcoal-500 mb-3">Product details</h3>
          <div className="grid grid-cols-2 gap-3">
            {PRODUCT_DETAILS.features.map((feature) => (
              <div key={feature.text} className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-white-pure flex items-center justify-center">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <span className="text-xs text-charcoal-500">{feature.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Quantity */}
        <div>
          <h3 className="text-sm font-semibold text-charcoal-500 mb-3">Quantity</h3>
          <div className="flex items-center gap-3">
            <button
              onClick={() => handleQuantityChange(-1)}
              className="w-10 h-10 flex items-center justify-center border border-charcoal-10 rounded-lg hover:border-charcoal-30"
              disabled={quantity <= 1}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <line x1="5" y1="12" x2="19" y2="12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </button>
            <span className="text-lg font-semibold text-charcoal-500 w-12 text-center">
              {quantity}
            </span>
            <button
              onClick={() => handleQuantityChange(1)}
              className="w-10 h-10 flex items-center justify-center border border-charcoal-10 rounded-lg hover:border-charcoal-30"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <line x1="12" y1="5" x2="12" y2="19" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                <line x1="5" y1="12" x2="19" y2="12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </button>
          </div>
        </div>

        {/* Description */}
        <div>
          <h3 className="text-sm font-semibold text-charcoal-500 mb-2">Description</h3>
          <p className="text-sm text-charcoal-100 leading-relaxed">
            {PRODUCT_DETAILS.description}
          </p>
        </div>

        {/* See how the product is styled */}
        <div>
          <h3 className="text-base font-semibold text-charcoal-500 mb-4">
            See how the product is styled
          </h3>
          <div className="grid grid-cols-2 gap-3">
            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="aspect-square bg-white-off rounded-lg overflow-hidden"
              >
                <img
                  src={`https://images.unsplash.com/photo-${1600166898405 + item * 1000}?w=400&q=80`}
                  alt={`Styled ${item}`}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Shipping Info */}
        <div className="bg-white-off rounded-lg p-4">
          <h3 className="text-sm font-semibold text-charcoal-500 mb-2">Shipping and delivery</h3>
          <div className="flex gap-3">
            <input
              type="text"
              placeholder="Enter pincode"
              className="flex-1 px-3 py-2 border border-charcoal-10 rounded-md text-sm"
            />
            <button className="px-4 py-2 bg-charcoal-500 text-white-pure rounded-md text-sm font-semibold">
              Check
            </button>
          </div>
          <p className="text-xs text-charcoal-100 mt-2">
            {PRODUCT_DETAILS.shipping}
          </p>
        </div>

        {/* More Information - Expandable */}
        <div className="space-y-2">
          {[
            { id: 'shipping', title: 'Shipping & Delivery', content: PRODUCT_DETAILS.shipping },
            { id: 'returns', title: 'Returns & Exchange', content: PRODUCT_DETAILS.returns },
            { id: 'features', title: 'Product Features', content: PRODUCT_DETAILS.features.join(', ') }
          ].map((section) => (
            <div key={section.id} className="border-b border-charcoal-10">
              <button
                onClick={() => toggleSection(section.id)}
                className="w-full flex items-center justify-between py-4 text-left"
              >
                <span className="text-sm font-semibold text-charcoal-500">
                  {section.title}
                </span>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className={`transition-transform ${expandedSection === section.id ? 'rotate-180' : ''}`}
                >
                  <polyline points="6 9 12 15 18 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
              {expandedSection === section.id && (
                <p className="text-sm text-charcoal-100 pb-4">
                  {section.content}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Fixed Bottom Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-white-pure border-t border-charcoal-10 px-4 py-4 z-40">
        <div className="flex gap-3">
          <button className="w-12 h-12 flex items-center justify-center border border-charcoal-10 rounded-lg">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          <Button variant="primary" size="md" fullWidth>
            Add to Cart
          </Button>
        </div>
      </div>
    </div>
  );
}
