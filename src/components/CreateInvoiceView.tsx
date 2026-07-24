import React, { useState } from 'react';
import { Invoice, LineItem, ShopSettings } from '../types';

interface CreateInvoiceViewProps {
  shopSettings: ShopSettings;
  onInvoiceCreated: (newInvoice: Invoice) => void;
  onOpenSettings: () => void;
}

export const CreateInvoiceView: React.FC<CreateInvoiceViewProps> = ({
  shopSettings,
  onInvoiceCreated,
  onOpenSettings,
}) => {
  const [clientName, setClientName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [clientAddress, setClientAddress] = useState('');
  const [invoiceNumber, setInvoiceNumber] = useState(
    `INV-${new Date().getFullYear()}-${Math.floor(100 + Math.random() * 900)}`
  );
  const [invoiceDate, setInvoiceDate] = useState(
    new Date().toISOString().split('T')[0]
  );
  const [dueDate, setDueDate] = useState(
    new Date(Date.now() + 14 * 86400000).toISOString().split('T')[0]
  );
  const [category, setCategory] = useState('SALES / SERVICES');
  const [items, setItems] = useState<LineItem[]>([
    {
      id: 'li-1',
      description: 'Web Design & Branding Service',
      quantity: 1,
      unit_price: 250.0,
      amount: 250.0,
    },
  ]);
  const [taxRate, setTaxRate] = useState<number>(5); // 5%
  const [discountAmount, setDiscountAmount] = useState<number>(0);
  const [notes, setNotes] = useState('Thank you for your business! Payment due in 14 days.');

  const [generatedInvoice, setGeneratedInvoice] = useState<Invoice | null>(null);

  const handleAddItem = () => {
    const newItem: LineItem = {
      id: `li-${Date.now()}`,
      description: '',
      quantity: 1,
      unit_price: 0,
      amount: 0,
    };
    setItems([...items, newItem]);
  };

  const handleUpdateItem = (index: number, field: keyof LineItem, val: any) => {
    const updated = [...items];
    updated[index] = { ...updated[index], [field]: val };

    if (field === 'quantity' || field === 'unit_price') {
      const q = Number(updated[index].quantity) || 0;
      const p = Number(updated[index].unit_price) || 0;
      updated[index].amount = q * p;
    }

    setItems(updated);
  };

  const handleRemoveItem = (index: number) => {
    if (items.length <= 1) return;
    setItems(items.filter((_, i) => i !== index));
  };

  // Calculations
  const subtotal = items.reduce((sum, item) => sum + (item.amount || 0), 0);
  const taxAmount = (subtotal * taxRate) / 100;
  const grandTotal = Math.max(0, subtotal + taxAmount - (Number(discountAmount) || 0));

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();

    if (!clientName.trim()) {
      alert('Please enter a customer or client name.');
      return;
    }

    const newInv: Invoice = {
      id: `INV-GEN-${Date.now().toString().slice(-6)}`,
      workspace_id: 'workspace-123',
      source_type: 'generated',
      original_file_name: `Invoice_${invoiceNumber}.pdf`,
      status: 'processed',
      vendor_name: shopSettings.shopName || 'My Shop',
      shop_logo: shopSettings.shopLogoUrl,
      client_name: clientName,
      client_email: clientEmail,
      client_address: clientAddress,
      category,
      invoice_number: invoiceNumber,
      invoice_date: invoiceDate,
      due_date: dueDate,
      total_amount: Number(grandTotal.toFixed(2)),
      tax_amount: Number(taxAmount.toFixed(2)),
      discount_amount: Number(discountAmount) || 0,
      currency: 'USD',
      confidence_scores: {
        vendor_name: 1.0,
        invoice_number: 1.0,
        invoice_date: 1.0,
        total_amount: 1.0,
      },
      overall_confidence: 1.0,
      line_items: items.map((it) => ({
        ...it,
        description: it.description || 'Service or Item',
      })),
      notations: notes,
      created_at: new Date().toISOString(),
      processed_at: new Date().toISOString(),
    };

    setGeneratedInvoice(newInv);
    onInvoiceCreated(newInv);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6 pb-12 max-w-5xl mx-auto">
      {/* Header Banner */}
      <div className="border-b border-[#1b1c19]/10 pb-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <span className="font-label-caps text-xs text-[#006e06] font-bold">
            EASY INVOICE GENERATOR
          </span>
          <h2 className="font-display-md text-3xl sm:text-4xl text-[#1b1c19]">
            Create & Generate Invoice
          </h2>
          <p className="text-xs text-[#444748] mt-1">
            Fill in the customer details below and click Generate to produce a ready-to-send invoice.
          </p>
        </div>

        {/* Shop Logo Badge */}
        <div className="bg-[#f0eee9] border border-[#1b1c19]/20 p-3 flex items-center gap-3 shrink-0">
          {shopSettings.shopLogoUrl ? (
            <img
              src={shopSettings.shopLogoUrl}
              alt="Shop Logo"
              className="w-12 h-12 object-contain border border-[#1b1c19]/10 bg-white p-1"
            />
          ) : (
            <div className="w-12 h-12 bg-[#eae8e3] border border-dashed border-[#1b1c19]/30 flex items-center justify-center font-mono text-[10px] text-[#444748] text-center p-1">
              No Logo
            </div>
          )}
          <div>
            <p className="font-headline-sm text-xs font-bold text-[#1b1c19]">
              {shopSettings.shopName || 'My Shop'}
            </p>
            <button
              onClick={onOpenSettings}
              className="font-label-caps text-[10px] text-[#006e06] underline hover:text-black transition-colors cursor-pointer block mt-0.5"
            >
              {shopSettings.shopLogoUrl ? 'Change Shop Logo' : '+ Upload Logo in Settings'}
            </button>
          </div>
        </div>
      </div>

      {!generatedInvoice ? (
        /* STEP 2 FORM: ENTER DETAILS & CLICK GENERATE */
        <form onSubmit={handleGenerate} className="space-y-6 bg-white border border-[#1b1c19] p-6 shadow-xs">
          {/* Shop Header Banner inside Form */}
          <div className="bg-[#f5f3ee] p-4 border border-[#1b1c19]/10 flex flex-col sm:flex-row justify-between items-center gap-3">
            <div className="flex items-center gap-3">
              {shopSettings.shopLogoUrl ? (
                <img
                  src={shopSettings.shopLogoUrl}
                  alt="Shop Logo"
                  className="w-14 h-14 object-contain bg-white border border-[#1b1c19]/20 p-1"
                />
              ) : (
                <div className="w-14 h-14 bg-[#eae8e3] border border-dashed border-[#1b1c19]/30 flex items-center justify-center text-xs font-mono text-[#444748]">
                  LOGO
                </div>
              )}
              <div>
                <h3 className="font-headline-sm text-base text-[#1b1c19] font-bold">
                  {shopSettings.shopName || 'Your Shop Name'}
                </h3>
                <p className="text-xs text-[#444748]">
                  {shopSettings.shopAddress || '123 Main Street'} | {shopSettings.shopPhone || '(555) 019-2831'}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onOpenSettings}
              className="text-xs font-label-caps bg-white border border-[#1b1c19] px-3 py-1.5 hover:bg-[#eae8e3] transition-colors cursor-pointer"
            >
              ⚙️ SHOP LOGO SETTINGS
            </button>
          </div>

          {/* Section 1: Client & Invoice Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Customer Details */}
            <div className="space-y-3 bg-[#fbf9f4] p-4 border border-[#1b1c19]/10">
              <h4 className="font-label-caps text-xs text-[#1b1c19] font-bold border-b border-[#1b1c19]/10 pb-1">
                1. CLIENT / CUSTOMER DETAILS
              </h4>

              <div>
                <label className="font-label-caps text-[11px] text-[#1b1c19] block mb-1">
                  CUSTOMER NAME <span className="text-[#ed4a15]">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. John Doe / Acme Store"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  className="w-full bg-white border border-[#1b1c19]/20 p-2.5 font-sans text-sm outline-none focus:border-[#1b1c19]"
                />
              </div>

              <div>
                <label className="font-label-caps text-[11px] text-[#1b1c19] block mb-1">
                  CUSTOMER EMAIL (OPTIONAL)
                </label>
                <input
                  type="email"
                  placeholder="john@example.com"
                  value={clientEmail}
                  onChange={(e) => setClientEmail(e.target.value)}
                  className="w-full bg-white border border-[#1b1c19]/20 p-2.5 font-sans text-sm outline-none focus:border-[#1b1c19]"
                />
              </div>

              <div>
                <label className="font-label-caps text-[11px] text-[#1b1c19] block mb-1">
                  BILLING ADDRESS (OPTIONAL)
                </label>
                <textarea
                  rows={2}
                  placeholder="Street, City, State, ZIP"
                  value={clientAddress}
                  onChange={(e) => setClientAddress(e.target.value)}
                  className="w-full bg-white border border-[#1b1c19]/20 p-2.5 font-sans text-sm outline-none focus:border-[#1b1c19] resize-none"
                />
              </div>
            </div>

            {/* Invoice Meta */}
            <div className="space-y-3 bg-[#fbf9f4] p-4 border border-[#1b1c19]/10">
              <h4 className="font-label-caps text-xs text-[#1b1c19] font-bold border-b border-[#1b1c19]/10 pb-1">
                2. INVOICE METADATA
              </h4>

              <div>
                <label className="font-label-caps text-[11px] text-[#1b1c19] block mb-1">
                  INVOICE NUMBER
                </label>
                <input
                  type="text"
                  value={invoiceNumber}
                  onChange={(e) => setInvoiceNumber(e.target.value)}
                  className="w-full bg-white border border-[#1b1c19]/20 p-2.5 font-mono text-sm outline-none focus:border-[#1b1c19]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-label-caps text-[11px] text-[#1b1c19] block mb-1">
                    INVOICE DATE
                  </label>
                  <input
                    type="date"
                    value={invoiceDate}
                    onChange={(e) => setInvoiceDate(e.target.value)}
                    className="w-full bg-white border border-[#1b1c19]/20 p-2.5 font-mono text-sm outline-none focus:border-[#1b1c19]"
                  />
                </div>
                <div>
                  <label className="font-label-caps text-[11px] text-[#1b1c19] block mb-1">
                    DUE DATE
                  </label>
                  <input
                    type="date"
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                    className="w-full bg-white border border-[#1b1c19]/20 p-2.5 font-mono text-sm outline-none focus:border-[#1b1c19]"
                  />
                </div>
              </div>

              <div>
                <label className="font-label-caps text-[11px] text-[#1b1c19] block mb-1">
                  CATEGORY
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full bg-white border border-[#1b1c19]/20 p-2.5 font-sans text-sm outline-none focus:border-[#1b1c19]"
                >
                  <option value="SALES / SERVICES">SALES / SERVICES</option>
                  <option value="CONSULTING">CONSULTING</option>
                  <option value="RETAIL PRODUCTS">RETAIL PRODUCTS</option>
                  <option value="REPAIR / MAINTENANCE">REPAIR / MAINTENANCE</option>
                </select>
              </div>
            </div>
          </div>

          {/* Section 2: Items Table */}
          <div className="space-y-3 bg-[#fbf9f4] p-4 border border-[#1b1c19]/10">
            <div className="flex justify-between items-center border-b border-[#1b1c19]/10 pb-2">
              <h4 className="font-label-caps text-xs text-[#1b1c19] font-bold">
                3. ITEMS & SERVICES LIST
              </h4>
              <button
                type="button"
                onClick={handleAddItem}
                className="bg-[#000000] text-white px-3 py-1.5 font-label-caps text-xs hover:opacity-85 transition-opacity cursor-pointer flex items-center gap-1 font-bold"
              >
                <span className="material-symbols-outlined text-sm">add</span> ADD ITEM
              </button>
            </div>

            <div className="space-y-3 pt-1">
              {items.map((item, idx) => (
                <div
                  key={item.id}
                  className="bg-white border border-[#1b1c19]/20 p-3 grid grid-cols-12 gap-3 items-center"
                >
                  <div className="col-span-12 sm:col-span-5">
                    <label className="font-label-caps text-[10px] text-[#444748] block mb-0.5">
                      ITEM DESCRIPTION #{idx + 1}
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Graphic Design / Product Unit"
                      value={item.description}
                      onChange={(e) => handleUpdateItem(idx, 'description', e.target.value)}
                      className="w-full bg-[#f0eee9] p-2 border border-[#1b1c19]/10 text-sm font-sans outline-none focus:bg-white"
                    />
                  </div>

                  <div className="col-span-4 sm:col-span-2">
                    <label className="font-label-caps text-[10px] text-[#444748] block mb-0.5">
                      QTY
                    </label>
                    <input
                      type="number"
                      min="1"
                      value={item.quantity}
                      onChange={(e) => handleUpdateItem(idx, 'quantity', Number(e.target.value))}
                      className="w-full bg-[#f0eee9] p-2 border border-[#1b1c19]/10 text-sm font-mono text-center outline-none focus:bg-white"
                    />
                  </div>

                  <div className="col-span-4 sm:col-span-2">
                    <label className="font-label-caps text-[10px] text-[#444748] block mb-0.5">
                      PRICE ($)
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      min="0"
                      value={item.unit_price}
                      onChange={(e) => handleUpdateItem(idx, 'unit_price', Number(e.target.value))}
                      className="w-full bg-[#f0eee9] p-2 border border-[#1b1c19]/10 text-sm font-mono text-right outline-none focus:bg-white"
                    />
                  </div>

                  <div className="col-span-3 sm:col-span-2 text-right">
                    <label className="font-label-caps text-[10px] text-[#444748] block mb-0.5">
                      AMOUNT
                    </label>
                    <span className="font-data-lg text-base font-bold text-[#1b1c19] block py-1">
                      ${(item.amount || 0).toFixed(2)}
                    </span>
                  </div>

                  <div className="col-span-1 text-center">
                    {items.length > 1 && (
                      <button
                        type="button"
                        onClick={() => handleRemoveItem(idx)}
                        className="text-[#ed4a15] hover:text-black p-1 cursor-pointer"
                        title="Remove Item"
                      >
                        <span className="material-symbols-outlined text-lg">delete</span>
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Calculations Summary */}
            <div className="border-t border-[#1b1c19]/10 pt-4 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
              <div className="w-full sm:w-1/2 space-y-3">
                <div>
                  <label className="font-label-caps text-[11px] text-[#1b1c19] block mb-1">
                    TAX RATE (%)
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    min="0"
                    value={taxRate}
                    onChange={(e) => setTaxRate(Number(e.target.value))}
                    className="w-32 bg-white border border-[#1b1c19]/20 p-2 font-mono text-sm outline-none"
                  />
                </div>

                <div>
                  <label className="font-label-caps text-[11px] text-[#1b1c19] block mb-1">
                    DISCOUNT ($)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    value={discountAmount}
                    onChange={(e) => setDiscountAmount(Number(e.target.value))}
                    className="w-32 bg-white border border-[#1b1c19]/20 p-2 font-mono text-sm outline-none"
                  />
                </div>
              </div>

              <div className="w-full sm:w-1/2 bg-white p-4 border border-[#1b1c19] text-right space-y-1.5 font-mono">
                <div className="flex justify-between text-xs text-[#444748]">
                  <span>Subtotal:</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-xs text-[#444748]">
                  <span>Tax ({taxRate}%):</span>
                  <span>+${taxAmount.toFixed(2)}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-xs text-[#006e06]">
                    <span>Discount:</span>
                    <span>-${Number(discountAmount).toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between text-lg font-bold text-[#1b1c19] border-t border-[#1b1c19] pt-2 mt-2">
                  <span>GRAND TOTAL:</span>
                  <span>${grandTotal.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Section 3: Notes */}
          <div>
            <label className="font-label-caps text-[11px] text-[#1b1c19] block mb-1">
              INVOICE NOTES / PAYMENT INSTRUCTIONS
            </label>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full bg-white border border-[#1b1c19]/20 p-2.5 font-sans text-sm outline-none focus:border-[#1b1c19] resize-none"
            />
          </div>

          {/* Submit Big Button */}
          <button
            type="submit"
            className="w-full bg-[#000000] text-white py-4 px-6 font-label-caps text-base tracking-widest hover:opacity-85 transition-opacity flex items-center justify-center gap-2 cursor-pointer shadow-md font-bold"
          >
            <span className="material-symbols-outlined text-xl">bolt</span>
            GENERATE INVOICE NOW
          </button>
        </form>
      ) : (
        /* STEP 3 RESULT: GENERATED PROPER INVOICE VIEW */
        <div className="space-y-6">
          {/* Action Toolbar */}
          <div className="bg-[#f0eee9] border border-[#1b1c19] p-4 flex flex-wrap justify-between items-center gap-3">
            <div className="flex items-center gap-2 text-[#006e06]">
              <span
                className="material-symbols-outlined text-xl"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                check_circle
              </span>
              <span className="font-label-caps text-xs font-bold">
                INVOICE #{generatedInvoice.invoice_number} GENERATED PROPERLY!
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                onClick={handlePrint}
                className="bg-[#000000] text-white px-4 py-2 font-label-caps text-xs hover:opacity-85 transition-opacity cursor-pointer flex items-center gap-1.5 font-bold"
              >
                <span className="material-symbols-outlined text-sm">print</span>
                PRINT / DOWNLOAD PDF
              </button>

              <button
                onClick={() => {
                  alert(`Invoice #${generatedInvoice.invoice_number} saved to your history ledger!`);
                }}
                className="border border-[#1b1c19] text-[#1b1c19] px-4 py-2 font-label-caps text-xs hover:bg-white transition-colors cursor-pointer flex items-center gap-1.5 font-bold"
              >
                <span className="material-symbols-outlined text-sm">save</span>
                SAVED TO LEDGER
              </button>

              <button
                onClick={() => setGeneratedInvoice(null)}
                className="bg-[#e4e2dd] text-[#1b1c19] px-4 py-2 font-label-caps text-xs hover:bg-[#eae8e3] transition-colors cursor-pointer flex items-center gap-1.5 font-bold"
              >
                <span className="material-symbols-outlined text-sm">add_box</span>
                CREATE ANOTHER INVOICE
              </button>
            </div>
          </div>

          {/* Printable Invoice Card */}
          <div className="bg-white border-2 border-[#1b1c19] p-8 sm:p-12 shadow-lg max-w-4xl mx-auto space-y-8 font-sans relative">
            {/* Header with Shop Logo & Name */}
            <div className="flex flex-col sm:flex-row justify-between items-start border-b-2 border-[#1b1c19] pb-6 gap-6">
              <div className="space-y-2">
                {shopSettings.shopLogoUrl ? (
                  <img
                    src={shopSettings.shopLogoUrl}
                    alt={shopSettings.shopName}
                    className="max-h-20 max-w-xs object-contain mb-2"
                  />
                ) : (
                  <div className="font-display-lg text-3xl font-bold uppercase text-[#1b1c19] italic">
                    {shopSettings.shopName || 'MY SHOP'}
                  </div>
                )}
                <h3 className="font-headline-sm text-lg font-bold text-[#1b1c19]">
                  {shopSettings.shopName || 'Shop Name'}
                </h3>
                <p className="text-xs text-[#444748] whitespace-pre-line leading-relaxed font-sans">
                  {shopSettings.shopAddress || '123 Business Way'}
                  {'\n'}
                  Phone: {shopSettings.shopPhone || '(555) 012-3456'} | Email: {shopSettings.shopEmail || 'contact@shop.com'}
                  {shopSettings.taxId && `\nTax ID: ${shopSettings.taxId}`}
                </p>
              </div>

              <div className="text-left sm:text-right space-y-1">
                <span className="font-label-caps text-xs text-[#006e06] font-bold tracking-widest block">
                  INVOICE STATEMENT
                </span>
                <p className="font-data-lg text-2xl font-mono font-bold text-[#1b1c19]">
                  #{generatedInvoice.invoice_number}
                </p>
                <div className="text-xs font-mono text-[#444748] space-y-0.5 pt-1">
                  <p>Date: {generatedInvoice.invoice_date}</p>
                  <p>Due Date: {generatedInvoice.due_date}</p>
                </div>
              </div>
            </div>

            {/* Bill To Info */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 bg-[#fbf9f4] p-4 border border-[#1b1c19]/10">
              <div>
                <span className="font-label-caps text-[10px] text-[#444748] block mb-1">
                  BILLED TO:
                </span>
                <p className="font-headline-sm text-base font-bold text-[#1b1c19]">
                  {generatedInvoice.client_name}
                </p>
                {generatedInvoice.client_email && (
                  <p className="text-xs text-[#444748] font-mono">{generatedInvoice.client_email}</p>
                )}
                {generatedInvoice.client_address && (
                  <p className="text-xs text-[#444748] mt-1 whitespace-pre-line">
                    {generatedInvoice.client_address}
                  </p>
                )}
              </div>

              <div className="sm:text-right">
                <span className="font-label-caps text-[10px] text-[#444748] block mb-1">
                  CATEGORY / STATUS:
                </span>
                <p className="font-mono text-xs font-bold text-[#1b1c19]">
                  {generatedInvoice.category || 'SALES / SERVICES'}
                </p>
                <span className="inline-block mt-2 px-2.5 py-0.5 bg-[#006e06]/10 text-[#006e06] border border-[#006e06] text-xs font-mono font-bold uppercase">
                  UNPAID / ISSUED
                </span>
              </div>
            </div>

            {/* Items Table */}
            <div>
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b-2 border-[#1b1c19] bg-[#f0eee9]">
                    <th className="p-3 font-label-caps text-xs text-[#1b1c19]">ITEM & DESCRIPTION</th>
                    <th className="p-3 font-label-caps text-xs text-[#1b1c19] text-center">QTY</th>
                    <th className="p-3 font-label-caps text-xs text-[#1b1c19] text-right">UNIT PRICE</th>
                    <th className="p-3 font-label-caps text-xs text-[#1b1c19] text-right">TOTAL</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1b1c19]/10">
                  {generatedInvoice.line_items.map((item, idx) => (
                    <tr key={item.id || idx}>
                      <td className="p-3 font-sans text-sm text-[#1b1c19]">
                        {item.description}
                      </td>
                      <td className="p-3 font-mono text-sm text-center text-[#1b1c19]">
                        {item.quantity}
                      </td>
                      <td className="p-3 font-mono text-sm text-right text-[#1b1c19]">
                        ${item.unit_price.toFixed(2)}
                      </td>
                      <td className="p-3 font-mono text-sm text-right font-bold text-[#1b1c19]">
                        ${item.amount.toFixed(2)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Totals Summary */}
            <div className="flex justify-end border-t-2 border-[#1b1c19] pt-4">
              <div className="w-full sm:w-72 space-y-1.5 font-mono text-sm">
                <div className="flex justify-between text-[#444748]">
                  <span>Subtotal:</span>
                  <span>
                    $
                    {(
                      generatedInvoice.total_amount -
                      (generatedInvoice.tax_amount || 0) +
                      (generatedInvoice.discount_amount || 0)
                    ).toFixed(2)}
                  </span>
                </div>
                {generatedInvoice.tax_amount ? (
                  <div className="flex justify-between text-[#444748]">
                    <span>Tax:</span>
                    <span>+${generatedInvoice.tax_amount.toFixed(2)}</span>
                  </div>
                ) : null}
                {generatedInvoice.discount_amount ? (
                  <div className="flex justify-between text-[#006e06]">
                    <span>Discount:</span>
                    <span>-${generatedInvoice.discount_amount.toFixed(2)}</span>
                  </div>
                ) : null}
                <div className="flex justify-between text-lg font-bold text-[#1b1c19] border-t border-[#1b1c19] pt-2 mt-2">
                  <span>TOTAL DUE:</span>
                  <span>${generatedInvoice.total_amount.toFixed(2)}</span>
                </div>
              </div>
            </div>

            {/* Notes & Footer */}
            {generatedInvoice.notations && (
              <div className="border-t border-[#1b1c19]/10 pt-4 text-xs text-[#444748] italic">
                <span className="font-label-caps text-[10px] text-[#1b1c19] not-italic block mb-1">
                  PAYMENT TERMS / NOTES:
                </span>
                {generatedInvoice.notations}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
