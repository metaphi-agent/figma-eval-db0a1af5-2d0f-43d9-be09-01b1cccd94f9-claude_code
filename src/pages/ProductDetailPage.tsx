import React, { useState } from 'react';
import { Header } from '../components/blocks/Header';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { CouponBanner } from '../components/blocks/CouponBanner';
import { ProductCard, Product } from '../components/blocks/ProductCard';
import { HeartIcon, HeartFilledIcon, ShareIcon, ChevronDownIcon } from '../components/ui/Icons';
import { products } from '../data/sampleData';

interface ProductDetailPageProps {
  productId?: string;
  onBack?: () => void;
  onAddToCart?: () => void;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({
  productId = '1',
  onBack,
  onAddToCart,
}) => {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [selectedColor, setSelectedColor] = useState(0);
  const [addedToCart, setAddedToCart] = useState(false);
  const [activeImage, setActiveImage] = useState(0);

  // Find product or use first one
  const product = products.find(p => p.id === productId) || products[0];

  const colors = [
    { name: 'Ebony Slate/ Natural white', image: product.image },
    { name: 'Natural Beige', image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=400&h=400&fit=crop' },
    { name: 'Charcoal Grey', image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=400&h=400&fit=crop' },
  ];

  const productImages = [
    product.image,
    'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1631679706909-1844bbd07221?w=400&h=400&fit=crop',
  ];

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(price);
  };

  const handleAddToCart = () => {
    setAddedToCart(true);
    onAddToCart?.();
  };

  const similarProducts = products.filter(p => p.id !== productId).slice(0, 4);

  return (
    <div className="min-h-screen bg-white pb-24">
      {/* Header */}
      <Header
        variant="back"
        title={product.brand.toUpperCase()}
        showShare
        onBack={onBack}
      />

      {/* Product Images Carousel */}
      <div className="relative">
        <div className="aspect-square bg-[#F5F5F5]">
          <img
            src={productImages[activeImage]}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Badge */}
        {product.badge && (
          <div className="absolute top-4 left-4">
            <Badge variant={product.badge}>
              {product.badge === 'new' ? 'New' : `${product.discount}% off`}
            </Badge>
          </div>
        )}

        {/* Action buttons */}
        <div className="absolute top-4 right-4 flex gap-2">
          <button
            onClick={() => setIsWishlisted(!isWishlisted)}
            className="w-10 h-10 flex items-center justify-center bg-white rounded-full shadow-sm"
          >
            {isWishlisted ? (
              <HeartFilledIcon size={20} color="#C85A3C" />
            ) : (
              <HeartIcon size={20} color="#1A1A1A" />
            )}
          </button>
        </div>

        {/* Carousel Dots */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5">
          {productImages.map((_, index) => (
            <button
              key={index}
              onClick={() => setActiveImage(index)}
              className={`w-2 h-2 rounded-full transition-colors ${
                activeImage === index ? 'bg-[#1A1A1A]' : 'bg-[#1A1A1A]/30'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Product Info */}
      <div className="p-4 space-y-4">
        {/* Brand */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-[#F5F5F5] rounded flex items-center justify-center text-xs font-bold">
            {product.brand.charAt(0)}
          </div>
          <div>
            <p className="text-sm font-medium text-[#1A1A1A]">{product.brand}</p>
            <p className="text-xs text-[#808080]">Made in India | Eco-friendly</p>
          </div>
          <Badge variant="luxury" className="ml-auto">Luxury</Badge>
        </div>

        {/* Title & Price */}
        <div>
          <h1 className="text-lg font-semibold text-[#1A1A1A]">{product.name}</h1>
          <div className="flex items-center gap-2 mt-1">
            <span className="text-lg font-bold text-[#1A1A1A]">
              {formatPrice(product.price)}
            </span>
            {product.originalPrice && (
              <>
                <span className="text-sm text-[#808080] line-through">
                  {formatPrice(product.originalPrice)}
                </span>
                {product.discount && (
                  <span className="text-sm text-[#10B981] font-medium">
                    {product.discount}% off
                  </span>
                )}
              </>
            )}
          </div>
        </div>

        {/* Coupon Banner */}
        <CouponBanner text="First time order? Get 5% off!" />

        {/* Color Selection */}
        <div>
          <p className="text-sm font-medium text-[#1A1A1A] mb-2">
            Colour <span className="font-normal text-[#808080]">{colors[selectedColor].name}</span>
          </p>
          <div className="flex gap-2">
            {colors.map((color, index) => (
              <button
                key={index}
                onClick={() => setSelectedColor(index)}
                className={`w-14 h-14 rounded-lg overflow-hidden border-2 transition-colors ${
                  selectedColor === index ? 'border-[#1A1A1A]' : 'border-transparent'
                }`}
              >
                <img
                  src={color.image}
                  alt={color.name}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Description Accordion */}
        <div className="border-t border-[#E8E8E8] pt-4">
          <button className="w-full flex items-center justify-between py-2">
            <span className="text-sm font-medium text-[#1A1A1A]">Description</span>
            <ChevronDownIcon size={20} color="#1A1A1A" />
          </button>
        </div>

        <div className="border-t border-[#E8E8E8] pt-4">
          <button className="w-full flex items-center justify-between py-2">
            <span className="text-sm font-medium text-[#1A1A1A]">Shipping & Delivery</span>
            <ChevronDownIcon size={20} color="#1A1A1A" />
          </button>
        </div>

        <div className="border-t border-[#E8E8E8] pt-4">
          <button className="w-full flex items-center justify-between py-2">
            <span className="text-sm font-medium text-[#1A1A1A]">FAQs</span>
            <ChevronDownIcon size={20} color="#1A1A1A" />
          </button>
        </div>

        {/* Similar Products */}
        <div className="border-t border-[#E8E8E8] pt-4">
          <h2 className="text-lg font-semibold text-[#1A1A1A] mb-3">You might also like</h2>
          <div className="grid grid-cols-2 gap-3">
            {similarProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </div>

      {/* Fixed Bottom CTA */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-[#E8E8E8] p-4 safe-area-bottom">
        <div className="max-w-[430px] mx-auto">
          <Button
            variant="primary"
            fullWidth
            onClick={handleAddToCart}
            className={addedToCart ? 'bg-[#10B981] hover:bg-[#0D9668]' : ''}
          >
            {addedToCart ? (
              <>
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                Added to cart
              </>
            ) : (
              'Add to cart'
            )}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;
