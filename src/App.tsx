import React, { useState } from 'react';
import { BottomNavigation } from './components/blocks/BottomNavigation';
import { HomePage } from './pages/HomePage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { CartPage } from './pages/CartPage';
import { SearchPage } from './pages/SearchPage';
import { FavouritesPage } from './pages/FavouritesPage';
import { ProfilePage } from './pages/ProfilePage';

type Page = 'home' | 'search' | 'favourites' | 'cart' | 'profile' | 'product-detail';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [cartCount, setCartCount] = useState(3);

  const handleTabChange = (tabId: string) => {
    setCurrentPage(tabId as Page);
  };

  const handleProductClick = (productId: string) => {
    setSelectedProductId(productId);
    setCurrentPage('product-detail');
  };

  const handleBack = () => {
    setCurrentPage('home');
    setSelectedProductId(null);
  };

  const handleAddToCart = () => {
    setCartCount(prev => prev + 1);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onProductClick={handleProductClick} />;
      case 'search':
        return <SearchPage onBack={handleBack} onProductClick={handleProductClick} />;
      case 'favourites':
        return <FavouritesPage onBack={handleBack} onProductClick={handleProductClick} />;
      case 'cart':
        return <CartPage onBack={handleBack} onProductClick={handleProductClick} />;
      case 'profile':
        return <ProfilePage onBack={handleBack} />;
      case 'product-detail':
        return (
          <ProductDetailPage
            productId={selectedProductId || undefined}
            onBack={handleBack}
            onAddToCart={handleAddToCart}
          />
        );
      default:
        return <HomePage onProductClick={handleProductClick} />;
    }
  };

  // Don't show bottom nav on product detail page
  const showBottomNav = currentPage !== 'product-detail';

  return (
    <div className="app-container">
      {renderPage()}
      {showBottomNav && (
        <BottomNavigation
          activeTab={currentPage}
          onTabChange={handleTabChange}
          cartCount={cartCount}
        />
      )}
    </div>
  );
}

export default App;
