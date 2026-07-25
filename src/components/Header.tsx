import React from 'react';
import { useAuth } from '../context/AuthContext';

interface HeaderProps {
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  onOpenHelp: () => void;
  onOpenUpload: () => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  searchQuery,
  setSearchQuery,
  onOpenHelp,
  onOpenUpload,
  activeTab,
  setActiveTab,
}) => {
  const { user, userProfile, logout } = useAuth();

  const getInitials = (name?: string, email?: string) => {
    if (name) {
      const parts = name.trim().split(' ');
      if (parts.length >= 2) {
        return (parts[0][0] + parts[1][0]).toUpperCase();
      }
      return name.slice(0, 2).toUpperCase();
    }
    if (email) {
      return email.slice(0, 2).toUpperCase();
    }
    return 'US';
  };

  const displayName = userProfile?.name || user?.displayName || user?.email?.split('@')[0] || 'User';
  const initials = getInitials(userProfile?.name || user?.displayName || undefined, user?.email || undefined);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#fde047] border-b border-[#1b1c19]/20 flex justify-between items-center px-4 md:px-8 h-16 shadow-xs">
      <div className="flex items-center gap-3">
        <button
          onClick={() => setActiveTab('dashboard')}
          className="material-symbols-outlined text-primary cursor-pointer hover:bg-black/10 p-1.5 transition-colors"
          title="Toggle Navigation Menu"
        >
          menu
        </button>
        <div
          onClick={() => setActiveTab('dashboard')}
          className="cursor-pointer flex items-center gap-2"
        >
          <h1 className="font-display-md text-2xl md:text-3xl text-[#1b1c19] tracking-tight font-semibold">
            ClearLedger AI
          </h1>
          <span className="hidden sm:inline-block px-2 py-0.5 bg-[#1b1c19]/10 text-[#1b1c19] border border-[#1b1c19] text-[10px] font-bold font-mono uppercase tracking-wider rounded-none">
            Gemini 3.6
          </span>
        </div>
      </div>

      <div className="flex items-center gap-3 md:gap-6">
        {/* Search input in header for desktop */}
        <div className="hidden md:flex items-center border border-[#1b1c19] px-3 py-1 bg-white">
          <span className="material-symbols-outlined text-sm mr-2 text-[#444748]">search</span>
          <input
            type="text"
            placeholder="Search Vendor, Client or ID..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-transparent border-none outline-none focus:ring-0 text-sm font-sans w-48 lg:w-56 text-[#1b1c19]"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="text-xs text-[#444748] hover:text-black ml-1"
            >
              ✕
            </button>
          )}
        </div>

        <button
          onClick={onOpenHelp}
          className="hidden md:flex font-label-caps text-xs text-[#1b1c19] hover:bg-black/10 transition-colors items-center gap-1 border border-transparent hover:border-[#1b1c19]/30 px-2 py-1 font-bold"
        >
          <span className="material-symbols-outlined text-sm">help_outline</span>
          HELP CENTER / PRD
        </button>

        <button
          onClick={() => setActiveTab('create_invoice')}
          className="bg-[#006e06] text-white font-label-caps text-xs px-3.5 py-1.5 flex items-center gap-1.5 hover:bg-[#005204] transition-colors font-bold cursor-pointer shadow-xs"
        >
          <span className="material-symbols-outlined text-sm">edit_note</span>
          + CREATE INVOICE
        </button>

        <button
          onClick={onOpenUpload}
          className="hidden sm:flex border border-[#1b1c19] bg-white text-[#1b1c19] font-label-caps text-xs px-3 py-1.5 items-center gap-1.5 hover:bg-black/5 transition-colors cursor-pointer font-bold"
        >
          <span className="material-symbols-outlined text-sm">upload_file</span>
          AI UPLOAD
        </button>

        {/* User Account Info & Sign Out */}
        <div className="flex items-center gap-2 border-l border-[#1b1c19]/20 pl-3">
          <div
            className="w-8 h-8 rounded-full bg-[#1b1c19] text-white flex items-center justify-center font-bold text-xs font-mono shrink-0"
            title={displayName}
          >
            {initials}
          </div>
          <div className="hidden lg:block text-left text-xs">
            <span className="font-bold text-[#1b1c19] block truncate max-w-[120px]">
              {displayName}
            </span>
            <span className="text-[10px] text-[#1b1c19]/70 font-mono block">
              {userProfile?.plan ? userProfile.plan.toUpperCase() : 'FREE'} PLAN
            </span>
          </div>

          <button
            onClick={logout}
            className="bg-white/80 border border-[#1b1c19] text-[#1b1c19] hover:bg-black hover:text-white px-2 py-1 font-label-caps text-[10px] font-bold transition-colors cursor-pointer flex items-center gap-1 ml-1"
            title="Sign Out"
          >
            <span className="material-symbols-outlined text-xs">logout</span>
            <span className="hidden sm:inline">LOG OUT</span>
          </button>
        </div>
      </div>
    </header>
  );
};

