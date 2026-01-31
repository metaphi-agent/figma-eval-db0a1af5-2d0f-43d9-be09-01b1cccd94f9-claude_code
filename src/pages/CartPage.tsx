import React, { useState } from 'react';
import { Header } from '../components/blocks/Header';
import { CartItem, CartProduct } from '../components/blocks/CartItem';
import { ProgressStepper } from '../components/blocks/ProgressStepper';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { ProductCard } from '../components/blocks/ProductCard';
import { ChevronRightIcon, ChevronDownIcon } from '../components/ui/Icons';
import { cartItems as initialCartItems, products } from '../data/sampleData';

interface CartPageProps {
  onBack?: () => void;
  onCheckout?: () => void;
  onProductClick?: (productId: string) => void;
}

const checkoutSteps = [
  { id: 'cart', label: 'Cart' },
  { id: 'address', label: 'Address' },
  { id: 'payment', label: 'Payment' },
];

export const CartPage: React.FC<CartPageProps> = ({
  onBack,
  onCheckout,
  onProductClick,
}) => {
  const [cartItems, setCartItems] = useState<CartProduct[]>(initialCartItems);
  const [pincode, setPincode] = useState('');
  const [showFavourites, setShowFavourites] = useState(true);
  const [showRecommended, setShowRecommended] = useState(true);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(price);
  };

  const handleQuantityChange = (id: string, quantity: number) => {
    setCartItems(items =>
      items.map(item =>
        item.id === id ? { ...item, quantity } : item
      )
    );
  };

  const handleRemove = (id: string) => {
    setCartItems(items => items.filter(item => item.id !== id));
  };

  // Calculate totals
  const totalMRP = cartItems.reduce((sum, item) => sum + (item.originalPrice || item.price) * item.quantity, 0);
  const discount = cartItems.reduce((sum, item) => {
    if (item.originalPrice && item.discount) {
      return sum + ((item.originalPrice - item.price) * item.quantity);
    }
    return sum;
  }, 0);
  const platformFee = 50;
  const shipping = 49;
  const finalAmount = totalMRP - discount + platformFee;
  const totalSavings = discount + shipping;

  const inStockItems = cartItems.filter(item => item.inStock !== false);
  const outOfStockItems = cartItems.filter(item => item.inStock === false);

  return (
    <div className="min-h-screen bg-[#F5F5F5] pb-32">
      {/* Progress Stepper */}
      <div className="bg-white px-4 py-4 border-b border-[#E8E8E8]">
        <ProgressStepper steps={checkoutSteps} currentStep={0} />
      </div>

      {/* Pincode Input */}
      <div className="bg-white px-4 py-4 mt-2">
        <div className="flex gap-3">
          <div className="flex-1">
            <Input
              placeholder="Pincode"
              value={pincode}
              onChange={(e) => setPincode(e.target.value)}
            />
          </div>
          <Button variant="secondary">Check</Button>
        </div>
        <p className="text-xs text-[#808080] mt-2">
          Enter pincode to check serviceability
        </p>
      </div>

      {/* Out of Stock Warning */}
      {outOfStockItems.length > 0 && (
        <div className="bg-[#FFF3E6] px-4 py-3 mt-2 flex items-start gap-3">
          <div className="w-5 h-5 rounded-full bg-[#FF8C00] flex items-center justify-center flex-shrink-0 mt-0.5">
            <span className="text-white text-xs">!</span>
          </div>
          <p className="text-sm text-[#1A1A1A]">
            Please remove out of stock products to continue to checkout
          </p>
        </div>
      )}

      {/* Cart Items */}
      <div className="bg-white mt-2">
        {cartItems.map((item) => (
          <CartItem
            key={item.id}
            item={item}
            onQuantityChange={handleQuantityChange}
            onRemove={handleRemove}
          />
        ))}
      </div>

      {/* Your Favourite Products */}
      <div className="bg-white mt-2">
        <button
          onClick={() => setShowFavourites(!showFavourites)}
          className="w-full flex items-center justify-between px-4 py-3"
        >
          <span className="text-sm font-medium text-[#1A1A1A]">Your favourite products</span>
          <ChevronDownIcon
            size={20}
            color="#1A1A1A"
            className={`transform transition-transform ${showFavourites ? 'rotate-180' : ''}`}
          />
        </button>
        {showFavourites && (
          <div className="px-4 pb-4">
            <div className="flex gap-3 overflow-x-auto hide-scrollbar">
              {products.slice(0, 4).map((product) => (
                <div key={product.id} className="w-32 flex-shrink-0">
                  <ProductCard
                    product={product}
                    onClick={onProductClick}
                  />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Recommended For You */}
      <div className="bg-white mt-2">
        <button
          onClick={() => setShowRecommended(!showRecommended)}
          className="w-full flex items-center justify-between px-4 py-3"
        >
          <span className="text-sm font-medium text-[#1A1A1A]">Recommended for you</span>
          <ChevronDownIcon
            size={20}
            color="#1A1A1A"
            className={`transform transition-transform ${showRecommended ? 'rotate-180' : ''}`}
          />
        </button>
        {showRecommended && (
          <div className="px-4 pb-4">
            <div className="flex gap-3 overflow-x-auto hide-scrollbar">
              {products.slice(4).map((product) => (
                <div key={product.id} className="w-32 flex-shrink-0">
                  <ProductCard
                    product={product}
                    onClick={onProductClick}
                  />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Offers and Benefits */}
      <div className="bg-white mt-2 px-4 py-3">
        <button className="w-full flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-lg">🎁</span>
            <span className="text-sm font-medium text-[#1A1A1A]">Have a promo code?</span>
          </div>
          <ChevronRightIcon size={20} color="#808080" />
        </button>
      </div>

      {/* Price Breakdown */}
      <div className="bg-white mt-2 px-4 py-4">
        <h3 className="text-sm font-semibold text-[#1A1A1A] mb-3">
          Price breakdown <span className="font-normal text-[#808080]">{inStockItems.length} items</span>
        </h3>
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-[#808080]">Total MRP</span>
            <span className="text-[#1A1A1A]">{formatPrice(totalMRP)}</span>
          </div>
          {discount > 0 && (
            <div className="flex justify-between text-sm">
              <span className="text-[#808080]">Discount</span>
              <span className="text-[#10B981]">- {formatPrice(discount)}</span>
            </div>
          )}
          <div className="flex justify-between text-sm">
            <span className="text-[#808080]">Platform fees <span className="text-[10px]">ⓘ</span></span>
            <span className="text-[#1A1A1A]">{formatPrice(platformFee)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-[#808080]">Shipping <span className="text-[10px]">ⓘ</span></span>
            <span className="text-[#1A1A1A]">
              <span className="line-through text-[#808080] mr-1">{formatPrice(shipping)}</span>
              <span className="text-[#10B981]">Free</span>
            </span>
          </div>
          <div className="border-t border-[#E8E8E8] pt-2 mt-2">
            <div className="flex justify-between text-sm font-semibold">
              <span className="text-[#1A1A1A]">Final amount</span>
              <span className="text-[#1A1A1A]">{formatPrice(finalAmount)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Savings Banner */}
      <div className="bg-gradient-to-r from-[#F5A623] to-[#FF8C00] mx-4 mt-4 px-4 py-3 rounded-lg">
        <p className="text-white text-sm font-medium">
          You're saving {formatPrice(totalSavings)} on this order!
        </p>
      </div>

      {/* Fixed Bottom CTA */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-[#E8E8E8] p-4 safe-area-bottom">
        <div className="max-w-[430px] mx-auto flex items-center justify-between gap-4">
          <div>
            <p className="text-lg font-bold text-[#1A1A1A]">{formatPrice(finalAmount)}</p>
            <p className="text-xs text-[#808080]">{inStockItems.length} items</p>
          </div>
          <Button
            variant="primary"
            onClick={onCheckout}
            disabled={outOfStockItems.length > 0}
            className="flex-1 max-w-[200px]"
          >
            Continue to checkout
          </Button>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
