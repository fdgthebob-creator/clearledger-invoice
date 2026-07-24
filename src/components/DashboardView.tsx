import React, { useState } from 'react';
import { Invoice } from '../types';

interface DashboardViewProps {
  invoices: Invoice[];
  onOpenUpload: () => void;
  onOpenCreateInvoice: () => void;
  onOpenSettings: () => void;
  onSelectInvoice: (invoice: Invoice) => void;
  onViewAllInvoices: () => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  invoices,
  onOpenUpload,
  onOpenCreateInvoice,
  onOpenSettings,
  onSelectInvoice,
  onViewAllInvoices,
}) => {
  const [insightReportGenerated, setInsightReportGenerated] = useState(false);

  // Compute metrics dynamically from invoices
  const pendingCount = invoices.filter((i) => i.status === 'pending').length;
  const needsReviewCount = invoices.filter((i) => i.status === 'needs_review').length;
  const processedCount = invoices.filter((i) => i.status === 'processed').length;
  const totalSpend = invoices.reduce((acc, curr) => acc + curr.total_amount, 0);

  const handleGenerateReport = () => {
    setInsightReportGenerated(true);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* 3-STEP EASY INVOICE WORKFLOW BANNER */}
      <div className="bg-[#ffffff] border-2 border-[#1b1c19] p-6 shadow-sm">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-[#1b1c19]/10 pb-3 mb-4 gap-3">
          <div>
            <span className="font-label-caps text-xs text-[#006e06] font-bold">
              SUPER SIMPLE 3-STEP WORKFLOW
            </span>
            <h3 className="font-display-md text-2xl text-[#1b1c19]">
              Create & Generate Invoices in Seconds
            </h3>
          </div>
          <button
            onClick={onOpenCreateInvoice}
            className="bg-[#006e06] text-white px-5 py-2.5 font-label-caps text-xs tracking-wider hover:bg-[#005204] transition-colors cursor-pointer flex items-center gap-2 font-bold shadow-xs shrink-0"
          >
            <span className="material-symbols-outlined text-base">edit_note</span>
            + CREATE INVOICE NOW
          </button>
        </div>

        {/* 3 Steps Visual Breakdown */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div
            onClick={onOpenCreateInvoice}
            className="bg-[#fbf9f4] border border-[#1b1c19]/20 p-4 hover:border-[#1b1c19] cursor-pointer transition-all group"
          >
            <div className="flex items-center gap-2 mb-2">
              <span className="w-6 h-6 rounded-full bg-[#1b1c19] text-white font-mono text-xs flex items-center justify-center font-bold">
                1
              </span>
              <span className="font-label-caps text-xs font-bold text-[#1b1c19] group-hover:text-[#006e06]">
                CLICK CREATE INVOICE
              </span>
            </div>
            <p className="text-xs text-[#444748]">
              Click the green button to launch the invoice creation tool.
            </p>
          </div>

          <div
            onClick={onOpenCreateInvoice}
            className="bg-[#fbf9f4] border border-[#1b1c19]/20 p-4 hover:border-[#1b1c19] cursor-pointer transition-all group"
          >
            <div className="flex items-center gap-2 mb-2">
              <span className="w-6 h-6 rounded-full bg-[#1b1c19] text-white font-mono text-xs flex items-center justify-center font-bold">
                2
              </span>
              <span className="font-label-caps text-xs font-bold text-[#1b1c19] group-hover:text-[#006e06]">
                ENTER IMPORTANT DETAILS
              </span>
            </div>
            <p className="text-xs text-[#444748]">
              Type customer name, date, items & price, then click Generate.
            </p>
          </div>

          <div
            onClick={onOpenSettings}
            className="bg-[#fbf9f4] border border-[#1b1c19]/20 p-4 hover:border-[#1b1c19] cursor-pointer transition-all group"
          >
            <div className="flex items-center gap-2 mb-2">
              <span className="w-6 h-6 rounded-full bg-[#006e06] text-white font-mono text-xs flex items-center justify-center font-bold">
                3
              </span>
              <span className="font-label-caps text-xs font-bold text-[#1b1c19] group-hover:text-[#006e06]">
                PROPER INVOICE + SHOP LOGO
              </span>
            </div>
            <p className="text-xs text-[#444748]">
              Invoice generates properly with your Shop Logo added in Settings!
            </p>
          </div>
        </div>
      </div>

      {/* Dashboard Header & CTA */}
      <section className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-2 border-b border-[#1b1c19]/10">
        <div>
          <p className="font-label-caps text-xs text-[#444748] mb-1">
            FINANCIAL OVERVIEW
          </p>
          <h2 className="font-display-lg text-3xl sm:text-4xl md:text-5xl text-[#1b1c19] italic leading-tight">
            Good Morning, Master Bookkeeper
          </h2>
        </div>
        <button
          onClick={onOpenUpload}
          className="bg-[#000000] text-white font-label-caps text-xs px-5 py-3 border border-[#000000] flex items-center gap-2 hover:opacity-80 transition-opacity self-start sm:self-auto cursor-pointer shadow-sm"
        >
          <span className="material-symbols-outlined text-base">add_box</span>
          UPLOAD INVOICE
        </button>
      </section>

      {/* Main Grid: Bento Time Saved + Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
        {/* Primary Metric: Time Saved (Bento Style) */}
        <div className="md:col-span-8 bg-[#ffffff] border border-[#1b1c19]/10 p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden shadow-xs min-h-[220px]">
          <div className="relative z-10">
            <div className="flex justify-between items-center mb-2">
              <p className="font-label-caps text-xs text-[#444748]">
                AI EFFICIENCY YTD
              </p>
              <span className="px-2 py-0.5 bg-[#006e06]/10 text-[#006e06] text-[11px] font-mono font-bold">
                80%+ AUTOMATED
              </span>
            </div>
            <h3 className="font-display-md text-2xl sm:text-3xl text-[#1b1c19]">
              Time Saved This Month
            </h3>
          </div>
          <div className="flex items-baseline gap-2 mt-6 relative z-10">
            <span className="font-data-lg text-6xl sm:text-7xl md:text-8xl leading-none text-[#1b1c19] tracking-tight">
              14.5
            </span>
            <span className="font-display-md text-2xl sm:text-3xl text-[#444748]">
              HOURS
            </span>
          </div>
          {/* Abstract visual representation watermark */}
          <div className="absolute right-2 bottom-2 opacity-5 pointer-events-none p-4">
            <span
              className="material-symbols-outlined text-[180px] leading-none"
              style={{ fontVariationSettings: "'wght' 100" }}
            >
              schedule
            </span>
          </div>
        </div>

        {/* Summary Cards Stack */}
        <div className="md:col-span-4 flex flex-col justify-between gap-4">
          {/* Card 1: Invoices Pending */}
          <div className="bg-[#ffffff] border border-[#1b1c19]/10 p-4 flex-1 flex flex-col justify-between">
            <div className="flex justify-between items-start mb-2">
              <p className="font-label-caps text-xs text-[#444748]">INVOICES PENDING</p>
              <span className="material-symbols-outlined text-[#444748]">description</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="font-data-lg text-3xl font-bold text-[#1b1c19]">
                {String(pendingCount + needsReviewCount).padStart(2, '0')}
              </span>
              {needsReviewCount > 0 && (
                <div className="low-confidence px-2 py-1 flex items-center gap-1 border border-dashed border-[#D83B01]">
                  <span className="material-symbols-outlined text-xs text-[#ed4a15]">warning</span>
                  <span className="font-label-caps text-[10px] text-[#ed4a15]">
                    {needsReviewCount} NEEDS REVIEW
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Card 2: Processed This Week */}
          <div className="bg-[#ffffff] border border-[#1b1c19]/10 p-4 flex-1 flex flex-col justify-between">
            <div className="flex justify-between items-start mb-2">
              <p className="font-label-caps text-xs text-[#444748]">PROCESSED THIS WEEK</p>
              <span className="material-symbols-outlined text-[#006e06]">task_alt</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="font-data-lg text-3xl font-bold text-[#1b1c19]">
                {processedCount + 36}
              </span>
              <div className="w-6 h-6 bg-[#006e06] text-white rounded-full flex items-center justify-center">
                <span
                  className="material-symbols-outlined text-xs"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  check
                </span>
              </div>
            </div>
          </div>

          {/* Card 3: Total Spend */}
          <div className="bg-[#ffffff] border border-[#1b1c19]/10 p-4 flex-1 flex flex-col justify-between">
            <div className="flex justify-between items-start mb-2">
              <p className="font-label-caps text-xs text-[#444748]">TOTAL SPEND (AUG)</p>
              <span className="material-symbols-outlined text-[#444748]">payments</span>
            </div>
            <div className="font-data-lg text-2xl sm:text-3xl font-bold text-[#1b1c19]">
              ${totalSpend.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </div>
          </div>
        </div>

        {/* Recent Activity: The Ledger */}
        <div className="md:col-span-12 bg-[#ffffff] border border-[#1b1c19]/10 mt-2">
          <div className="px-4 py-3 border-b-2 border-[#1b1c19] flex justify-between items-center bg-[#f0eee9]">
            <h4 className="font-label-caps text-xs text-[#1b1c19] tracking-wider">
              RECENT ACTIVITY & LEDGER ENTRIES
            </h4>
            <button
              onClick={onViewAllInvoices}
              className="font-label-caps text-[11px] text-[#444748] underline hover:text-[#1b1c19] transition-colors"
            >
              VIEW ALL CLIENTS & INVOICES
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left dense-table border-collapse">
              <thead className="bg-[#eae8e3]">
                <tr className="ledger-rule">
                  <th className="font-label-caps text-[11px] text-[#444748]">DATE</th>
                  <th className="font-label-caps text-[11px] text-[#444748]">VENDOR/CLIENT</th>
                  <th className="font-label-caps text-[11px] text-[#444748]">CATEGORY</th>
                  <th className="font-label-caps text-[11px] text-[#444748]">STATUS</th>
                  <th className="font-label-caps text-[11px] text-[#444748] text-right">AMOUNT</th>
                </tr>
              </thead>
              <tbody>
                {invoices.slice(0, 6).map((inv) => (
                  <tr
                    key={inv.id}
                    onClick={() => onSelectInvoice(inv)}
                    className="ledger-rule hover:bg-[#eae8e3] transition-colors cursor-pointer group"
                  >
                    <td className="font-data-sm text-sm text-[#1b1c19] whitespace-nowrap">
                      {inv.invoice_date}
                    </td>
                    <td className="font-headline-sm text-base text-[#1b1c19] font-medium">
                      <div>{inv.vendor_name}</div>
                      {inv.vendor_account && (
                        <span className="text-[10px] text-[#444748] font-mono block">
                          {inv.vendor_account}
                        </span>
                      )}
                    </td>
                    <td className="font-label-caps text-[10px]">
                      <span className="bg-[#f0eee9] px-2 py-1 border border-[#1b1c19]/10">
                        {inv.category || 'UNCATEGORIZED'}
                      </span>
                    </td>
                    <td>
                      {inv.status === 'needs_review' ? (
                        <div className="flex items-center gap-1.5">
                          <div className="w-2 h-2 rounded-full bg-[#ed4a15] animate-pulse"></div>
                          <span className="font-label-caps text-[10px] text-[#ed4a15]">
                            NEEDS REVIEW
                          </span>
                        </div>
                      ) : inv.status === 'processed' ? (
                        <div className="flex items-center gap-1.5">
                          <div className="w-2 h-2 rounded-full bg-[#006e06]"></div>
                          <span className="font-label-caps text-[10px] text-[#006e06]">
                            PROCESSED
                          </span>
                        </div>
                      ) : (
                        <div className="flex items-center gap-1.5">
                          <div className="w-2 h-2 rounded-full bg-[#444748]"></div>
                          <span className="font-label-caps text-[10px] text-[#444748]">
                            READY FOR REVIEW
                          </span>
                        </div>
                      )}
                    </td>
                    <td className="font-data-sm text-sm text-right text-[#1b1c19] font-bold">
                      ${inv.total_amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Contextual AI Assistant / Insights */}
        <div className="md:col-span-12 mt-2">
          <div className="bg-[#f5f3ee] border border-[#1b1c19]/10 p-5 flex flex-col sm:flex-row gap-4 items-start">
            <div className="w-8 h-8 rounded-full bg-[#006e06] text-white flex items-center justify-center shrink-0 mt-0.5">
              <span
                className="material-symbols-outlined text-base"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                lightbulb
              </span>
            </div>
            <div className="flex-1">
              <h5 className="font-headline-sm text-base text-[#1b1c19] mb-1">
                AI Insight: Optimization Opportunity Detected
              </h5>
              <p className="text-[#444748] text-sm leading-relaxed">
                ClearLedger detected recurring billing for <strong>"Cloud Systems Inc."</strong> suggests a 15% discount ($360/year) if switched to annual billing. Would you like to flag this optimization report for the client?
              </p>
              {insightReportGenerated ? (
                <div className="mt-3 p-3 bg-[#ffffff] border border-[#006e06] text-xs font-mono text-[#006e06] flex items-center gap-2">
                  <span className="material-symbols-outlined text-base">check_circle</span>
                  Annual Billing Optimization Report generated and attached to client file!
                </div>
              ) : (
                <button
                  onClick={handleGenerateReport}
                  className="mt-3 font-label-caps text-xs text-[#1b1c19] underline hover:text-[#006e06] transition-colors cursor-pointer font-bold"
                >
                  GENERATE REPORT
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
