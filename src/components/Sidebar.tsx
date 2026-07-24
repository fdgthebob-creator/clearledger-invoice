import React from 'react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  pendingReviewCount: number;
  processedCount: number;
  onSyncNow: () => void;
  isSyncing: boolean;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  setActiveTab,
  pendingReviewCount,
  processedCount,
  onSyncNow,
  isSyncing,
}) => {
  return (
    <aside className="hidden md:flex fixed left-0 top-16 h-[calc(100vh-64px)] w-64 bg-[#f5f3ee] border-r border-[#1b1c19]/10 flex-col py-6 px-4 z-40 overflow-y-auto">
      <div className="mb-6 px-1">
        <p className="font-label-caps text-[10px] text-[#444748] opacity-70 mb-2">
          NAVIGATION
        </p>
        <div className="flex items-center gap-2 pb-3 border-b border-[#1b1c19]/10">
          <div className="w-9 h-9 bg-[#000000] text-white flex items-center justify-center font-bold text-xs">
            MB
          </div>
          <div>
            <p className="font-label-caps text-[11px] text-[#000000] leading-tight">
              MASTER BOOKKEEPER
            </p>
            <p className="text-[10px] text-[#006e06] font-mono font-semibold">
              GROWTH PLAN (ACTIVE)
            </p>
          </div>
        </div>
      </div>

      <nav className="space-y-1 flex-1">
        {/* Create Invoice Prominent Button */}
        <button
          onClick={() => setActiveTab('create_invoice')}
          className={`w-full flex items-center justify-between px-3 py-2.5 text-left mb-2 transition-all ${
            activeTab === 'create_invoice'
              ? 'bg-[#006e06] text-white font-bold shadow-xs'
              : 'bg-[#006e06]/10 text-[#006e06] hover:bg-[#006e06] hover:text-white border border-[#006e06]'
          }`}
        >
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-xl">edit_note</span>
            <span className="font-label-caps text-xs tracking-wide">Create Invoice</span>
          </div>
          <span className="material-symbols-outlined text-sm">arrow_forward</span>
        </button>

        <button
          onClick={() => setActiveTab('dashboard')}
          className={`w-full flex items-center gap-3 px-3 py-2 text-left transition-all ${
            activeTab === 'dashboard'
              ? 'bg-[#e4e2dd] text-[#000000] font-semibold border-l-4 border-[#000000] translate-x-1'
              : 'text-[#444748] hover:bg-[#eae8e3]'
          }`}
        >
          <span className="material-symbols-outlined text-lg">dashboard</span>
          <span className="font-sans text-sm">Dashboard</span>
        </button>

        <button
          onClick={() => setActiveTab('inbox')}
          className={`w-full flex items-center justify-between px-3 py-2 text-left transition-all ${
            activeTab === 'inbox'
              ? 'bg-[#e4e2dd] text-[#000000] font-semibold border-l-4 border-[#000000] translate-x-1'
              : 'text-[#444748] hover:bg-[#eae8e3]'
          }`}
        >
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-lg">inbox</span>
            <span className="font-sans text-sm">Invoice History</span>
          </div>
          {pendingReviewCount > 0 && (
            <span className="px-1.5 py-0.5 bg-[#ed4a15]/10 text-[#ed4a15] border border-[#ed4a15] text-[10px] font-bold font-mono">
              {pendingReviewCount}
            </span>
          )}
        </button>

        <button
          onClick={() => setActiveTab('upload')}
          className={`w-full flex items-center gap-3 px-3 py-2 text-left transition-all ${
            activeTab === 'upload'
              ? 'bg-[#e4e2dd] text-[#000000] font-semibold border-l-4 border-[#000000] translate-x-1'
              : 'text-[#444748] hover:bg-[#eae8e3]'
          }`}
        >
          <span className="material-symbols-outlined text-lg">upload_file</span>
          <span className="font-sans text-sm">AI Invoice Upload</span>
        </button>

        <button
          onClick={() => setActiveTab('settings')}
          className={`w-full flex items-center gap-3 px-3 py-2 text-left transition-all ${
            activeTab === 'settings'
              ? 'bg-[#e4e2dd] text-[#000000] font-semibold border-l-4 border-[#000000] translate-x-1'
              : 'text-[#444748] hover:bg-[#eae8e3]'
          }`}
        >
          <span className="material-symbols-outlined text-lg">storefront</span>
          <span className="font-sans text-sm">Shop Logo & Settings</span>
        </button>

        <div className="pt-4 mt-4 border-t border-[#1b1c19]/10">
          <p className="font-label-caps text-[10px] text-[#444748] opacity-70 mb-2 px-1">
            ACCOUNTING FILTER
          </p>
          <div className="space-y-1 text-xs">
            <button
              onClick={() => setActiveTab('inbox')}
              className="w-full text-left px-3 py-1.5 text-[#444748] hover:bg-[#eae8e3] flex items-center justify-between"
            >
              <span>Processed Invoices</span>
              <span className="font-mono text-[11px] text-[#006e06] font-bold">
                {processedCount}
              </span>
            </button>
            <button
              onClick={() => setActiveTab('inbox')}
              className="w-full text-left px-3 py-1.5 text-[#444748] hover:bg-[#eae8e3]"
            >
              Tax Deductible Expenses
            </button>
            <button
              onClick={() => setActiveTab('inbox')}
              className="w-full text-left px-3 py-1.5 text-[#444748] hover:bg-[#eae8e3]"
            >
              Infrastructure & Cloud
            </button>
          </div>
        </div>
      </nav>

      {/* Sync Status Box */}
      <div className="mt-auto pt-4 border-t border-[#1b1c19]/10 space-y-3">
        <div className="bg-[#000000] text-white p-3">
          <div className="flex justify-between items-center mb-1">
            <p className="font-label-caps text-[10px] opacity-70">
              QUICKBOOKS & SHEETS
            </p>
            <span className="w-2 h-2 rounded-full bg-[#91f77e] animate-pulse"></span>
          </div>
          <p className="font-data-sm text-xs font-mono">Next Auto-Sync: 5:00 PM</p>
          <button
            onClick={onSyncNow}
            disabled={isSyncing}
            className="mt-2.5 w-full border border-white py-1 font-label-caps text-[10px] uppercase hover:bg-white hover:text-[#000000] transition-colors disabled:opacity-50"
          >
            {isSyncing ? 'SYNCING TO SHEETS...' : 'SYNC NOW'}
          </button>
        </div>

        <div className="bg-[#f0eee9] p-2.5 border border-[#1b1c19]/10">
          <p className="font-label-caps text-[10px] text-[#444748] mb-1">MONTHLY CAPACITY</p>
          <div className="w-full h-1.5 bg-[#e4e2dd] mb-1 overflow-hidden">
            <div className="h-full bg-[#006e06] w-[76%]"></div>
          </div>
          <p className="font-data-sm text-[10px] text-[#1b1c19] font-mono">
            382 of 500 Invoices (76%)
          </p>
        </div>
      </div>
    </aside>
  );
};
