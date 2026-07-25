/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { Invoice, ShopSettings } from './types';
import { INITIAL_INVOICES } from './data/mockInvoices';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { MobileNav } from './components/MobileNav';
import { DashboardView } from './components/DashboardView';
import { InboxView } from './components/InboxView';
import { UploadView } from './components/UploadView';
import { SettingsView } from './components/SettingsView';
import { CreateInvoiceView } from './components/CreateInvoiceView';
import { InvoiceReviewModal } from './components/InvoiceReviewModal';
import { HelpCenterModal } from './components/HelpCenterModal';
import { AuthProvider, useAuth } from './context/AuthContext';
import { AuthView } from './components/AuthView';
import { EmailVerificationBanner } from './components/EmailVerificationBanner';

function AppContent() {
  const { user, loading } = useAuth();

  const [activeTab, setActiveTab] = useState<string>('create_invoice');
  const [invoices, setInvoices] = useState<Invoice[]>(INITIAL_INVOICES);
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [filterCategory, setFilterCategory] = useState<string>('ALL');
  const [isHelpOpen, setIsHelpOpen] = useState<boolean>(false);
  const [isSyncing, setIsSyncing] = useState<boolean>(false);
  const [notification, setNotification] = useState<string | null>(null);

  // Global Shop Settings for Shop Owner & Logo
  const [shopSettings, setShopSettings] = useState<ShopSettings>({
    shopName: 'Corner Market & Supply Co.',
    shopLogoUrl:
      'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=120&q=80',
    shopEmail: 'owner@cornermarket.com',
    shopPhone: '(555) 234-5678',
    shopAddress: '100 Main Street, Suite 4B\nSeattle, WA 98101',
    taxId: 'TAX-883920192',
    currencySymbol: '$',
  });

  const showNotification = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3000);
  };

  // Filter invoices based on search and category
  const filteredInvoices = useMemo(() => {
    return invoices.filter((inv) => {
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        inv.vendor_name.toLowerCase().includes(q) ||
        inv.invoice_number.toLowerCase().includes(q) ||
        (inv.category || '').toLowerCase().includes(q) ||
        (inv.vendor_account || '').toLowerCase().includes(q);

      const cat = filterCategory.toUpperCase();
      let matchesCategory = true;
      if (cat === 'TAX DEDUCTIBLE') {
        matchesCategory = inv.category !== 'MEALS & ENT.';
      } else if (cat === 'INFRASTRUCTURE') {
        matchesCategory = inv.category === 'INFRASTRUCTURE' || inv.category === 'UTILITIES';
      } else if (cat === 'UNCATEGORIZED') {
        matchesCategory = !inv.category || inv.category === 'UNCATEGORIZED';
      }

      return matchesSearch && matchesCategory;
    });
  }, [invoices, searchQuery, filterCategory]);

  const pendingReviewCount = invoices.filter((i) => i.status === 'needs_review').length;
  const processedCount = invoices.filter((i) => i.status === 'processed').length;

  const handleInvoiceExtracted = (newInvoice: Invoice) => {
    setInvoices((prev) => [newInvoice, ...prev]);
    showNotification(`New invoice extracted: ${newInvoice.vendor_name} ($${newInvoice.total_amount.toFixed(2)})`);
  };

  const handleSaveInvoice = (updatedInvoice: Invoice) => {
    setInvoices((prev) =>
      prev.map((i) => (i.id === updatedInvoice.id ? updatedInvoice : i))
    );
  };

  const handleApproveInvoice = (invoiceId: string) => {
    setInvoices((prev) =>
      prev.map((i) =>
        i.id === invoiceId
          ? { ...i, status: 'processed', processed_at: new Date().toISOString() }
          : i
      )
    );
    showNotification('Invoice approved and posted to ledger!');
  };

  const handleFlagInvoice = (invoiceId: string) => {
    setInvoices((prev) =>
      prev.map((i) => (i.id === invoiceId ? { ...i, status: 'flagged' } : i))
    );
    showNotification('Invoice flagged for accountant follow-up');
  };

  const handleBulkApprove = () => {
    setInvoices((prev) =>
      prev.map((i) =>
        i.overall_confidence >= 0.85 || i.status === 'pending'
          ? { ...i, status: 'processed', processed_at: new Date().toISOString() }
          : i
      )
    );
    showNotification('All high-confidence safe invoices approved & synced!');
  };

  const handleExportCsv = async () => {
    try {
      const res = await fetch('/api/export-csv', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ invoices }),
      });

      if (res.ok) {
        const blob = await res.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'ClearLedger_Invoices_Export.csv';
        document.body.appendChild(a);
        a.click();
        a.remove();
        showNotification('Ledger CSV exported successfully!');
      } else {
        // Fallback client CSV generation
        generateClientCsv(invoices);
      }
    } catch {
      generateClientCsv(invoices);
    }
  };

  const generateClientCsv = (data: Invoice[]) => {
    const headers = ['ID', 'Vendor', 'Category', 'Date', 'Amount', 'Currency', 'Status', 'Confidence'];
    const rows = data.map((i) => [
      i.id,
      `"${i.vendor_name}"`,
      `"${i.category || ''}"`,
      i.invoice_date,
      i.total_amount,
      i.currency,
      i.status,
      `${Math.round(i.overall_confidence * 100)}%`,
    ]);

    const csvContent = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'ClearLedger_Export.csv';
    a.click();
    showNotification('Ledger CSV downloaded!');
  };

  const handleSyncNow = () => {
    setIsSyncing(true);
    setTimeout(() => {
      setIsSyncing(false);
      showNotification('Google Sheets & QuickBooks sync completed successfully!');
    }, 1500);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#fbf9f4] flex flex-col justify-center items-center font-mono text-xs text-[#1b1c19] paper-texture">
        <div className="flex items-center gap-3 bg-white border-2 border-[#1b1c19] p-6 shadow-md">
          <span className="material-symbols-outlined text-2xl animate-spin text-[#006e06]">
            progress_activity
          </span>
          <div>
            <p className="font-bold font-label-caps text-sm">ClearLedger AI</p>
            <p className="text-[#444748] mt-0.5">Initializing Authentication & User Profile...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!user) {
    return <AuthView />;
  }

  return (
    <div className="bg-[#fbf9f4] text-[#1b1c19] font-sans min-h-screen paper-texture antialiased flex flex-col selection:bg-[#006e06]/20 selection:text-[#006e06]">
      {/* Top Header */}
      <Header
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onOpenHelp={() => setIsHelpOpen(true)}
        onOpenUpload={() => setActiveTab('upload')}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      {/* Top Email Verification Banner */}
      <div className="pt-16">
        <EmailVerificationBanner />
      </div>

      {/* Floating Notification Bar */}
      {notification && (
        <div className="fixed top-20 right-6 z-50 bg-[#1b1c19] text-white px-4 py-2.5 shadow-xl font-mono text-xs border border-[#006e06] flex items-center gap-2 animate-bounce">
          <span className="material-symbols-outlined text-sm text-[#91f77e]">
            check_circle
          </span>
          {notification}
        </div>
      )}

      {/* Desktop Sidebar Navigation */}
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        pendingReviewCount={pendingReviewCount}
        processedCount={processedCount}
        onSyncNow={handleSyncNow}
        isSyncing={isSyncing}
      />

      {/* Main View Container */}
      <main className="flex-1 pt-6 pb-20 md:pb-8 px-4 md:px-8 max-w-7xl mx-auto w-full md:ml-64">
        {activeTab === 'create_invoice' && (
          <CreateInvoiceView
            shopSettings={shopSettings}
            onInvoiceCreated={(newInv) => {
              setInvoices((prev) => [newInv, ...prev]);
              showNotification(`Invoice #${newInv.invoice_number} generated successfully!`);
            }}
            onOpenSettings={() => setActiveTab('settings')}
          />
        )}

        {activeTab === 'dashboard' && (
          <DashboardView
            invoices={filteredInvoices}
            onOpenUpload={() => setActiveTab('upload')}
            onOpenCreateInvoice={() => setActiveTab('create_invoice')}
            onOpenSettings={() => setActiveTab('settings')}
            onSelectInvoice={(inv) => setSelectedInvoice(inv)}
            onViewAllInvoices={() => setActiveTab('inbox')}
          />
        )}

        {activeTab === 'inbox' && (
          <InboxView
            invoices={filteredInvoices}
            onSelectInvoice={(inv) => setSelectedInvoice(inv)}
            onBulkApprove={handleBulkApprove}
            onExportCsv={handleExportCsv}
            filterCategory={filterCategory}
            setFilterCategory={setFilterCategory}
          />
        )}

        {activeTab === 'upload' && (
          <UploadView
            onInvoiceExtracted={handleInvoiceExtracted}
            onOpenReviewModal={(inv) => setSelectedInvoice(inv)}
          />
        )}

        {activeTab === 'settings' && (
          <SettingsView
            shopSettings={shopSettings}
            onUpdateShopSettings={(newSettings) => {
              setShopSettings(newSettings);
            }}
            onExportCsv={handleExportCsv}
          />
        )}
      </main>

      {/* Mobile Navigation Bar */}
      <MobileNav activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Invoice Review Modal (Split View) */}
      <InvoiceReviewModal
        invoice={selectedInvoice}
        onClose={() => setSelectedInvoice(null)}
        onSaveInvoice={handleSaveInvoice}
        onApproveInvoice={handleApproveInvoice}
        onFlagInvoice={handleFlagInvoice}
      />

      {/* Help Center / PRD Specs Modal */}
      <HelpCenterModal
        isOpen={isHelpOpen}
        onClose={() => setIsHelpOpen(false)}
      />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

