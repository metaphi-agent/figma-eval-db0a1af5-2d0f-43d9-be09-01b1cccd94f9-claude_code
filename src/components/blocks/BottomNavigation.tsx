import React from 'react';
import {
  HomeIcon,
  HomeFilledIcon,
  SearchIcon,
  SearchFilledIcon,
  HeartIcon,
  HeartFilledIcon,
  CartIcon,
  CartFilledIcon,
  ProfileIcon,
  ProfileFilledIcon,
} from '../ui/Icons';

interface NavItem {
  id: string;
  label: string;
  icon: React.FC<{ size?: number; color?: string }>;
  activeIcon: React.FC<{ size?: number; color?: string }>;
}

interface BottomNavigationProps {
  activeTab: string;
  onTabChange: (tabId: string) => void;
  cartCount?: number;
}

const navItems: NavItem[] = [
  { id: 'home', label: 'Home', icon: HomeIcon, activeIcon: HomeFilledIcon },
  { id: 'search', label: 'Search', icon: SearchIcon, activeIcon: SearchFilledIcon },
  { id: 'favourites', label: 'Favourites', icon: HeartIcon, activeIcon: HeartFilledIcon },
  { id: 'cart', label: 'Cart', icon: CartIcon, activeIcon: CartFilledIcon },
  { id: 'profile', label: 'Profile', icon: ProfileIcon, activeIcon: ProfileFilledIcon },
];

export const BottomNavigation: React.FC<BottomNavigationProps> = ({
  activeTab,
  onTabChange,
  cartCount = 0,
}) => {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-[#E8E8E8] safe-area-bottom z-50">
      <div className="max-w-[430px] mx-auto flex items-center justify-around py-2">
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          const Icon = isActive ? item.activeIcon : item.icon;

          return (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className="flex flex-col items-center gap-0.5 py-1 px-3 min-w-[56px] relative"
            >
              <div className="relative">
                <Icon
                  size={24}
                  color={isActive ? '#1A1A1A' : '#808080'}
                />
                {item.id === 'cart' && cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 min-w-[16px] h-4 px-1 flex items-center justify-center bg-[#F5A623] text-white text-[10px] font-bold rounded-full">
                    {cartCount > 99 ? '99+' : cartCount}
                  </span>
                )}
              </div>
              <span
                className={`text-[10px] ${
                  isActive ? 'text-[#1A1A1A] font-semibold' : 'text-[#808080]'
                }`}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};

export default BottomNavigation;
