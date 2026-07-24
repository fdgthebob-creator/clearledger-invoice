import React, { useState } from 'react';
import { Invoice } from '../types';

interface InboxViewProps {
  invoices: Invoice[];
  onSelectInvoice: (invoice: Invoice) => void;
  onBulkApprove: () => void;
  onExportCsv: () => void;
  filterCategory: string;
  setFilterCategory: (cat: string) => void;
}

export const InboxView: React.FC<InboxViewProps> = ({
  invoices,
  onSelectInvoice,
  onBulkApprove,
  onExportCsv,
  filterCategory,
  setFilterCategory,
}) => {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [bulkActionDone, setBulkActionDone] = useState(false);

  // Group invoices into Needs Review vs Safe to Trust
  const needsReviewInvoices = invoices.filter(
    (i) => i.status === 'needs_review' || i.overall_confidence < 0.85
  );
  const safeInvoices = invoices.filter(
    (i) => i.status !== 'needs_review' && i.overall_confidence >= 0.85
  );

  const pendingTotal = needsReviewInvoices.reduce((sum, i) => sum + i.total_amount, 0);
  const verifiedTotal = safeInvoices.reduce((sum, i) => sum + i.total_amount, 0);

  const handleToggleSelectAll = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.checked) {
      setSelectedIds(invoices.map((i) => i.id));
    } else {
      setSelectedIds([]);
    }
  };

  const handleToggleSelectOne = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter((i) => i !== id));
    } else {
      setSelectedIds([...selectedIds, id]);
    }
  };

  const handleTriggerBulkApprove = () => {
    onBulkApprove();
    setBulkActionDone(true);
    setTimeout(() => setBulkActionDone(false), 3000);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Top Quick Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {/* Card 1: Safe to Trust */}
        <div className="bg-[#ffffff] border border-[#1b1c19] p-5 relative overflow-hidden shadow-xs">
          <div className="absolute -right-3 -top-3 opacity-10 pointer-events-none">
            <span className="material-symbols-outlined text-8xl">verified_user</span>
          </div>
          <p className="font-label-caps text-xs uppercase text-[#444748] mb-1">
            Safe to Trust
          </p>
          <div className="flex items-baseline gap-2">
            <span className="font-display-md text-4xl text-[#1b1c19]">
              {safeInvoices.length}
            </span>
            <span className="font-label-caps text-xs text-[#006e06]">
              Ready for batch
            </span>
          </div>
          <div className="mt-3 inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#006e06]/10 border border-[#006e06] text-[#006e06] text-xs font-bold uppercase tracking-wider">
            <span
              className="material-symbols-outlined text-sm"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              check_circle
            </span>
            AI Verified
          </div>
        </div>

        {/* Card 2: Needs Review */}
        <div className="bg-[#ffffff] border border-[#1b1c19] p-5 flex flex-col justify-between">
          <div>
            <p className="font-label-caps text-xs uppercase text-[#444748] mb-1">
              Needs Review
            </p>
            <div className="flex items-baseline gap-2">
              <span className="font-display-md text-4xl text-[#ed4a15]">
                {needsReviewInvoices.length}
              </span>
              <span className="font-label-caps text-xs text-[#ed4a15]">
                Pencils Down
              </span>
            </div>
          </div>
          <div className="mt-4 w-full bg-[#eae8e3] h-1.5">
            <div className="bg-[#ed4a15] h-full w-2/5"></div>
          </div>
        </div>

        {/* Card 3: Quick Actions */}
        <div className="bg-[#ffffff] border border-[#1b1c19] p-5 flex flex-col justify-between">
          <p className="font-label-caps text-xs uppercase text-[#444748] mb-1">
            QUICK ACTIONS
          </p>
          <button
            onClick={handleTriggerBulkApprove}
            className={`w-full py-3 font-label-caps text-xs uppercase tracking-widest transition-all cursor-pointer ${
              bulkActionDone
                ? 'bg-[#006e06] text-white'
                : 'bg-[#000000] text-white hover:opacity-85'
            }`}
          >
            {bulkActionDone
              ? '✓ BATCH APPROVED & SYNCED'
              : `BULK APPROVE SAFE (${safeInvoices.length})`}
          </button>
        </div>
      </div>

      {/* Filter Tabs & Export Toolbar */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 bg-[#f5f3ee] p-3 border border-[#1b1c19]/10">
        <div className="flex flex-wrap gap-2">
          {['ALL', 'TAX DEDUCTIBLE', 'INFRASTRUCTURE', 'UNCATEGORIZED'].map((cat) => (
            <button
              key={cat}
              onClick={() => setFilterCategory(cat)}
              className={`px-3 py-1 text-xs font-label-caps transition-colors cursor-pointer ${
                filterCategory === cat
                  ? 'bg-[#000000] text-white font-bold'
                  : 'bg-[#ffffff] text-[#444748] hover:bg-[#eae8e3] border border-[#1b1c19]/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <button
          onClick={onExportCsv}
          className="font-label-caps text-xs text-[#1b1c19] underline hover:text-[#006e06] flex items-center gap-1 cursor-pointer"
        >
          <span className="material-symbols-outlined text-base">download</span>
          DOWNLOAD LEDGER CSV
        </button>
      </div>

      {/* Ledger Table */}
      <div className="bg-white border border-[#1b1c19] overflow-hidden shadow-xs">
        {/* Table Header */}
        <div className="grid grid-cols-12 gap-2 px-4 py-3 bg-[#f0eee9] border-b-2 border-[#1b1c19] items-center">
          <div className="col-span-1 flex items-center">
            <input
              type="checkbox"
              onChange={handleToggleSelectAll}
              checked={selectedIds.length === invoices.length && invoices.length > 0}
              className="rounded-none border-[#1b1c19] text-[#1b1c19] focus:ring-0 cursor-pointer"
            />
          </div>
          <div className="col-span-4 font-label-caps text-xs uppercase text-[#1b1c19]">
            Vendor & Description
          </div>
          <div className="col-span-2 font-label-caps text-xs uppercase text-right text-[#1b1c19]">
            Date
          </div>
          <div className="col-span-2 font-label-caps text-xs uppercase text-right text-[#1b1c19]">
            Amount
          </div>
          <div className="col-span-3 font-label-caps text-xs uppercase text-center text-[#1b1c19]">
            Confidence
          </div>
        </div>

        {/* Section 1: Needs Review */}
        {needsReviewInvoices.length > 0 && (
          <div>
            <div className="px-4 py-2 border-b border-[#1b1c19]/10 bg-[#eae8e3] flex items-center gap-2">
              <span className="material-symbols-outlined text-sm text-[#ed4a15]">warning</span>
              <h3 className="font-label-caps text-xs uppercase text-[#ed4a15] font-bold">
                Needs Review ({needsReviewInvoices.length})
              </h3>
            </div>

            {needsReviewInvoices.map((inv) => {
              const confidencePct = Math.round(inv.overall_confidence * 100);
              const isSelected = selectedIds.includes(inv.id);

              return (
                <div
                  key={inv.id}
                  onClick={() => onSelectInvoice(inv)}
                  className="grid grid-cols-12 gap-2 px-4 py-3 items-center ledger-line hover:bg-[#f0eee9] transition-colors low-confidence-row cursor-pointer"
                >
                  <div className="col-span-1 flex items-center">
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onClick={(e) => handleToggleSelectOne(inv.id, e)}
                      readOnly
                      className="rounded-none border-[#1b1c19] text-[#1b1c19] focus:ring-0 cursor-pointer"
                    />
                  </div>
                  <div className="col-span-4">
                    <p className="font-display-lg text-lg italic leading-tight text-[#1b1c19]">
                      {inv.vendor_name}
                    </p>
                    <p className="text-xs text-[#444748] font-mono uppercase truncate">
                      {inv.vendor_account || inv.original_file_name}
                    </p>
                  </div>
                  <div className="col-span-2 text-right font-data-sm text-sm text-[#1b1c19]">
                    {inv.invoice_date}
                  </div>
                  <div className="col-span-2 text-right font-data-lg text-base text-[#1b1c19] font-bold">
                    ${inv.total_amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                  </div>
                  <div className="col-span-3 flex justify-center items-center gap-3">
                    <div className="flex flex-col items-center">
                      <div className="w-24 h-2 bg-[#ed4a15]/20 overflow-hidden border border-[#ed4a15]/30">
                        <div
                          className="bg-[#ed4a15] h-full"
                          style={{ width: `${confidencePct}%` }}
                        ></div>
                      </div>
                      <span className="font-data-sm text-[10px] text-[#ed4a15] mt-1 font-bold">
                        {confidencePct}% CONFIDENCE
                      </span>
                    </div>
                    <span className="material-symbols-outlined text-[#ed4a15]">
                      edit_note
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Section 2: Safe to Trust */}
        <div>
          <div className="px-4 py-2 border-b border-[#1b1c19]/10 bg-[#006e06]/10 flex items-center gap-2">
            <span
              className="material-symbols-outlined text-sm text-[#006e06]"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              check_circle
            </span>
            <h3 className="font-label-caps text-xs uppercase text-[#006e06] font-bold">
              Safe to Trust ({safeInvoices.length})
            </h3>
          </div>

          {safeInvoices.map((inv) => {
            const confidencePct = Math.round(inv.overall_confidence * 100);
            const isSelected = selectedIds.includes(inv.id);

            return (
              <div
                key={inv.id}
                onClick={() => onSelectInvoice(inv)}
                className="grid grid-cols-12 gap-2 px-4 py-3 items-center ledger-line hover:bg-[#f0eee9] transition-colors cursor-pointer"
              >
                <div className="col-span-1 flex items-center">
                  <input
                    type="checkbox"
                    checked={isSelected}
                    onClick={(e) => handleToggleSelectOne(inv.id, e)}
                    readOnly
                    className="rounded-none border-[#1b1c19] text-[#1b1c19] focus:ring-0 cursor-pointer"
                  />
                </div>
                <div className="col-span-4">
                  <p className="font-display-lg text-lg italic leading-tight text-[#1b1c19]">
                    {inv.vendor_name}
                  </p>
                  <p className="text-xs text-[#444748] font-mono uppercase truncate">
                    {inv.vendor_account || inv.original_file_name}
                  </p>
                </div>
                <div className="col-span-2 text-right font-data-sm text-sm text-[#1b1c19]">
                  {inv.invoice_date}
                </div>
                <div className="col-span-2 text-right font-data-lg text-base text-[#1b1c19] font-bold">
                  ${inv.total_amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </div>
                <div className="col-span-3 flex justify-center items-center gap-3">
                  <div className="flex flex-col items-center">
                    <div className="w-24 h-2 bg-[#006e06]/10 overflow-hidden border border-[#006e06]/30">
                      <div
                        className="bg-[#006e06] h-full"
                        style={{ width: `${confidencePct}%` }}
                      ></div>
                    </div>
                    <span className="font-data-sm text-[10px] text-[#006e06] mt-1 font-bold uppercase tracking-tight">
                      {confidencePct}% CONFIDENCE
                    </span>
                  </div>
                  <div className="px-2 py-0.5 border border-[#006e06] text-[#006e06] text-[10px] font-bold font-mono uppercase tracking-wider bg-[#006e06]/5">
                    Seal
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Footer Pagination & Totals */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-2">
        <div className="flex gap-2 items-center font-data-sm text-xs text-[#444748]">
          <span>Displaying 1-{invoices.length} of {invoices.length} items</span>
          <span>|</span>
          <button
            onClick={onExportCsv}
            className="underline hover:text-[#1b1c19] cursor-pointer"
          >
            Download Ledger CSV
          </button>
        </div>

        <div className="flex gap-6 text-right">
          <div>
            <p className="font-label-caps text-[10px] uppercase text-[#444748]">
              Pending Review Total
            </p>
            <p className="font-data-lg text-lg text-[#ed4a15] font-bold">
              ${pendingTotal.toLocaleString('en-US', { minimumFractionDigits: 2 })}
            </p>
          </div>
          <div>
            <p className="font-label-caps text-[10px] uppercase text-[#006e06]">
              Verified Safe Total
            </p>
            <p className="font-data-lg text-lg text-[#006e06] font-bold">
              ${verifiedTotal.toLocaleString('en-US', { minimumFractionDigits: 2 })}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
