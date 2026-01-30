import { useState } from 'react';
import { BottomNav } from './components';
import { Welcome, Home, Shop, ProductDetail } from './pages';

type Page = 'welcome' | 'home' | 'shop' | 'product' | 'search' | 'favorites' | 'cart' | 'profile';

export default function App() {
  const [hasSeenWelcome, setHasSeenWelcome] = useState(false);
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);

  const handleWelcomeComplete = () => {
    setHasSeenWelcome(true);
    setCurrentPage('home');
  };

  const handleTabChange = (tabId: string) => {
    setCurrentPage(tabId as Page);
    if (tabId === 'home') {
      setSelectedProductId(null);
    }
  };

  const handleProductClick = (productId: string) => {
    setSelectedProductId(productId);
    setCurrentPage('product');
  };

  const handleBackToShop = () => {
    setCurrentPage('shop');
    setSelectedProductId(null);
  };

  const handleBackToHome = () => {
    setCurrentPage('home');
    setSelectedProductId(null);
  };

  // Show welcome screen if not seen
  if (!hasSeenWelcome) {
    return <Welcome onComplete={handleWelcomeComplete} />;
  }

  // Render current page
  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home onProductClick={handleProductClick} />;
      case 'shop':
        return <Shop onProductClick={handleProductClick} />;
      case 'product':
        return <ProductDetail onBack={handleBackToShop} />;
      case 'search':
        return (
          <div className="flex items-center justify-center min-h-screen bg-white-pure pb-20">
            <div className="text-center">
              <svg width="64" height="64" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="mx-auto mb-4 text-charcoal-30">
                <circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                <line x1="21" y1="21" x2="16.65" y2="16.65" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <h2 className="text-xl font-semibold text-charcoal-500 mb-2">Search</h2>
              <p className="text-sm text-charcoal-50">Search for products</p>
            </div>
          </div>
        );
      case 'favorites':
        return (
          <div className="flex items-center justify-center min-h-screen bg-white-pure pb-20">
            <div className="text-center">
              <svg width="64" height="64" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="mx-auto mb-4 text-charcoal-30">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <h2 className="text-xl font-semibold text-charcoal-500 mb-2">Favourites</h2>
              <p className="text-sm text-charcoal-50">Your saved items will appear here</p>
            </div>
          </div>
        );
      case 'cart':
        return (
          <div className="flex items-center justify-center min-h-screen bg-white-pure pb-20">
            <div className="text-center">
              <svg width="64" height="64" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="mx-auto mb-4 text-charcoal-30">
                <circle cx="9" cy="21" r="1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                <circle cx="20" cy="21" r="1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <h2 className="text-xl font-semibold text-charcoal-500 mb-2">Cart</h2>
              <p className="text-sm text-charcoal-50">Your cart is empty</p>
            </div>
          </div>
        );
      case 'profile':
        return (
          <div className="flex items-center justify-center min-h-screen bg-white-pure pb-20">
            <div className="text-center">
              <svg width="64" height="64" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="mx-auto mb-4 text-charcoal-30">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                <circle cx="12" cy="7" r="4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <h2 className="text-xl font-semibold text-charcoal-500 mb-2">Profile</h2>
              <p className="text-sm text-charcoal-50">Manage your account</p>
            </div>
          </div>
        );
      default:
        return <Home onProductClick={handleProductClick} />;
    }
  };

  return (
    <div className="min-h-screen bg-white-pure">
      {renderPage()}
      {currentPage !== 'welcome' && currentPage !== 'product' && (
        <BottomNav activeTab={currentPage} onTabChange={handleTabChange} />
      )}
    </div>
  );
}
