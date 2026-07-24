import React, { useState } from 'react';
import { Invoice, LineItem } from '../types';

interface InvoiceReviewModalProps {
  invoice: Invoice | null;
  onClose: () => void;
  onSaveInvoice: (updatedInvoice: Invoice) => void;
  onApproveInvoice: (invoiceId: string) => void;
  onFlagInvoice: (invoiceId: string) => void;
}

export const InvoiceReviewModal: React.FC<InvoiceReviewModalProps> = ({
  invoice,
  onClose,
  onSaveInvoice,
  onApproveInvoice,
  onFlagInvoice,
}) => {
  if (!invoice) return null;

  const [zoomLevel, setZoomLevel] = useState(1);
  const [vendorName, setVendorName] = useState(invoice.vendor_name);
  const [invoiceDate, setInvoiceDate] = useState(invoice.invoice_date);
  const [invoiceNum, setInvoiceNum] = useState(invoice.invoice_number);
  const [totalAmount, setTotalAmount] = useState(invoice.total_amount);
  const [lineItems, setLineItems] = useState<LineItem[]>(invoice.line_items || []);
  const [notations, setNotations] = useState(invoice.notations || '');
  const [auditLogs, setAuditLogs] = useState<Array<{ field: string; from: any; to: any; time: string }>>([]);

  const confidencePct = Math.round((invoice.overall_confidence || 0.88) * 100);

  const handleUpdateLineItem = (index: number, field: keyof LineItem, val: any) => {
    const updated = [...lineItems];
    const oldVal = updated[index][field];
    updated[index] = { ...updated[index], [field]: val };

    if (field === 'quantity' || field === 'unit_price') {
      const q = Number(updated[index].quantity) || 0;
      const p = Number(updated[index].unit_price) || 0;
      updated[index].amount = q * p;
    }

    setLineItems(updated);

    // Recalculate total amount from line items
    const newTotal = updated.reduce((sum, item) => sum + (item.amount || 0), 0);
    if (newTotal > 0) {
      setTotalAmount(newTotal);
    }

    logChange(`Line Item #${index + 1} (${field})`, oldVal, val);
  };

  const handleAddLineItem = () => {
    const newItem: LineItem = {
      id: `li-${Date.now()}`,
      description: 'New Line Item',
      quantity: 1,
      unit_price: 50.00,
      amount: 50.00,
      needsCheck: false,
    };
    const updated = [...lineItems, newItem];
    setLineItems(updated);
    setTotalAmount(updated.reduce((sum, item) => sum + item.amount, 0));
    logChange('Line Item Added', '', 'New Line Item');
  };

  const logChange = (field: string, from: any, to: any) => {
    setAuditLogs((prev) => [
      { field, from: String(from), to: String(to), time: new Date().toLocaleTimeString() },
      ...prev,
    ]);
  };

  const handleApprove = () => {
    const updated: Invoice = {
      ...invoice,
      vendor_name: vendorName,
      invoice_date: invoiceDate,
      invoice_number: invoiceNum,
      total_amount: Number(totalAmount) || 0,
      line_items: lineItems,
      notations,
      status: 'processed',
      processed_at: new Date().toISOString(),
    };
    onSaveInvoice(updated);
    onApproveInvoice(invoice.id);
    onClose();
  };

  const handleFlag = () => {
    const updated: Invoice = {
      ...invoice,
      vendor_name: vendorName,
      invoice_date: invoiceDate,
      invoice_number: invoiceNum,
      total_amount: Number(totalAmount) || 0,
      line_items: lineItems,
      notations,
      status: 'flagged',
    };
    onSaveInvoice(updated);
    onFlagInvoice(invoice.id);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 flex justify-center items-center p-2 sm:p-4 overflow-y-auto">
      <div className="bg-[#fbf9f4] border-2 border-[#1b1c19] w-full max-w-5xl max-h-[92vh] flex flex-col shadow-2xl relative overflow-hidden">
        {/* Top App Bar Header */}
        <header className="bg-[#f0eee9] border-b border-[#1b1c19]/10 flex justify-between items-center px-4 py-3 shrink-0">
          <div className="flex items-center gap-3">
            <button
              onClick={onClose}
              className="hover:bg-[#eae8e3] p-1.5 transition-colors flex items-center justify-center cursor-pointer border border-transparent hover:border-[#1b1c19]/20"
              title="Close Review"
            >
              <span className="material-symbols-outlined text-[#1b1c19]">arrow_back</span>
            </button>
            <div className="flex flex-col">
              <span className="font-label-caps text-[10px] text-[#444748]">INVOICE REVIEW</span>
              <span className="font-headline-sm text-lg sm:text-xl text-[#1b1c19] font-bold">
                {invoice.invoice_number || invoice.id}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span
              className={`px-2 py-0.5 text-xs font-mono font-bold uppercase border ${
                invoice.status === 'processed'
                  ? 'bg-[#006e06]/10 text-[#006e06] border-[#006e06]'
                  : 'bg-[#ed4a15]/10 text-[#ed4a15] border-[#ed4a15]'
              }`}
            >
              {invoice.status.replace('_', ' ')}
            </span>
            <button
              onClick={onClose}
              className="p-1.5 hover:bg-[#eae8e3] text-[#1b1c19] cursor-pointer"
            >
              <span className="material-symbols-outlined">close</span>
            </button>
          </div>
        </header>

        {/* Main Content Split-View */}
        <div className="flex-1 overflow-y-auto grid grid-cols-1 md:grid-cols-12 gap-0">
          {/* PDF/Image Document Preview Section (Left Column) */}
          <section className="md:col-span-6 bg-[#eae8e3] border-b md:border-b-0 md:border-r border-[#1b1c19]/10 relative min-h-[320px] md:min-h-[500px] flex flex-col p-4 overflow-hidden">
            <div className="flex justify-between items-center mb-2 px-1">
              <span className="font-label-caps text-[10px] text-[#444748]">
                ORIGINAL SOURCE DOCUMENT: {invoice.original_file_name}
              </span>
              <span className="font-mono text-[10px] text-[#006e06] font-bold">
                AI SCAN OVERLAY ACTIVE
              </span>
            </div>

            <div className="flex-1 overflow-auto flex items-center justify-center p-2 relative custom-scrollbar">
              {invoice.original_file_url ? (
                <div
                  className="transition-transform duration-200 origin-center max-w-full"
                  style={{ transform: `scale(${zoomLevel})` }}
                >
                  <img
                    src={invoice.original_file_url}
                    alt="Invoice original file preview"
                    className="max-h-[440px] border border-[#1b1c19]/20 shadow-md object-contain bg-white"
                  />
                </div>
              ) : (
                /* Faux Rendered Invoice Document matching Mockup #3 */
                <div
                  className="bg-white shadow-md border border-[#1b1c19]/10 w-full max-w-[380px] aspect-[1/1.3] p-6 flex flex-col relative transition-transform duration-200"
                  style={{ transform: `scale(${zoomLevel})` }}
                >
                  <div className="flex justify-between border-b-2 border-[#1b1c19] pb-2 mb-4">
                    <div>
                      <div className="font-display-md text-xl sm:text-2xl font-bold uppercase text-[#1b1c19]">
                        {vendorName || 'SUPPLY CO.'}
                      </div>
                      <div className="text-[10px] font-mono text-[#444748]">
                        INVOICE STATEMENT
                      </div>
                    </div>
                    <div className="text-right font-data-sm text-xs font-mono text-[#1b1c19]">
                      {invoiceDate || 'OCT 24, 2023'}
                      <br />#{invoiceNum || '8829-01'}
                    </div>
                  </div>

                  <div className="flex-1 space-y-3">
                    <div className="h-3 w-2/3 bg-[#e4e2dd]"></div>
                    <div className="h-3 w-1/2 bg-[#e4e2dd]"></div>

                    <div className="border-t border-[#1b1c19]/10 pt-3 space-y-2">
                      {lineItems.map((li, idx) => (
                        <div
                          key={li.id || idx}
                          className={`py-1 px-1 flex justify-between text-xs font-mono ${
                            li.needsCheck ? 'bg-[#ed4a15]/10 border border-dashed border-[#ed4a15]' : ''
                          }`}
                        >
                          <span>
                            {li.quantity}x {li.description}
                          </span>
                          <span className="font-bold">${li.amount.toFixed(2)}</span>
                        </div>
                      ))}
                    </div>

                    <div className="border-t-2 border-[#1b1c19] pt-2 flex justify-between text-sm font-mono font-bold mt-4">
                      <span>TOTAL DUE:</span>
                      <span>${Number(totalAmount).toFixed(2)}</span>
                    </div>
                  </div>

                  {/* AI Bounding Box Overlay for low confidence highlight */}
                  <div className="absolute top-[52%] left-[65%] w-28 h-8 border-2 border-dashed border-[#ed4a15] bg-[#ed4a15]/5 pointer-events-none flex items-center justify-center">
                    <span className="text-[9px] font-mono font-bold text-[#ed4a15] bg-white px-1">
                      AI CHECK
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Zoom Controls */}
            <div className="absolute bottom-3 right-3 flex flex-col gap-1 z-10 shadow-md">
              <button
                onClick={() => setZoomLevel((z) => Math.min(z + 0.15, 1.6))}
                className="bg-[#1b1c19] text-white p-2 hover:bg-black transition-colors cursor-pointer"
                title="Zoom In"
              >
                <span className="material-symbols-outlined text-sm">add</span>
              </button>
              <button
                onClick={() => setZoomLevel((z) => Math.max(z - 0.15, 0.7))}
                className="bg-[#1b1c19] text-white p-2 hover:bg-black transition-colors cursor-pointer"
                title="Zoom Out"
              >
                <span className="material-symbols-outlined text-sm">remove</span>
              </button>
            </div>
          </section>

          {/* Extracted Data Form Section (Right Column) */}
          <section className="md:col-span-6 p-5 sm:p-6 bg-[#fbf9f4] overflow-y-auto space-y-5">
            <div className="flex items-center justify-between border-b border-[#1b1c19]/10 pb-3">
              <h2 className="font-label-caps text-xs text-[#444748]">EXTRACTED DATA</h2>
              <div className="flex items-center gap-1.5 text-[#006e06]">
                <span
                  className="material-symbols-outlined text-base"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  verified
                </span>
                <span className="font-label-caps text-xs font-bold">
                  {confidencePct}% AI CONFIDENCE
                </span>
              </div>
            </div>

            {invoice.needsCheckReason && (
              <div className="p-3 bg-[#ed4a15]/10 border border-dashed border-[#ed4a15] text-xs text-[#ed4a15] flex items-start gap-2">
                <span className="material-symbols-outlined text-base shrink-0">warning</span>
                <div>
                  <strong>Attention Required:</strong> {invoice.needsCheckReason}
                </div>
              </div>
            )}

            <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
              {/* Vendor */}
              <div>
                <label className="font-label-caps text-[11px] mb-1 block text-[#1b1c19]">
                  VENDOR NAME
                </label>
                <input
                  type="text"
                  value={vendorName}
                  onChange={(e) => {
                    const val = e.target.value;
                    logChange('Vendor Name', vendorName, val);
                    setVendorName(val);
                  }}
                  className="w-full bg-white border border-[#1b1c19]/20 p-2.5 font-sans text-sm focus:border-[#1b1c19] outline-none"
                />
              </div>

              {/* Two Column Row: Date & Invoice # */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="font-label-caps text-[11px] mb-1 block text-[#1b1c19]">
                    DATE
                  </label>
                  <input
                    type="date"
                    value={invoiceDate}
                    onChange={(e) => {
                      const val = e.target.value;
                      logChange('Invoice Date', invoiceDate, val);
                      setInvoiceDate(val);
                    }}
                    className="w-full bg-white border border-[#1b1c19]/20 p-2.5 font-mono text-sm focus:border-[#1b1c19] outline-none"
                  />
                </div>
                <div>
                  <label className="font-label-caps text-[11px] mb-1 block text-[#1b1c19]">
                    INVOICE #
                  </label>
                  <input
                    type="text"
                    value={invoiceNum}
                    onChange={(e) => {
                      const val = e.target.value;
                      logChange('Invoice Number', invoiceNum, val);
                      setInvoiceNum(val);
                    }}
                    className="w-full bg-white border border-[#1b1c19]/20 p-2.5 font-mono text-sm focus:border-[#1b1c19] outline-none"
                  />
                </div>
              </div>

              {/* Total Amount */}
              <div>
                <label className="font-label-caps text-[11px] mb-1 block text-[#1b1c19]">
                  TOTAL AMOUNT ($ USD)
                </label>
                <div className="relative">
                  <input
                    type="number"
                    step="0.01"
                    value={totalAmount}
                    onChange={(e) => {
                      const val = Number(e.target.value);
                      logChange('Total Amount', totalAmount, val);
                      setTotalAmount(val);
                    }}
                    className="w-full bg-white border border-[#1b1c19]/20 p-2.5 font-mono text-base font-bold text-right focus:border-[#1b1c19] outline-none pr-10"
                  />
                  <div className="absolute right-2.5 top-1/2 -translate-y-1/2 flex items-center justify-center w-6 h-6 rounded-full bg-[#006e06]/10 border border-[#006e06] text-[#006e06]">
                    <span
                      className="material-symbols-outlined text-xs"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      check
                    </span>
                  </div>
                </div>
              </div>

              {/* Line Items Table */}
              <div className="pt-2">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-label-caps text-xs text-[#1b1c19]">
                    LINE ITEMS ({lineItems.length})
                  </h3>
                  <button
                    type="button"
                    onClick={handleAddLineItem}
                    className="text-[#1b1c19] hover:underline font-label-caps text-xs flex items-center gap-1 cursor-pointer font-bold"
                  >
                    <span className="material-symbols-outlined text-sm">add</span> ADD ITEM
                  </button>
                </div>

                <div className="border-t-2 border-[#1b1c19] space-y-2 pt-2">
                  {lineItems.map((item, idx) => (
                    <div
                      key={item.id || idx}
                      className={`p-2.5 border-b border-[#1b1c19]/10 ${
                        item.needsCheck
                          ? 'bg-[#ed4a15]/5 border border-dashed border-[#ed4a15]'
                          : 'bg-white border'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <input
                          type="text"
                          value={item.description}
                          onChange={(e) => handleUpdateLineItem(idx, 'description', e.target.value)}
                          placeholder="Item Description"
                          className="bg-transparent border-b border-transparent hover:border-[#1b1c19]/30 focus:border-[#1b1c19] font-sans text-sm font-medium w-full outline-none"
                        />
                        {item.needsCheck && (
                          <span className="bg-[#ed4a15] text-white font-label-caps px-1.5 py-0.5 text-[9px] shrink-0">
                            NEEDS CHECK
                          </span>
                        )}
                      </div>

                      <div className="grid grid-cols-3 gap-2 text-xs font-mono">
                        <div>
                          <span className="text-[10px] text-[#444748] block">QTY</span>
                          <input
                            type="number"
                            value={item.quantity}
                            onChange={(e) => handleUpdateLineItem(idx, 'quantity', Number(e.target.value))}
                            className="w-full bg-[#f0eee9] p-1 border border-[#1b1c19]/10 font-mono outline-none"
                          />
                        </div>
                        <div>
                          <span className="text-[10px] text-[#444748] block">UNIT PRICE</span>
                          <input
                            type="number"
                            step="0.01"
                            value={item.unit_price}
                            onChange={(e) => handleUpdateLineItem(idx, 'unit_price', Number(e.target.value))}
                            className="w-full bg-[#f0eee9] p-1 border border-[#1b1c19]/10 font-mono outline-none"
                          />
                        </div>
                        <div>
                          <span className="text-[10px] text-[#444748] block">AMOUNT</span>
                          <div className="p-1 font-bold text-right text-[#1b1c19]">
                            ${item.amount.toFixed(2)}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Notations / Memo */}
              <div className="pt-2">
                <label className="font-label-caps text-[11px] mb-1 block text-[#1b1c19]">
                  NOTATIONS / AUDIT MEMO
                </label>
                <textarea
                  value={notations}
                  onChange={(e) => setNotations(e.target.value)}
                  placeholder="Add a memo for the accountant or auditor..."
                  rows={2}
                  className="w-full bg-white border border-[#1b1c19]/20 p-2.5 font-sans text-sm focus:border-[#1b1c19] outline-none resize-none"
                ></textarea>
              </div>

              {/* Audit Trail Log */}
              {auditLogs.length > 0 && (
                <div className="p-3 bg-[#f0eee9] border border-[#1b1c19]/10 text-xs font-mono space-y-1 max-h-28 overflow-y-auto">
                  <div className="font-bold text-[10px] text-[#444748] uppercase">
                    CORRECTION AUDIT TRAIL LOG ({auditLogs.length}):
                  </div>
                  {auditLogs.map((log, i) => (
                    <div key={i} className="text-[11px] text-[#1b1c19]">
                      [{log.time}] Modified <strong>{log.field}</strong>: "{log.from}" → "{log.to}"
                    </div>
                  ))}
                </div>
              )}
            </form>
          </section>
        </div>

        {/* Sticky Footer Actions */}
        <footer className="bg-[#f0eee9] border-t border-[#1b1c19]/10 p-4 grid grid-cols-2 gap-3 shrink-0">
          <button
            onClick={handleFlag}
            className="border border-[#1b1c19] text-[#1b1c19] py-3 font-label-caps text-xs hover:bg-[#eae8e3] transition-colors flex items-center justify-center gap-1.5 cursor-pointer font-bold"
          >
            <span className="material-symbols-outlined text-base">flag</span>
            FLAG FOR FOLLOW-UP
          </button>

          <button
            onClick={handleApprove}
            className="bg-[#000000] text-white py-3 font-label-caps text-xs hover:opacity-90 transition-opacity flex items-center justify-center gap-1.5 cursor-pointer font-bold shadow-sm"
          >
            <span className="material-symbols-outlined text-base">task_alt</span>
            APPROVE & SAVE
          </button>
        </footer>
      </div>
    </div>
  );
};
