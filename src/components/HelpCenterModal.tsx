import React from 'react';

interface HelpCenterModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const HelpCenterModal: React.FC<HelpCenterModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/60 flex justify-center items-center p-4 overflow-y-auto">
      <div className="bg-[#fbf9f4] border-2 border-[#1b1c19] w-full max-w-3xl max-h-[85vh] flex flex-col shadow-2xl overflow-hidden">
        <header className="bg-[#f0eee9] border-b border-[#1b1c19]/10 px-5 py-3 flex justify-between items-center shrink-0">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[#1b1c19]">menu_book</span>
            <h3 className="font-headline-sm text-lg text-[#1b1c19] font-bold">
              ClearLedger AI — Help Center & System PRD Specs
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 hover:bg-[#eae8e3] text-[#1b1c19] cursor-pointer"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </header>

        <div className="p-6 overflow-y-auto space-y-5 text-sm text-[#1b1c19] leading-relaxed">
          <section className="space-y-2 border-b border-[#1b1c19]/10 pb-4">
            <h4 className="font-label-caps text-xs text-[#006e06]">
              1. PRODUCT VISION & PRD HIGHLIGHTS
            </h4>
            <p>
              Small businesses and bookkeepers spend 5–10 hours per week manually reading vendor invoices and typing dates, amounts, vendors, and line items into spreadsheets.
            </p>
            <p>
              ClearLedger AI automates this intake by using <strong>Gemini 3.6 Flash</strong> multimodal vision and structured JSON schemas to read PDFs and photos, self-rate confidence, highlight low-confidence items for review, and export approved ledgers into Google Sheets, QuickBooks, or CSV.
            </p>
          </section>

          <section className="space-y-2 border-b border-[#1b1c19]/10 pb-4">
            <h4 className="font-label-caps text-xs text-[#006e06]">
              2. KEY CORE USER FLOWS
            </h4>
            <ul className="list-disc pl-5 space-y-1 font-sans text-xs">
              <li>
                <strong>Document Intake:</strong> Drag & drop invoice PDFs/PNGs, or forward to unique alias <code>workspace-123@clearledger.ai</code>.
              </li>
              <li>
                <strong>AI Extraction:</strong> Express backend calls Gemini API with strict JSON schema to extract vendor, invoice #, date, total, tax, line items, and per-field confidence scores.
              </li>
              <li>
                <strong>Human Review:</strong> Invoices with confidence below 0.85 go to "Needs Review" queue with side-by-side original file preview and dashed bounding box overlays.
              </li>
              <li>
                <strong>Batch Sync:</strong> One-click bulk approval for high-confidence batches and instant Google Sheets / CSV export.
              </li>
            </ul>
          </section>

          <section className="space-y-2 border-b border-[#1b1c19]/10 pb-4">
            <h4 className="font-label-caps text-xs text-[#006e06]">
              3. FIELD SCHEMA & ACCURACY BENCHMARKS
            </h4>
            <div className="bg-[#f0eee9] p-3 border border-[#1b1c19]/10 font-mono text-xs space-y-1">
              <div>• vendor_name (string, required)</div>
              <div>• invoice_number (string, required)</div>
              <div>• invoice_date (ISO 8601 date, required)</div>
              <div>• total_amount (number, required)</div>
              <div>• currency (ISO 4217, e.g. USD)</div>
              <div>• line_items (array of {`{description, quantity, unit_price, amount}`})</div>
              <div>• confidence_scores (object with field-level scores 0.0 to 1.0)</div>
            </div>
          </section>

          <section className="space-y-2">
            <h4 className="font-label-caps text-xs text-[#006e06]">
              4. API KEY & SECRETS CONFIGURATION
            </h4>
            <p className="text-xs text-[#444748]">
              Gemini API calls are securely proxied through the full-stack server (<code>server.ts</code>). Your Gemini key is managed in <strong>Settings &gt; Secrets</strong>.
            </p>
          </section>
        </div>

        <footer className="bg-[#f0eee9] border-t border-[#1b1c19]/10 p-4 flex justify-end shrink-0">
          <button
            onClick={onClose}
            className="bg-[#000000] text-white px-5 py-2 font-label-caps text-xs hover:opacity-85 transition-opacity cursor-pointer font-bold"
          >
            CLOSE HELP CENTER
          </button>
        </footer>
      </div>
    </div>
  );
};
