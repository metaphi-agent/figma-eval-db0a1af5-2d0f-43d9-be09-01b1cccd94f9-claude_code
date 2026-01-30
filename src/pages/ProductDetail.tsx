import React, { useState } from 'react';
import { Header, Button } from '../components';

const PRODUCT_DETAILS = {
  id: '1',
  title: 'Modern Sofa Set with Cushions',
  brand: 'Oker Living',
  price: 45000,
  originalPrice: 52000,
  images: [
    'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800',
    'https://images.unsplash.com/photo-1567016432779-094069958ea5?w=800',
    'https://images.unsplash.com/photo-1540574163026-643ea20ade25?w=800'
  ],
  colors: ['Beige', 'Charcoal', 'Navy'],
  description: 'A contemporary sofa set that combines comfort and style. Handcrafted with premium fabric and solid wood frame, this piece is built to last while adding elegance to your living space.',
  features: [
    'Premium upholstery fabric',
    'Solid wood frame construction',
    'High-density foam cushions',
    'Easy to clean and maintain'
  ],
  shipping: 'Free delivery in 5-7 business days',
  returns: '30-day easy returns'
};

export function ProductDetail({ onBack }: { onBack?: () => void }) {
  const [currentImage, setCurrentImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState(0);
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
          <p className="text-xs text-charcoal-50 uppercase tracking-wide mb-1">
            {PRODUCT_DETAILS.brand}
          </p>
          <h1 className="text-xl font-semibold text-charcoal-500 mb-3">
            {PRODUCT_DETAILS.title}
          </h1>
          <div className="flex items-center gap-3">
            <span className="text-2xl font-bold text-charcoal-500">
              ₹{PRODUCT_DETAILS.price.toLocaleString()}
            </span>
            <span className="text-lg text-charcoal-50 line-through">
              ₹{PRODUCT_DETAILS.originalPrice.toLocaleString()}
            </span>
            <span className="bg-accent-yellow text-charcoal-500 text-xs font-semibold px-2 py-1 rounded">
              {Math.round(((PRODUCT_DETAILS.originalPrice - PRODUCT_DETAILS.price) / PRODUCT_DETAILS.originalPrice) * 100)}% OFF
            </span>
          </div>
        </div>

        {/* Color Selection */}
        <div>
          <h3 className="text-sm font-semibold text-charcoal-500 mb-3">
            Color: {PRODUCT_DETAILS.colors[selectedColor]}
          </h3>
          <div className="flex gap-3">
            {PRODUCT_DETAILS.colors.map((color, index) => (
              <button
                key={color}
                onClick={() => setSelectedColor(index)}
                className={`w-12 h-12 rounded-full border-2 transition-all ${
                  index === selectedColor
                    ? 'border-charcoal-500 scale-110'
                    : 'border-charcoal-10'
                }`}
                style={{
                  background: index === 0 ? '#F5DEB3' : index === 1 ? '#666666' : '#1E3A8A'
                }}
                aria-label={`Select ${color}`}
              />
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

        {/* Expandable Sections */}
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
