import React, { useState } from 'react';
import { HeartIcon, HeartFilledIcon, CartIcon } from '../ui/Icons';
import { Badge } from '../ui/Badge';

export interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  originalPrice?: number;
  image: string;
  badge?: 'new' | 'sale';
  discount?: number;
  isWishlisted?: boolean;
  inStock?: boolean;
}

interface ProductCardProps {
  product: Product;
  variant?: 'grid' | 'horizontal';
  onWishlistToggle?: (productId: string) => void;
  onAddToCart?: (productId: string) => void;
  onClick?: (productId: string) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  variant = 'grid',
  onWishlistToggle,
  onAddToCart,
  onClick,
}) => {
  const [isWishlisted, setIsWishlisted] = useState(product.isWishlisted || false);
  const [imageLoaded, setImageLoaded] = useState(false);

  const handleWishlistClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsWishlisted(!isWishlisted);
    onWishlistToggle?.(product.id);
  };

  const handleAddToCartClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToCart?.(product.id);
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(price);
  };

  if (variant === 'horizontal') {
    return (
      <div
        onClick={() => onClick?.(product.id)}
        className="flex gap-3 p-3 bg-white rounded-lg border border-[#E8E8E8] cursor-pointer hover:shadow-sm transition-shadow"
      >
        <div className="relative w-24 h-24 flex-shrink-0 bg-[#F5F5F5] rounded-lg overflow-hidden">
          {!imageLoaded && (
            <div className="absolute inset-0 animate-pulse bg-[#E8E8E8]" />
          )}
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className={`w-full h-full object-cover transition-opacity ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
            onLoad={() => setImageLoaded(true)}
          />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-xs text-[#808080] mb-0.5">{product.brand}</p>
          <h3 className="text-sm font-medium text-[#1A1A1A] truncate">{product.name}</h3>
          <div className="flex items-center gap-2 mt-1">
            <span className="text-sm font-semibold text-[#1A1A1A]">
              {formatPrice(product.price)}
            </span>
            {product.originalPrice && (
              <>
                <span className="text-xs text-[#808080] line-through">
                  {formatPrice(product.originalPrice)}
                </span>
                {product.discount && (
                  <span className="text-xs text-[#10B981] font-medium">
                    {product.discount}% off
                  </span>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      onClick={() => onClick?.(product.id)}
      className="cursor-pointer group"
    >
      {/* Image Container */}
      <div className="relative aspect-square bg-[#F5F5F5] rounded-lg overflow-hidden mb-2">
        {!imageLoaded && (
          <div className="absolute inset-0 animate-pulse bg-[#E8E8E8]" />
        )}
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className={`w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
          onLoad={() => setImageLoaded(true)}
        />

        {/* Badge */}
        {product.badge && (
          <div className="absolute top-2 left-2">
            <Badge variant={product.badge}>
              {product.badge === 'new' ? 'New' : `${product.discount}% off`}
            </Badge>
          </div>
        )}

        {/* Action Buttons */}
        <div className="absolute top-2 right-2 flex flex-col gap-2">
          <button
            onClick={handleWishlistClick}
            className="w-8 h-8 flex items-center justify-center bg-white rounded-full shadow-sm hover:shadow-md transition-shadow"
          >
            {isWishlisted ? (
              <HeartFilledIcon size={18} color="#C85A3C" />
            ) : (
              <HeartIcon size={18} color="#1A1A1A" />
            )}
          </button>
        </div>

        {/* Quick Add Button - visible on hover */}
        {product.inStock !== false && (
          <button
            onClick={handleAddToCartClick}
            className="absolute bottom-2 right-2 w-8 h-8 flex items-center justify-center bg-white rounded-full shadow-sm opacity-0 group-hover:opacity-100 transition-opacity hover:shadow-md"
          >
            <CartIcon size={16} color="#1A1A1A" />
          </button>
        )}

        {/* Out of Stock Overlay */}
        {product.inStock === false && (
          <div className="absolute inset-0 bg-white/60 flex items-center justify-center">
            <span className="text-sm font-medium text-[#808080]">Out of Stock</span>
          </div>
        )}
      </div>

      {/* Product Info */}
      <div className="space-y-0.5">
        <p className="text-xs text-[#808080]">{product.brand}</p>
        <h3 className="text-sm font-medium text-[#1A1A1A] line-clamp-2">{product.name}</h3>
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-sm font-semibold text-[#1A1A1A]">
            {formatPrice(product.price)}
          </span>
          {product.originalPrice && (
            <>
              <span className="text-xs text-[#808080] line-through">
                {formatPrice(product.originalPrice)}
              </span>
              {product.discount && (
                <span className="text-xs text-[#10B981] font-medium">
                  {product.discount}% off
                </span>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
