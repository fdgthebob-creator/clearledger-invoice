import React from 'react';

interface MobileNavProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const MobileNav: React.FC<MobileNavProps> = ({ activeTab, setActiveTab }) => {
  const tabs = [
    { id: 'create_invoice', label: 'CREATE', icon: 'edit_note' },
    { id: 'dashboard', label: 'DASHBOARD', icon: 'dashboard' },
    { id: 'inbox', label: 'HISTORY', icon: 'inbox' },
    { id: 'upload', label: 'UPLOAD', icon: 'upload_file' },
    { id: 'settings', label: 'SETTINGS', icon: 'storefront' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-[#fbf9f4] border-t border-[#1b1c19]/10 md:hidden h-16 flex justify-around items-center px-4">
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex flex-col items-center justify-center py-1.5 px-3 transition-all ${
              isActive
                ? 'text-[#000000] border-t-2 border-[#000000] font-bold scale-100'
                : 'text-[#444748] hover:text-[#1b1c19] scale-95'
            }`}
          >
            <span
              className="material-symbols-outlined text-xl"
              style={{ fontVariationSettings: isActive ? "'FILL' 1" : "'FILL' 0" }}
            >
              {tab.icon}
            </span>
            <span className="font-label-caps text-[10px] mt-0.5">{tab.label}</span>
          </button>
        );
      })}
    </nav>
  );
};
