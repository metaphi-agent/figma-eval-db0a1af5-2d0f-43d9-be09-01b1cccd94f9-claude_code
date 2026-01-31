import React from 'react';
import { MinusIcon, PlusIcon } from '../ui/Icons';
import { Button } from '../ui/Button';

export interface CartProduct {
  id: string;
  name: string;
  brand: string;
  variant?: string;
  price: number;
  originalPrice?: number;
  discount?: number;
  quantity: number;
  image: string;
  inStock?: boolean;
  returnDays?: number;
}

interface CartItemProps {
  item: CartProduct;
  onQuantityChange?: (id: string, quantity: number) => void;
  onRemove?: (id: string) => void;
  onSaveForLater?: (id: string) => void;
}

export const CartItem: React.FC<CartItemProps> = ({
  item,
  onQuantityChange,
  onRemove,
  onSaveForLater,
}) => {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(price);
  };

  return (
    <div className="flex gap-3 p-4 bg-white border-b border-[#E8E8E8]">
      {/* Product Image */}
      <div className="relative w-20 h-20 flex-shrink-0 bg-[#F5F5F5] rounded-lg overflow-hidden">
        <img
          src={item.image}
          alt={item.name}
          loading="lazy"
          className="w-full h-full object-cover"
        />
        {item.inStock === false && (
          <div className="absolute inset-0 bg-white/80 flex items-center justify-center">
            <span className="text-[10px] text-[#EF4444] font-medium">Out of Stock</span>
          </div>
        )}
      </div>

      {/* Product Details */}
      <div className="flex-1 min-w-0">
        <div className="flex justify-between items-start gap-2">
          <div className="min-w-0">
            <p className="text-xs text-[#808080] mb-0.5">{item.brand}</p>
            <h3 className="text-sm font-medium text-[#1A1A1A] line-clamp-1">{item.name}</h3>
            {item.variant && (
              <p className="text-xs text-[#808080] mt-0.5">{item.variant}</p>
            )}
          </div>

          {/* Quantity Selector */}
          <div className="flex items-center border border-[#E8E8E8] rounded-lg">
            <button
              onClick={() => onQuantityChange?.(item.id, Math.max(1, item.quantity - 1))}
              className="p-2 hover:bg-[#F5F5F5] transition-colors"
              disabled={item.quantity <= 1}
            >
              <MinusIcon size={16} color={item.quantity <= 1 ? '#B3B3B3' : '#1A1A1A'} />
            </button>
            <span className="px-3 text-sm font-medium text-[#1A1A1A] min-w-[32px] text-center">
              {item.quantity}
            </span>
            <button
              onClick={() => onQuantityChange?.(item.id, item.quantity + 1)}
              className="p-2 hover:bg-[#F5F5F5] transition-colors"
            >
              <PlusIcon size={16} color="#1A1A1A" />
            </button>
          </div>
        </div>

        {/* Price */}
        <div className="flex items-center gap-2 mt-2">
          <span className="text-sm font-semibold text-[#1A1A1A]">
            {formatPrice(item.price)}
          </span>
          {item.originalPrice && (
            <>
              <span className="text-xs text-[#808080] line-through">
                {formatPrice(item.originalPrice)}
              </span>
              {item.discount && (
                <span className="text-xs text-[#10B981] font-medium bg-[#E6F7F0] px-1.5 py-0.5 rounded">
                  {item.discount}% off
                </span>
              )}
            </>
          )}
        </div>

        {/* Return Policy */}
        {item.returnDays && (
          <p className="text-xs text-[#808080] mt-1">
            <span className="text-[#10B981]">&#10003;</span> {item.returnDays} day returns
          </p>
        )}

        {/* Action Buttons */}
        <div className="flex gap-2 mt-3">
          <Button
            variant="outline"
            size="sm"
            onClick={() => onRemove?.(item.id)}
            className="text-xs"
          >
            Remove
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onSaveForLater?.(item.id)}
            className="text-xs"
          >
            Save for later
          </Button>
        </div>
      </div>
    </div>
  );
};

export default CartItem;
