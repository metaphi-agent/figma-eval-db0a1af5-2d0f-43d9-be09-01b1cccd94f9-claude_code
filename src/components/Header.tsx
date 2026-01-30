import React from 'react';

interface HeaderProps {
  title?: string;
  showBack?: boolean;
  showSearch?: boolean;
  showCart?: boolean;
  onBack?: () => void;
  onSearch?: () => void;
  onCart?: () => void;
  cartCount?: number;
}

export function Header({
  title,
  showBack = false,
  showSearch = true,
  showCart = true,
  onBack,
  onSearch,
  onCart,
  cartCount = 0
}: HeaderProps) {
  return (
    <header className="sticky top-0 left-0 right-0 bg-white-pure border-b border-charcoal-10 px-4 py-3 z-40">
      <div className="max-w-screen-sm mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          {showBack && (
            <button
              onClick={onBack}
              className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-charcoal-10 transition-colors"
              aria-label="Go back"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <polyline points="15 18 9 12 15 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          )}
          {title ? (
            <h1 className="text-lg font-semibold text-charcoal-500">{title}</h1>
          ) : (
            <div className="flex items-center gap-1">
              <span className="text-2xl font-bold text-charcoal-500">oker</span>
            </div>
          )}
        </div>

        <div className="flex items-center gap-2">
          {showSearch && (
            <button
              onClick={onSearch}
              className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-charcoal-10 transition-colors"
              aria-label="Search"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                <line x1="21" y1="21" x2="16.65" y2="16.65" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          )}
          {showCart && (
            <button
              onClick={onCart}
              className="relative w-10 h-10 flex items-center justify-center rounded-full hover:bg-charcoal-10 transition-colors"
              aria-label="Shopping cart"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="9" cy="21" r="1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                <circle cx="20" cy="21" r="1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 bg-accent-yellow text-charcoal-500 text-[10px] font-semibold rounded-full w-4 h-4 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
