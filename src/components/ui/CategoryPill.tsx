import React from 'react';
import { CloseIcon } from './Icons';

interface CategoryPillProps {
  label: string;
  active?: boolean;
  removable?: boolean;
  onClick?: () => void;
  onRemove?: () => void;
  className?: string;
}

export const CategoryPill: React.FC<CategoryPillProps> = ({
  label,
  active = false,
  removable = false,
  onClick,
  onRemove,
  className = '',
}) => {
  return (
    <button
      onClick={onClick}
      className={`
        inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-sm font-medium
        transition-colors duration-150 whitespace-nowrap
        ${active
          ? 'bg-[#1A1A1A] text-white'
          : 'bg-[#F5F5F5] text-[#1A1A1A] hover:bg-[#E8E8E8]'
        }
        ${className}
      `}
    >
      {label}
      {removable && (
        <span
          onClick={(e) => {
            e.stopPropagation();
            onRemove?.();
          }}
          className="ml-1 cursor-pointer"
        >
          <CloseIcon size={14} />
        </span>
      )}
    </button>
  );
};

export default CategoryPill;
