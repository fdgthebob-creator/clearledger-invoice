import React, { useState, useRef } from 'react';
import { Invoice } from '../types';
import { INITIAL_BATCH_ITEMS } from '../data/mockInvoices';

interface UploadViewProps {
  onInvoiceExtracted: (newInvoice: Invoice) => void;
  onOpenReviewModal: (invoice: Invoice) => void;
}

export const UploadView: React.FC<UploadViewProps> = ({
  onInvoiceExtracted,
  onOpenReviewModal,
}) => {
  const [isDragOver, setIsDragOver] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [batchItems, setBatchItems] = useState(INITIAL_BATCH_ITEMS);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('workspace-123@clearledger.ai');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const processFileWithAI = async (file: File) => {
    setIsProcessing(true);

    try {
      // Convert file to base64
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = async () => {
        const base64 = reader.result as string;

        // Call backend Gemini API endpoint /api/extract-invoice
        const response = await fetch('/api/extract-invoice', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            fileBase64: base64,
            mimeType: file.type || 'application/pdf',
            fileName: file.name,
          }),
        });

        const data = await response.json();
        setIsProcessing(false);

        if (data.success && data.invoice) {
          onInvoiceExtracted(data.invoice);
          // Add to batch queue
          setBatchItems((prev) => [
            {
              id: `batch-${Date.now()}`,
              fileName: file.name,
              fileSize: `${(file.size / 1024).toFixed(0)} KB`,
              progress: 100,
              statusText: data.invoice.overall_confidence > 0.85 ? 'AI VERIFIED & READY' : 'NEEDS REVIEW',
              status: data.invoice.overall_confidence > 0.85 ? 'verified' : 'low_confidence',
            },
            ...prev,
          ]);
          onOpenReviewModal(data.invoice);
        }
      };
    } catch (err) {
      console.error('Error uploading file:', err);
      setIsProcessing(false);
    }
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processFileWithAI(e.target.files[0]);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFileWithAI(e.dataTransfer.files[0]);
    }
  };

  // Preset sample test triggers
  const handleTriggerSample = (type: 'hardware' | 'receipt' | 'cloud') => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      let sampleInv: Invoice;

      if (type === 'hardware') {
        sampleInv = {
          id: `INV-${Math.floor(10000 + Math.random() * 90000)}`,
          workspace_id: 'workspace-123',
          source_type: 'sample',
          original_file_name: 'IndustrialHardware_SupplyCo.pdf',
          status: 'needs_review',
          vendor_name: 'Apex Industrial Hardware',
          vendor_account: 'ACCT: APEX-9920',
          category: 'EQUIPMENT',
          invoice_number: 'APX-8821',
          invoice_date: new Date().toISOString().split('T')[0],
          due_date: new Date(Date.now() + 30 * 86400000).toISOString().split('T')[0],
          total_amount: 1450.00,
          currency: 'USD',
          tax_amount: 110.00,
          overall_confidence: 0.82,
          confidence_scores: {
            vendor_name: 0.98,
            invoice_number: 0.95,
            invoice_date: 0.92,
            total_amount: 0.82,
          },
          line_items: [
            {
              id: 's-1',
              description: 'Heavy Gauge Metal Fittings',
              quantity: 10,
              unit_price: 95.00,
              amount: 950.00,
              needsCheck: false,
            },
            {
              id: 's-2',
              description: 'Precision Lathe Brackets',
              quantity: 2,
              unit_price: 250.00,
              amount: 500.00,
              needsCheck: true,
            },
          ],
          notations: 'Sample invoice extracted via Gemini 3.6 Flash structured output',
          created_at: new Date().toISOString(),
          needsCheckReason: 'Unit price handwritten check required on item #2',
        };
      } else if (type === 'receipt') {
        sampleInv = {
          id: `INV-${Math.floor(10000 + Math.random() * 90000)}`,
          workspace_id: 'workspace-123',
          source_type: 'sample',
          original_file_name: 'Handwritten_Paper_Receipt.jpg',
          status: 'needs_review',
          vendor_name: 'Handcrafted Paper Mill',
          vendor_account: 'RECEIPT: 4409-HM',
          category: 'SUPPLIES',
          invoice_number: 'REC-4409',
          invoice_date: '2023-10-24',
          total_amount: 1240.50,
          currency: 'USD',
          overall_confidence: 0.42,
          confidence_scores: {
            vendor_name: 0.75,
            invoice_number: 0.40,
            invoice_date: 0.70,
            total_amount: 0.42,
          },
          line_items: [
            {
              id: 's-r1',
              description: 'Handwritten Linen Stock Order',
              quantity: 1,
              unit_price: 1240.50,
              amount: 1240.50,
              needsCheck: true,
            },
          ],
          notations: 'Handwritten receipt - verification required before sync',
          created_at: new Date().toISOString(),
          needsCheckReason: 'Handwritten receipt total blur',
        };
      } else {
        sampleInv = {
          id: `INV-${Math.floor(10000 + Math.random() * 90000)}`,
          workspace_id: 'workspace-123',
          source_type: 'sample',
          original_file_name: 'CloudServers_Subscription.pdf',
          status: 'processed',
          vendor_name: 'Cloud Infrastructure Ltd.',
          vendor_account: 'ACCT: CI-9918',
          category: 'INFRASTRUCTURE',
          invoice_number: 'CI-9981',
          invoice_date: new Date().toISOString().split('T')[0],
          due_date: new Date(Date.now() + 15 * 86400000).toISOString().split('T')[0],
          total_amount: 299.00,
          currency: 'USD',
          overall_confidence: 0.98,
          confidence_scores: {
            vendor_name: 0.99,
            invoice_number: 0.98,
            invoice_date: 0.98,
            total_amount: 0.99,
          },
          line_items: [
            {
              id: 's-c1',
              description: 'Monthly Cloud Infrastructure Subscription',
              quantity: 1,
              unit_price: 299.00,
              amount: 299.00,
              needsCheck: false,
            },
          ],
          notations: 'Auto-verified by Gemini Rules Engine',
          created_at: new Date().toISOString(),
          processed_at: new Date().toISOString(),
        };
      }

      onInvoiceExtracted(sampleInv);
      onOpenReviewModal(sampleInv);
    }, 1200);
  };

  return (
    <div className="pt-2 pb-12 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
      {/* Left Column: Upload Logic */}
      <div className="lg:col-span-7 space-y-6">
        <section>
          <header className="mb-4">
            <h2 className="font-display-md text-3xl sm:text-4xl text-[#1b1c19] mb-1">
              Document Intake
            </h2>
            <p className="text-[#444748] text-sm leading-relaxed max-w-lg">
              Submit invoices, receipts, or bank statements. Our Gemini AI handles OCR extraction, field validation, and ledger archival automatically.
            </p>
          </header>

          {/* Drag and Drop Zone */}
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragOver(true);
            }}
            onDragLeave={() => setIsDragOver(false)}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            className={`relative group cursor-pointer border-2 transition-all p-8 sm:p-12 flex flex-col items-center justify-center min-h-[360px] text-center overflow-hidden bg-white shadow-xs ${
              isDragOver
                ? 'border-[#000000] bg-[#f0eee9]'
                : 'border-[#1b1c19] hover:bg-[#fbf9f4]'
            }`}
          >
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileInputChange}
              accept="application/pdf,image/png,image/jpeg,image/heic"
              className="hidden"
            />

            {/* Corner Decorative Borders */}
            <div className="absolute top-3 left-3 w-6 h-6 border-t-2 border-l-2 border-[#1b1c19]/30"></div>
            <div className="absolute top-3 right-3 w-6 h-6 border-t-2 border-r-2 border-[#1b1c19]/30"></div>
            <div className="absolute bottom-3 left-3 w-6 h-6 border-b-2 border-l-2 border-[#1b1c19]/30"></div>
            <div className="absolute bottom-3 right-3 w-6 h-6 border-b-2 border-r-2 border-[#1b1c19]/30"></div>

            <div className="z-10 flex flex-col items-center">
              <div className="w-16 h-16 bg-[#eae8e3] border border-[#1b1c19] flex items-center justify-center mb-4 group-hover:scale-105 transition-transform shadow-xs">
                <span
                  className="material-symbols-outlined text-3xl text-[#1b1c19]"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  upload_file
                </span>
              </div>

              {isProcessing ? (
                <div className="space-y-2">
                  <h3 className="font-headline-sm text-lg text-[#1b1c19] font-bold">
                    Analyzing Document with Gemini AI...
                  </h3>
                  <div className="w-48 h-2 bg-[#eae8e3] mx-auto overflow-hidden">
                    <div className="bg-[#000000] h-full w-2/3 animate-pulse"></div>
                  </div>
                  <p className="font-mono text-xs text-[#006e06]">Extracting fields & line items</p>
                </div>
              ) : (
                <>
                  <h3 className="font-headline-sm text-xl text-[#1b1c19] mb-1 font-bold">
                    Drop invoice files here
                  </h3>
                  <p className="font-label-caps text-xs text-[#444748] uppercase tracking-widest mb-4">
                    OR CLICK TO BROWSE LOCAL STORAGE
                  </p>
                  <div className="flex gap-2">
                    <span className="px-3 py-1 bg-[#e4e2dd] border border-[#1b1c19]/10 font-mono text-xs text-[#1b1c19]">
                      PDF
                    </span>
                    <span className="px-3 py-1 bg-[#e4e2dd] border border-[#1b1c19]/10 font-mono text-xs text-[#1b1c19]">
                      PNG
                    </span>
                    <span className="px-3 py-1 bg-[#e4e2dd] border border-[#1b1c19]/10 font-mono text-xs text-[#1b1c19]">
                      JPG
                    </span>
                  </div>
                </>
              )}
            </div>

            <div className="absolute bottom-0 left-0 w-full h-1 bg-[#1b1c19]"></div>
          </div>
        </section>

        {/* Preset Sample Invoices Trigger */}
        <section className="bg-[#ffffff] border border-[#1b1c19]/10 p-4 space-y-3">
          <div className="flex justify-between items-center">
            <span className="font-label-caps text-xs text-[#1b1c19] font-bold">
              TRY WITH 1-CLICK SAMPLE INVOICES:
            </span>
            <span className="font-mono text-[11px] text-[#006e06]">GEMINI TEST PRESETS</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            <button
              onClick={() => handleTriggerSample('hardware')}
              className="px-3 py-2 bg-[#f0eee9] hover:bg-[#eae8e3] border border-[#1b1c19]/10 text-xs font-mono text-left cursor-pointer transition-colors"
            >
              📄 Equipment Invoice
              <span className="block text-[10px] text-[#444748]">Supply Co. ($1,450)</span>
            </button>
            <button
              onClick={() => handleTriggerSample('receipt')}
              className="px-3 py-2 bg-[#f0eee9] hover:bg-[#eae8e3] border border-[#1b1c19]/10 text-xs font-mono text-left cursor-pointer transition-colors"
            >
              📝 Handwritten Receipt
              <span className="block text-[10px] text-[#ed4a15]">Paper Mill ($1,240.50)</span>
            </button>
            <button
              onClick={() => handleTriggerSample('cloud')}
              className="px-3 py-2 bg-[#f0eee9] hover:bg-[#eae8e3] border border-[#1b1c19]/10 text-xs font-mono text-left cursor-pointer transition-colors"
            >
              ☁️ Cloud Subscription
              <span className="block text-[10px] text-[#006e06]">Cloud Infra ($299.00)</span>
            </button>
          </div>
        </section>

        {/* Workspace Ingestion Email Section */}
        <section className="bg-[#f5f3ee] border border-[#1b1c19]/10 p-5 relative overflow-hidden">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative z-10">
            <div>
              <span className="font-label-caps text-xs text-[#444748] block mb-1">
                DIRECT INGESTION EMAIL ALIAS
              </span>
              <p className="font-data-lg text-lg sm:text-xl text-[#1b1c19] tracking-tight font-bold">
                workspace-123@clearledger.ai
              </p>
              <p className="text-xs text-[#444748] mt-1">
                Forward vendor invoice emails directly to this address for auto-processing
              </p>
            </div>
            <button
              onClick={handleCopyEmail}
              className="bg-[#000000] text-white px-4 py-2.5 flex items-center gap-2 hover:bg-[#444748] transition-colors cursor-pointer self-start sm:self-auto shrink-0"
            >
              <span className="material-symbols-outlined text-sm">content_copy</span>
              <span className="font-label-caps text-xs">
                {copiedEmail ? 'COPIED!' : 'COPY ADDRESS'}
              </span>
            </button>
          </div>
        </section>
      </div>

      {/* Right Column: Processing Queue */}
      <div className="lg:col-span-5">
        <div className="sticky top-20">
          <div className="bg-white border border-[#1b1c19] flex flex-col min-h-[540px] shadow-xs">
            <header className="p-4 border-b-2 border-[#1b1c19] flex justify-between items-center bg-[#e4e2dd]">
              <h3 className="font-label-caps text-xs uppercase font-bold text-[#1b1c19]">
                BATCH PROCESSING QUEUE
              </h3>
              <span className="font-data-sm text-xs text-[#444748]">
                {batchItems.length} Items total
              </span>
            </header>

            <div className="flex-1 overflow-y-auto divide-y divide-[#1b1c19]/10">
              {batchItems.map((item) => (
                <div
                  key={item.id}
                  className="p-4 flex gap-3 items-start hover:bg-[#f5f3ee] transition-colors"
                >
                  <div className="w-12 h-16 bg-[#e4e2dd] border border-[#1b1c19]/20 shrink-0 flex items-center justify-center overflow-hidden">
                    {item.thumbnailUrl ? (
                      <img
                        src={item.thumbnailUrl}
                        alt="Document thumbnail"
                        className="w-full h-full object-cover grayscale opacity-70"
                      />
                    ) : (
                      <span className="material-symbols-outlined text-[#444748]">
                        description
                      </span>
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start mb-1">
                      <h4 className="font-headline-sm text-sm truncate text-[#1b1c19] font-medium">
                        {item.fileName}
                      </h4>
                      <span
                        className={`font-data-sm text-xs font-bold ${
                          item.status === 'verified'
                            ? 'text-[#006e06]'
                            : item.status === 'low_confidence'
                            ? 'text-[#ed4a15]'
                            : 'text-[#444748]'
                        }`}
                      >
                        {item.progress}%
                      </span>
                    </div>

                    <div className="w-full h-1.5 bg-[#eae8e3] mb-1.5">
                      <div
                        className={`h-full transition-all duration-500 ${
                          item.status === 'verified'
                            ? 'bg-[#006e06]'
                            : item.status === 'low_confidence'
                            ? 'bg-[#ed4a15]'
                            : 'bg-[#1b1c19]'
                        }`}
                        style={{ width: `${item.progress}%` }}
                      ></div>
                    </div>

                    <p
                      className={`font-label-caps text-[10px] ${
                        item.status === 'low_confidence'
                          ? 'text-[#ed4a15]'
                          : item.status === 'verified'
                          ? 'text-[#006e06]'
                          : 'text-[#444748]'
                      }`}
                    >
                      {item.statusText}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <footer className="p-4 bg-[#f0eee9] border-t border-[#1b1c19]/10 flex flex-col gap-2">
              <button
                onClick={() => {
                  alert('Opening all pending batch items in sequence...');
                }}
                className="w-full bg-[#000000] text-white py-3 font-label-caps tracking-widest text-xs hover:opacity-90 transition-opacity cursor-pointer font-bold"
              >
                REVIEW ALL BATCHES
              </button>
              <p className="text-center font-data-sm text-[10px] text-[#444748]">
                Processing powered by Gemini 3.6 Flash JSON Schema Extraction
              </p>
            </footer>
          </div>
        </div>
      </div>
    </div>
  );
};
