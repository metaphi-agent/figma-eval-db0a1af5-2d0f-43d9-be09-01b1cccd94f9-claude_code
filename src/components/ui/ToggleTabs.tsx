import React from 'react';

interface Tab {
  id: string;
  label: string;
}

interface ToggleTabsProps {
  tabs: Tab[];
  activeTab: string;
  onChange: (tabId: string) => void;
  className?: string;
}

export const ToggleTabs: React.FC<ToggleTabsProps> = ({
  tabs,
  activeTab,
  onChange,
  className = '',
}) => {
  return (
    <div
      className={`
        inline-flex items-center bg-[#F5F5F5] rounded-full p-1
        ${className}
      `}
    >
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onChange(tab.id)}
          className={`
            px-4 py-2 rounded-full text-sm font-medium transition-all duration-200
            ${activeTab === tab.id
              ? 'bg-[#1A1A1A] text-white'
              : 'text-[#808080] hover:text-[#1A1A1A]'
            }
          `}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
};

export default ToggleTabs;
