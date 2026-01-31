import React from 'react';

interface ProductCardProps {
  image: string;
  title: string;
  brand?: string;
  price: number;
  originalPrice?: number;
  onSale?: boolean;
  showCarousel?: boolean;
  carouselCount?: number;
  onFavorite?: () => void;
  onClick?: () => void;
}

export function ProductCard({
  image,
  title,
  brand,
  price,
  originalPrice,
  onSale = false,
  showCarousel = true,
  carouselCount = 5,
  onFavorite,
  onClick
}: ProductCardProps) {
  return (
    <div className="group cursor-pointer" onClick={onClick}>
      <div className="relative aspect-square bg-white-off rounded-md overflow-hidden mb-2">
        <img
          src={image}
          alt={title}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {onSale && (
          <div className="absolute top-2 left-2 bg-accent-yellow text-charcoal-500 text-xs font-semibold px-2 py-1 rounded">
            New
          </div>
        )}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onFavorite?.();
          }}
          className="absolute top-2 right-2 w-8 h-8 bg-white-pure rounded-full flex items-center justify-center shadow-md hover:scale-110 transition-transform"
          aria-label="Add to favorites"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" stroke="currentColor" strokeWidth="1.5"/>
          </svg>
        </button>
        {/* Carousel Indicators */}
        {showCarousel && (
          <div className="absolute bottom-2 left-0 right-0 flex justify-center gap-1">
            {Array.from({ length: carouselCount }).map((_, index) => (
              <div
                key={index}
                className={`w-1.5 h-1.5 rounded-full ${
                  index === 0 ? 'bg-white-pure' : 'bg-white-pure/40'
                }`}
              />
            ))}
          </div>
        )}
      </div>

      <div className="space-y-1">
        {brand && (
          <p className="text-xs text-charcoal-50 uppercase tracking-wide">{brand}</p>
        )}
        <h3 className="text-sm text-charcoal-500 font-regular line-clamp-2 group-hover:text-charcoal-100 transition-colors">
          {title}
        </h3>
        <div className="flex items-center gap-2">
          <span className="text-base font-semibold text-charcoal-500">
            ₹{price.toLocaleString()}
          </span>
          {originalPrice && (
            <span className="text-sm text-charcoal-50 line-through">
              ₹{originalPrice.toLocaleString()}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
