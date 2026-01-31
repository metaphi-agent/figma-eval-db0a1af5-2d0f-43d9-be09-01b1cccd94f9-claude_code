import React from 'react';
import { SearchIcon, BellIcon, ArrowLeftIcon, ShareIcon } from '../ui/Icons';
import { ToggleTabs } from '../ui/ToggleTabs';

interface HeaderProps {
  variant?: 'home' | 'back' | 'search';
  title?: string;
  showNotification?: boolean;
  showShare?: boolean;
  activeTab?: string;
  onTabChange?: (tab: string) => void;
  onBack?: () => void;
  onSearch?: () => void;
  onNotification?: () => void;
  onShare?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  variant = 'home',
  title,
  showNotification = true,
  showShare = false,
  activeTab = 'inspiration',
  onTabChange,
  onBack,
  onSearch,
  onNotification,
  onShare,
}) => {
  if (variant === 'home') {
    return (
      <header className="sticky top-0 bg-white z-40 px-4 py-3 border-b border-[#E8E8E8]">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <span className="text-2xl font-bold text-[#F5A623]" style={{ fontStyle: 'italic' }}>
              oker
            </span>
          </div>

          {/* Toggle Tabs */}
          <ToggleTabs
            tabs={[
              { id: 'inspiration', label: 'Inspiration' },
              { id: 'shop', label: 'Shop' },
            ]}
            activeTab={activeTab}
            onChange={onTabChange || (() => {})}
          />

          {/* Actions */}
          <div className="flex items-center gap-2">
            <button
              onClick={onSearch}
              className="p-2 hover:bg-[#F5F5F5] rounded-full transition-colors"
            >
              <SearchIcon size={20} color="#1A1A1A" />
            </button>
            {showNotification && (
              <button
                onClick={onNotification}
                className="p-2 hover:bg-[#F5F5F5] rounded-full transition-colors relative"
              >
                <BellIcon size={20} color="#1A1A1A" />
              </button>
            )}
          </div>
        </div>
      </header>
    );
  }

  if (variant === 'back') {
    return (
      <header className="sticky top-0 bg-white z-40 px-4 py-3 border-b border-[#E8E8E8]">
        <div className="flex items-center justify-between">
          <button
            onClick={onBack}
            className="p-2 -ml-2 hover:bg-[#F5F5F5] rounded-full transition-colors"
          >
            <ArrowLeftIcon size={24} color="#1A1A1A" />
          </button>

          {title && (
            <div className="absolute left-1/2 -translate-x-1/2">
              <span className="text-sm font-semibold text-[#1A1A1A] uppercase tracking-wide">
                {title}
              </span>
            </div>
          )}

          <div className="flex items-center gap-2">
            {showShare && (
              <button
                onClick={onShare}
                className="p-2 hover:bg-[#F5F5F5] rounded-full transition-colors"
              >
                <ShareIcon size={20} color="#1A1A1A" />
              </button>
            )}
          </div>
        </div>
      </header>
    );
  }

  return (
    <header className="sticky top-0 bg-white z-40 px-4 py-3 border-b border-[#E8E8E8]">
      <div className="flex items-center gap-3">
        <button
          onClick={onBack}
          className="p-2 -ml-2 hover:bg-[#F5F5F5] rounded-full transition-colors"
        >
          <ArrowLeftIcon size={24} color="#1A1A1A" />
        </button>
        <div className="flex-1 relative">
          <SearchIcon size={18} color="#808080" className="absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search for anything"
            className="w-full pl-10 pr-4 py-2.5 bg-[#F5F5F5] rounded-lg text-sm placeholder:text-[#808080] focus:outline-none focus:ring-2 focus:ring-[#F5A623]/20"
          />
        </div>
      </div>
    </header>
  );
};

export default Header;
