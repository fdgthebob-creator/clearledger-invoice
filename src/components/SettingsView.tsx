import React, { useState } from 'react';
import { ShopSettings } from '../types';

interface SettingsViewProps {
  shopSettings: ShopSettings;
  onUpdateShopSettings: (newSettings: ShopSettings) => void;
  onExportCsv: () => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({
  shopSettings,
  onUpdateShopSettings,
  onExportCsv,
}) => {
  const [qbConnected, setQbConnected] = useState(true);
  const [sheetsConnected, setSheetsConnected] = useState(true);
  const [activePlan, setActivePlan] = useState<'starter' | 'growth' | 'pro'>('growth');
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  // Shop Form State
  const [shopName, setShopName] = useState(shopSettings.shopName || 'Corner Market & Supply');
  const [shopLogoUrl, setShopLogoUrl] = useState(shopSettings.shopLogoUrl || '');
  const [shopEmail, setShopEmail] = useState(shopSettings.shopEmail || 'owner@cornermarket.com');
  const [shopPhone, setShopPhone] = useState(shopSettings.shopPhone || '(555) 234-5678');
  const [shopAddress, setShopAddress] = useState(
    shopSettings.shopAddress || '100 Main Street, Suite 4B\nSeattle, WA 98101'
  );
  const [taxId, setTaxId] = useState(shopSettings.taxId || 'TAX-883920192');

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3000);
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (reader.result) {
          setShopLogoUrl(reader.result.toString());
          showToast('New shop logo uploaded!');
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSaveShopSettings = (e: React.FormEvent) => {
    e.preventDefault();
    const updated: ShopSettings = {
      shopName,
      shopLogoUrl,
      shopEmail,
      shopPhone,
      shopAddress,
      taxId,
      currencySymbol: '$',
    };
    onUpdateShopSettings(updated);
    showToast('Shop branding & logo saved! Applied to all generated invoices.');
  };

  // Preset sample logos for quick testing
  const presetLogos = [
    {
      name: 'Apex Modern',
      url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=120&q=80',
    },
    {
      name: 'Eco Brand',
      url: 'https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?auto=format&fit=crop&w=120&q=80',
    },
    {
      name: 'Tech Studio',
      url: 'https://images.unsplash.com/photo-1572021335469-31706a17aaef?auto=format&fit=crop&w=120&q=80',
    },
  ];

  return (
    <div className="space-y-8 pb-12 max-w-5xl mx-auto">
      {/* Toast Notification */}
      {toastMsg && (
        <div className="fixed top-20 right-6 z-50 bg-[#006e06] text-white px-4 py-3 border border-black shadow-lg font-mono text-xs flex items-center gap-2">
          <span className="material-symbols-outlined text-base">check_circle</span>
          {toastMsg}
        </div>
      )}

      {/* Header */}
      <section className="border-b border-[#1b1c19]/10 pb-4">
        <p className="font-label-caps text-xs text-[#006e06] font-bold mb-1">SHOP BRANDING & SETTINGS</p>
        <h2 className="font-display-md text-3xl sm:text-4xl text-[#1b1c19]">
          Shop Logo & Profile Settings
        </h2>
        <p className="text-xs text-[#444748] mt-1">
          Upload your shop logo and business details here. All generated invoices will automatically feature your logo!
        </p>
      </section>

      {/* SECTION 1: SHOP OWNER & LOGO SETUP */}
      <div className="bg-[#ffffff] border-2 border-[#1b1c19] p-6 space-y-6 shadow-sm">
        <div className="flex justify-between items-center border-b border-[#1b1c19]/10 pb-3">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-2xl text-[#006e06]">storefront</span>
            <h3 className="font-headline-sm text-lg text-[#1b1c19] font-bold">
              1. Shop Logo & Owner Branding
            </h3>
          </div>
          <span className="font-mono text-xs bg-[#006e06]/10 text-[#006e06] px-2 py-0.5 border border-[#006e06] font-bold">
            INVOICE AUTO-STAMP
          </span>
        </div>

        <form onSubmit={handleSaveShopSettings} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
            {/* Logo Preview & Upload Box */}
            <div className="bg-[#fbf9f4] border border-[#1b1c19]/20 p-5 text-center space-y-4">
              <span className="font-label-caps text-xs text-[#1b1c19] font-bold block">
                YOUR SHOP LOGO
              </span>

              {/* Logo Frame */}
              <div className="w-32 h-32 mx-auto bg-white border-2 border-dashed border-[#1b1c19]/30 flex items-center justify-center relative overflow-hidden p-2 group">
                {shopLogoUrl ? (
                  <img
                    src={shopLogoUrl}
                    alt="Shop Logo Preview"
                    className="max-w-full max-h-full object-contain"
                  />
                ) : (
                  <div className="text-center p-2">
                    <span className="material-symbols-outlined text-3xl text-[#444748]">
                      add_photo_alternate
                    </span>
                    <p className="text-[10px] text-[#444748] font-mono mt-1">No Logo Uploaded</p>
                  </div>
                )}
              </div>

              {/* Upload Input Button */}
              <div>
                <label className="bg-[#000000] text-white text-xs font-label-caps px-4 py-2 hover:opacity-85 transition-opacity inline-block cursor-pointer font-bold">
                  📁 UPLOAD LOGO FILE
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleLogoUpload}
                    className="hidden"
                  />
                </label>
                <p className="text-[10px] text-[#444748] mt-1.5">
                  PNG, JPG, WebP or SVG up to 5MB
                </p>
              </div>

              {/* Preset Sample Logos */}
              <div className="border-t border-[#1b1c19]/10 pt-3">
                <span className="font-label-caps text-[10px] text-[#444748] block mb-2">
                  OR CHOOSE SAMPLE LOGO:
                </span>
                <div className="flex justify-center gap-2">
                  {presetLogos.map((preset) => (
                    <button
                      key={preset.name}
                      type="button"
                      onClick={() => {
                        setShopLogoUrl(preset.url);
                        showToast(`Selected ${preset.name} logo`);
                      }}
                      className="w-10 h-10 border border-[#1b1c19]/20 hover:border-[#1b1c19] bg-white p-1 overflow-hidden cursor-pointer"
                      title={preset.name}
                    >
                      <img src={preset.url} alt={preset.name} className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Shop Information Form */}
            <div className="md:col-span-2 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="font-label-caps text-[11px] text-[#1b1c19] block mb-1">
                    SHOP / VENDOR NAME <span className="text-[#ed4a15]">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={shopName}
                    onChange={(e) => setShopName(e.target.value)}
                    className="w-full bg-[#fbf9f4] border border-[#1b1c19]/20 p-2.5 font-sans text-sm outline-none focus:bg-white focus:border-[#1b1c19]"
                    placeholder="e.g. Apex Coffee & Bakery"
                  />
                </div>

                <div>
                  <label className="font-label-caps text-[11px] text-[#1b1c19] block mb-1">
                    TAX / BUSINESS ID
                  </label>
                  <input
                    type="text"
                    value={taxId}
                    onChange={(e) => setTaxId(e.target.value)}
                    className="w-full bg-[#fbf9f4] border border-[#1b1c19]/20 p-2.5 font-mono text-sm outline-none focus:bg-white focus:border-[#1b1c19]"
                    placeholder="e.g. TAX-991823"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="font-label-caps text-[11px] text-[#1b1c19] block mb-1">
                    SHOP EMAIL
                  </label>
                  <input
                    type="email"
                    value={shopEmail}
                    onChange={(e) => setShopEmail(e.target.value)}
                    className="w-full bg-[#fbf9f4] border border-[#1b1c19]/20 p-2.5 font-sans text-sm outline-none focus:bg-white focus:border-[#1b1c19]"
                    placeholder="owner@myshop.com"
                  />
                </div>

                <div>
                  <label className="font-label-caps text-[11px] text-[#1b1c19] block mb-1">
                    SHOP PHONE NUMBER
                  </label>
                  <input
                    type="text"
                    value={shopPhone}
                    onChange={(e) => setShopPhone(e.target.value)}
                    className="w-full bg-[#fbf9f4] border border-[#1b1c19]/20 p-2.5 font-sans text-sm outline-none focus:bg-white focus:border-[#1b1c19]"
                    placeholder="(555) 019-2831"
                  />
                </div>
              </div>

              <div>
                <label className="font-label-caps text-[11px] text-[#1b1c19] block mb-1">
                  SHOP BUSINESS ADDRESS
                </label>
                <textarea
                  rows={2}
                  value={shopAddress}
                  onChange={(e) => setShopAddress(e.target.value)}
                  className="w-full bg-[#fbf9f4] border border-[#1b1c19]/20 p-2.5 font-sans text-sm outline-none focus:bg-white focus:border-[#1b1c19] resize-none"
                  placeholder="Street, Suite, City, State, ZIP"
                />
              </div>

              {/* Save Button */}
              <div className="pt-2">
                <button
                  type="submit"
                  className="bg-[#000000] text-white px-6 py-3 font-label-caps text-xs tracking-wider hover:opacity-85 transition-opacity flex items-center gap-2 cursor-pointer font-bold shadow-xs"
                >
                  <span className="material-symbols-outlined text-base">save</span>
                  SAVE SHOP LOGO & DETAILS
                </button>
              </div>
            </div>
          </div>
        </form>
      </div>

      {/* Section 2: Integrations (Google Sheets, QuickBooks, CSV) */}
      <div className="bg-[#ffffff] border border-[#1b1c19] p-6 space-y-6 shadow-xs">
        <div className="flex justify-between items-center border-b border-[#1b1c19]/10 pb-3">
          <h3 className="font-headline-sm text-lg text-[#1b1c19] font-bold">
            1. Accounting & Spreadsheet Integrations
          </h3>
          <span className="font-mono text-xs text-[#006e06]">AUTO-SYNC ACTIVE</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* QuickBooks Online */}
          <div className="border border-[#1b1c19]/20 p-4 bg-[#fbf9f4] flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-start mb-2">
                <span className="font-headline-sm text-base text-[#1b1c19] font-bold">
                  QuickBooks Online
                </span>
                <span
                  className={`px-2 py-0.5 text-[10px] font-mono font-bold ${
                    qbConnected
                      ? 'bg-[#006e06]/10 text-[#006e06] border border-[#006e06]'
                      : 'bg-[#444748]/10 text-[#444748]'
                  }`}
                >
                  {qbConnected ? 'CONNECTED' : 'DISCONNECTED'}
                </span>
              </div>
              <p className="text-xs text-[#444748] leading-relaxed mb-4">
                Pushes approved vendor invoices directly as unpaid Bills or Expenses.
              </p>
            </div>
            <button
              onClick={() => {
                setQbConnected(!qbConnected);
                showToast(qbConnected ? 'QuickBooks disconnected' : 'QuickBooks OAuth2 connected!');
              }}
              className="w-full py-2 bg-[#000000] text-white font-label-caps text-xs hover:opacity-85 transition-opacity cursor-pointer"
            >
              {qbConnected ? 'DISCONNECT QUICKBOOKS' : 'CONNECT QUICKBOOKS'}
            </button>
          </div>

          {/* Google Sheets API */}
          <div className="border border-[#1b1c19]/20 p-4 bg-[#fbf9f4] flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-start mb-2">
                <span className="font-headline-sm text-base text-[#1b1c19] font-bold">
                  Google Sheets Push
                </span>
                <span
                  className={`px-2 py-0.5 text-[10px] font-mono font-bold ${
                    sheetsConnected
                      ? 'bg-[#006e06]/10 text-[#006e06] border border-[#006e06]'
                      : 'bg-[#444748]/10 text-[#444748]'
                  }`}
                >
                  {sheetsConnected ? 'SYNCED' : 'PAUSED'}
                </span>
              </div>
              <p className="text-xs text-[#444748] leading-relaxed mb-4">
                Appends structured row entries to your master financial spreadsheet instantly.
              </p>
            </div>
            <button
              onClick={() => {
                setSheetsConnected(!sheetsConnected);
                showToast(sheetsConnected ? 'Google Sheets sync paused' : 'Google Sheets API connected!');
              }}
              className="w-full py-2 bg-[#000000] text-white font-label-caps text-xs hover:opacity-85 transition-opacity cursor-pointer"
            >
              {sheetsConnected ? 'PAUSE SHEETS SYNC' : 'ENABLE SHEETS SYNC'}
            </button>
          </div>

          {/* Direct CSV Export */}
          <div className="border border-[#1b1c19]/20 p-4 bg-[#fbf9f4] flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-start mb-2">
                <span className="font-headline-sm text-base text-[#1b1c19] font-bold">
                  CSV Ledger Export
                </span>
                <span className="px-2 py-0.5 bg-[#f0eee9] text-[#1b1c19] text-[10px] font-mono font-bold border border-[#1b1c19]/20">
                  READY
                </span>
              </div>
              <p className="text-xs text-[#444748] leading-relaxed mb-4">
                Download raw CSV ledger format for Excel, Xero, Wave, or manual bookkeeping.
              </p>
            </div>
            <button
              onClick={() => {
                onExportCsv();
                showToast('CSV Ledger file generated & downloaded!');
              }}
              className="w-full py-2 border border-[#1b1c19] text-[#1b1c19] font-label-caps text-xs hover:bg-[#eae8e3] transition-colors cursor-pointer font-bold"
            >
              DOWNLOAD CSV NOW
            </button>
          </div>
        </div>
      </div>

      {/* Section 2: Stripe Subscription & Usage Metering */}
      <div className="bg-[#ffffff] border border-[#1b1c19] p-6 space-y-6 shadow-xs">
        <div className="flex justify-between items-center border-b border-[#1b1c19]/10 pb-3">
          <div>
            <h3 className="font-headline-sm text-lg text-[#1b1c19] font-bold">
              2. Subscription Tier & Invoice Usage Metering
            </h3>
            <p className="text-xs text-[#444748]">
              Usage resets at the beginning of each billing cycle (30 days)
            </p>
          </div>
          <span className="font-mono text-sm text-[#006e06] font-bold">GROWTH TIER ($79/MO)</span>
        </div>

        {/* Metering Bar */}
        <div className="bg-[#f5f3ee] p-4 border border-[#1b1c19]/10 space-y-2">
          <div className="flex justify-between text-xs font-mono">
            <span className="text-[#1b1c19] font-bold">Invoices Processed This Cycle:</span>
            <span className="text-[#006e06] font-bold">382 / 500 Invoices (76.4%)</span>
          </div>
          <div className="w-full h-3 bg-[#e4e2dd] border border-[#1b1c19]/20 overflow-hidden">
            <div className="bg-[#006e06] h-full w-[76.4%]"></div>
          </div>
          <p className="text-[11px] text-[#444748]">
            Soft cap enabled: You will be notified before hitting 500 invoices.
          </p>
        </div>

        {/* Pricing Tier Comparison */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div
            onClick={() => setActivePlan('starter')}
            className={`border p-4 cursor-pointer transition-all ${
              activePlan === 'starter'
                ? 'border-2 border-[#1b1c19] bg-white shadow-xs'
                : 'border-[#1b1c19]/20 bg-[#fbf9f4]'
            }`}
          >
            <div className="font-label-caps text-xs text-[#444748]">STARTER</div>
            <div className="font-display-md text-2xl text-[#1b1c19] my-1">$29 / mo</div>
            <p className="text-xs text-[#444748] mb-3">Up to 100 invoices/month</p>
            <span className="text-[10px] font-mono text-[#444748] block">Single user</span>
          </div>

          <div
            onClick={() => setActivePlan('growth')}
            className={`border p-4 cursor-pointer transition-all relative ${
              activePlan === 'growth'
                ? 'border-2 border-[#1b1c19] bg-white shadow-xs'
                : 'border-[#1b1c19]/20 bg-[#fbf9f4]'
            }`}
          >
            <span className="absolute -top-2.5 right-3 bg-[#006e06] text-white px-2 py-0.5 text-[9px] font-mono font-bold">
              CURRENT PLAN
            </span>
            <div className="font-label-caps text-xs text-[#006e06] font-bold">GROWTH</div>
            <div className="font-display-md text-2xl text-[#1b1c19] my-1">$79 / mo</div>
            <p className="text-xs text-[#444748] mb-3">Up to 500 invoices/month</p>
            <span className="text-[10px] font-mono text-[#006e06] block font-bold">
              Multi-client support + QBO Sync
            </span>
          </div>

          <div
            onClick={() => setActivePlan('pro')}
            className={`border p-4 cursor-pointer transition-all ${
              activePlan === 'pro'
                ? 'border-2 border-[#1b1c19] bg-white shadow-xs'
                : 'border-[#1b1c19]/20 bg-[#fbf9f4]'
            }`}
          >
            <div className="font-label-caps text-xs text-[#444748]">PRO / AGENCY</div>
            <div className="font-display-md text-2xl text-[#1b1c19] my-1">$199 / mo</div>
            <p className="text-xs text-[#444748] mb-3">Up to 2,000 invoices/month</p>
            <span className="text-[10px] font-mono text-[#444748] block">
              Dedicated ingestion alias + API
            </span>
          </div>
        </div>
      </div>

      {/* Section 3: Workspace Members & Ingestion Setup */}
      <div className="bg-[#ffffff] border border-[#1b1c19] p-6 space-y-4 shadow-xs">
        <h3 className="font-headline-sm text-lg text-[#1b1c19] font-bold border-b border-[#1b1c19]/10 pb-2">
          3. Workspace Team & Roles
        </h3>

        <div className="space-y-2 text-xs font-mono">
          <div className="flex justify-between items-center p-2.5 bg-[#f5f3ee] border border-[#1b1c19]/10">
            <div>
              <span className="font-bold text-[#1b1c19]">Master Bookkeeper (You)</span>
              <span className="text-[#444748] block text-[10px]">khaliddayyan7@gmail.com</span>
            </div>
            <span className="px-2 py-0.5 bg-[#000000] text-white text-[10px]">OWNER / ADMIN</span>
          </div>

          <div className="flex justify-between items-center p-2.5 bg-[#f5f3ee] border border-[#1b1c19]/10">
            <div>
              <span className="font-bold text-[#1b1c19]">Devon (Senior Accountant)</span>
              <span className="text-[#444748] block text-[10px]">devon.bookkeeper@clearledger.ai</span>
            </div>
            <span className="px-2 py-0.5 bg-[#e4e2dd] text-[#1b1c19] text-[10px]">REVIEWER</span>
          </div>

          <div className="flex justify-between items-center p-2.5 bg-[#f5f3ee] border border-[#1b1c19]/10">
            <div>
              <span className="font-bold text-[#1b1c19]">Maria (Business Owner)</span>
              <span className="text-[#444748] block text-[10px]">maria@landscapingco.com</span>
            </div>
            <span className="px-2 py-0.5 bg-[#e4e2dd] text-[#1b1c19] text-[10px]">VIEWER</span>
          </div>
        </div>
      </div>
    </div>
  );
};
