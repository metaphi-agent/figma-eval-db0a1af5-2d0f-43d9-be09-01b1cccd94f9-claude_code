import React from 'react';
import { ChevronRightIcon, ProfileIcon } from '../components/ui/Icons';
import { Button } from '../components/ui/Button';

interface ProfilePageProps {
  onBack?: () => void;
}

interface MenuItem {
  id: string;
  label: string;
  icon: string;
}

const menuItems: MenuItem[] = [
  { id: 'profile', label: 'Profile', icon: '👤' },
  { id: 'orders', label: 'My Orders', icon: '📦' },
  { id: 'aesthetic', label: 'Know your Aesthetic Style', icon: '🎨' },
  { id: 'chat', label: 'Chat with Us', icon: '💬' },
  { id: 'privacy', label: 'Privacy Policy', icon: '🔒' },
  { id: 'terms', label: 'Terms and Conditions', icon: '📄' },
  { id: 'rate', label: 'Rate App', icon: '⭐' },
];

export const ProfilePage: React.FC<ProfilePageProps> = ({ onBack }) => {
  return (
    <div className="min-h-screen bg-white pb-20">
      {/* Header */}
      <div className="sticky top-0 bg-white z-40 px-4 py-4 border-b border-[#E8E8E8]">
        <h1 className="text-lg font-semibold text-[#1A1A1A]">My Account</h1>
      </div>

      {/* Menu Items */}
      <div className="divide-y divide-[#E8E8E8]">
        {menuItems.map((item) => (
          <button
            key={item.id}
            className="w-full flex items-center justify-between px-4 py-4 hover:bg-[#F5F5F5] transition-colors"
          >
            <div className="flex items-center gap-3">
              <span className="text-lg">{item.icon}</span>
              <span className="text-sm font-medium text-[#1A1A1A]">{item.label}</span>
            </div>
            <ChevronRightIcon size={20} color="#808080" />
          </button>
        ))}
      </div>

      {/* Logout Button */}
      <div className="px-4 py-6">
        <Button variant="outline" fullWidth>
          Logout
        </Button>
      </div>

      {/* App Version */}
      <div className="px-4 pb-4">
        <p className="text-xs text-[#808080] text-center">Version 1.0.0</p>
      </div>
    </div>
  );
};

export default ProfilePage;
