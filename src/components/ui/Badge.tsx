import React from 'react';

interface BadgeProps {
  variant?: 'new' | 'sale' | 'luxury' | 'default';
  children: React.ReactNode;
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  variant = 'default',
  children,
  className = '',
}) => {
  const variants = {
    new: 'bg-[#1A1A1A] text-white',
    sale: 'bg-[#C85A3C] text-white',
    luxury: 'bg-[#1A1A1A] text-white',
    default: 'bg-[#F5F5F5] text-[#1A1A1A]',
  };

  return (
    <span
      className={`
        inline-flex items-center px-2 py-0.5 rounded text-xs font-semibold
        ${variants[variant]}
        ${className}
      `}
    >
      {children}
    </span>
  );
};

export default Badge;
