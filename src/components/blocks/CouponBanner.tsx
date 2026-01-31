import React from 'react';

interface CouponBannerProps {
  text: string;
  actionText?: string;
  onActionClick?: () => void;
  className?: string;
}

export const CouponBanner: React.FC<CouponBannerProps> = ({
  text,
  actionText = 'Apply coupon',
  onActionClick,
  className = '',
}) => {
  return (
    <div
      className={`
        flex items-center justify-between px-4 py-3
        bg-[#FFF5E6] border border-[#F5A623]/20 rounded-lg
        ${className}
      `}
    >
      <span className="text-sm text-[#1A1A1A]">{text}</span>
      <button
        onClick={onActionClick}
        className="text-sm font-semibold text-[#1A1A1A] border border-[#1A1A1A] px-3 py-1.5 rounded-lg hover:bg-[#1A1A1A] hover:text-white transition-colors"
      >
        {actionText}
      </button>
    </div>
  );
};

export default CouponBanner;
