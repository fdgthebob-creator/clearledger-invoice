import { Invoice } from '../types';

export const INITIAL_INVOICES: Invoice[] = [
  {
    id: 'INV-8829-01',
    workspace_id: 'workspace-123',
    source_type: 'upload',
    original_file_name: 'SupplyCo_INV8829-01.pdf',
    status: 'needs_review',
    vendor_name: 'Supply Co. International',
    vendor_account: 'ACCT: 8829-SUPPLY',
    category: 'EQUIPMENT & FITTINGS',
    invoice_number: '8829-01',
    invoice_date: '2023-10-24',
    due_date: '2023-11-24',
    total_amount: 570.00,
    currency: 'USD',
    tax_amount: 0.00,
    overall_confidence: 0.92,
    confidence_scores: {
      vendor_name: 0.98,
      invoice_number: 0.99,
      invoice_date: 0.95,
      total_amount: 0.98,
      line_items: 0.68
    },
    line_items: [
      {
        id: 'li-1',
        description: 'Industrial Widget',
        quantity: 1,
        unit_price: 450.00,
        amount: 450.00,
        confidence: 0.98,
        needsCheck: false
      },
      {
        id: 'li-2',
        description: 'Custom Fittings',
        quantity: 3,
        unit_price: 40.00,
        amount: 120.00,
        confidence: 0.58,
        needsCheck: true
      }
    ],
    notations: '',
    created_at: '2023-10-24T08:30:00Z',
    needsCheckReason: 'Handwritten quantity / price ambiguity on custom fittings line item'
  },
  {
    id: 'INV-2023-4409',
    workspace_id: 'workspace-123',
    source_type: 'upload',
    original_file_name: 'Handcrafted_Receipt_Oct.jpg',
    status: 'needs_review',
    vendor_name: 'Handcrafted Paper Co.',
    vendor_account: 'ACCT: 4409-XXX',
    category: 'SUPPLIES',
    invoice_number: 'REC-4409',
    invoice_date: '2023-10-24',
    total_amount: 1240.50,
    currency: 'USD',
    overall_confidence: 0.42,
    confidence_scores: {
      vendor_name: 0.82,
      invoice_number: 0.40,
      invoice_date: 0.75,
      total_amount: 0.42,
      line_items: 0.35
    },
    line_items: [
      {
        id: 'li-h1',
        description: 'Bulk Linen Stock & Watermark Paper',
        quantity: 10,
        unit_price: 124.05,
        amount: 1240.50,
        confidence: 0.42,
        needsCheck: true
      }
    ],
    notations: 'Handwritten receipt - verification required before sync',
    created_at: '2023-10-24T09:12:00Z',
    needsCheckReason: 'Hand-written receipt total blur'
  },
  {
    id: 'INV-2023-088',
    workspace_id: 'workspace-123',
    source_type: 'email',
    original_file_name: 'LedgerTavern_Dinner.pdf',
    status: 'needs_review',
    vendor_name: 'The Ledger Tavern',
    vendor_account: 'ACCT: 9021-MEALS',
    category: 'MEALS & ENT.',
    invoice_number: 'TAV-088',
    invoice_date: '2023-10-23',
    total_amount: 88.00,
    currency: 'USD',
    overall_confidence: 0.58,
    confidence_scores: {
      vendor_name: 0.92,
      invoice_number: 0.85,
      invoice_date: 0.90,
      total_amount: 0.58,
      line_items: 0.55
    },
    line_items: [
      {
        id: 'li-t1',
        description: 'Client Dinner & Refreshments',
        quantity: 1,
        unit_price: 88.00,
        amount: 88.00,
        confidence: 0.58,
        needsCheck: true
      }
    ],
    notations: '',
    created_at: '2023-10-23T20:15:00Z',
    needsCheckReason: 'Category ambiguity - Meals & Entertainment policy check'
  },
  {
    id: 'INV-GL-1002',
    workspace_id: 'workspace-123',
    source_type: 'email',
    original_file_name: 'GlobalLogistics_Oct24.pdf',
    status: 'processed',
    vendor_name: 'Global Logistics Inc.',
    vendor_account: 'ACCT: 1002-XXX',
    category: 'SHIPPING',
    invoice_number: 'GL-1002',
    invoice_date: '2023-10-24',
    due_date: '2023-11-24',
    total_amount: 4500.00,
    currency: 'USD',
    overall_confidence: 0.99,
    confidence_scores: {
      vendor_name: 0.99,
      invoice_number: 0.99,
      invoice_date: 0.99,
      total_amount: 0.99
    },
    line_items: [
      {
        id: 'li-gl1',
        description: 'Freight Shipping & Cargo Transit',
        quantity: 1,
        unit_price: 4500.00,
        amount: 4500.00,
        confidence: 0.99,
        needsCheck: false
      }
    ],
    created_at: '2023-10-24T07:10:00Z',
    processed_at: '2023-10-24T07:11:00Z'
  },
  {
    id: 'INV-CLOUD-229',
    workspace_id: 'workspace-123',
    source_type: 'email',
    original_file_name: 'CloudInfra_Sub_Oct.pdf',
    status: 'processed',
    vendor_name: 'Cloud Infrastructure Ltd.',
    vendor_account: 'RECURRING • SAAS SUBSCRIPTION',
    category: 'INFRASTRUCTURE',
    invoice_number: 'CI-9981',
    invoice_date: '2023-10-22',
    due_date: '2023-11-05',
    total_amount: 299.00,
    currency: 'USD',
    overall_confidence: 0.98,
    confidence_scores: {
      vendor_name: 0.98,
      invoice_number: 0.99,
      invoice_date: 0.98,
      total_amount: 0.98
    },
    line_items: [
      {
        id: 'li-ci1',
        description: 'Monthly Cloud Server Cluster Subscription',
        quantity: 1,
        unit_price: 299.00,
        amount: 299.00,
        confidence: 0.98
      }
    ],
    created_at: '2023-10-22T11:00:00Z',
    processed_at: '2023-10-22T11:01:00Z'
  },
  {
    id: 'INV-METRO-991',
    workspace_id: 'workspace-123',
    source_type: 'email',
    original_file_name: 'MetropolitanUtility_Oct.pdf',
    status: 'processed',
    vendor_name: 'Metropolitan Utility',
    vendor_account: 'ACCT: 991-UTIL',
    category: 'UTILITIES',
    invoice_number: 'UTIL-99128',
    invoice_date: '2023-10-21',
    due_date: '2023-11-10',
    total_amount: 542.12,
    currency: 'USD',
    overall_confidence: 0.96,
    confidence_scores: {
      vendor_name: 0.96,
      invoice_number: 0.97,
      invoice_date: 0.96,
      total_amount: 0.96
    },
    line_items: [
      {
        id: 'li-mu1',
        description: 'Commercial Electric & Water Service',
        quantity: 1,
        unit_price: 542.12,
        amount: 542.12,
        confidence: 0.96
      }
    ],
    created_at: '2023-10-21T14:20:00Z',
    processed_at: '2023-10-21T14:22:00Z'
  },
  {
    id: 'INV-CS-2400',
    workspace_id: 'workspace-123',
    source_type: 'upload',
    original_file_name: 'CloudSystemsInc_Aug.pdf',
    status: 'pending',
    vendor_name: 'Cloud Systems Inc.',
    vendor_account: 'ACCT: CS-8820',
    category: 'INFRASTRUCTURE',
    invoice_number: 'CS-8820-AUG',
    invoice_date: '2023-08-24',
    due_date: '2023-09-24',
    total_amount: 2400.00,
    currency: 'USD',
    overall_confidence: 0.91,
    confidence_scores: {
      vendor_name: 0.95,
      invoice_number: 0.95,
      invoice_date: 0.92,
      total_amount: 0.94
    },
    line_items: [
      {
        id: 'li-cs1',
        description: 'Enterprise Hosting & Data Routing',
        quantity: 1,
        unit_price: 2400.00,
        amount: 2400.00,
        confidence: 0.95
      }
    ],
    created_at: '2023-08-24T10:00:00Z'
  },
  {
    id: 'INV-PM-450',
    workspace_id: 'workspace-123',
    source_type: 'upload',
    original_file_name: 'PaperMillLtd_Aug.pdf',
    status: 'pending',
    vendor_name: 'The Paper Mill Ltd.',
    vendor_account: 'ACCT: PM-3301',
    category: 'SUPPLIES',
    invoice_number: 'PM-3301',
    invoice_date: '2023-08-23',
    due_date: '2023-09-23',
    total_amount: 450.22,
    currency: 'USD',
    overall_confidence: 0.65,
    confidence_scores: {
      vendor_name: 0.90,
      invoice_number: 0.85,
      invoice_date: 0.90,
      total_amount: 0.65
    },
    line_items: [
      {
        id: 'li-pm1',
        description: 'Office Stationary & Paper Roll Order',
        quantity: 5,
        unit_price: 90.04,
        amount: 450.22,
        confidence: 0.65,
        needsCheck: true
      }
    ],
    created_at: '2023-08-23T15:45:00Z'
  }
];

export const INITIAL_BATCH_ITEMS = [
  {
    id: 'batch-1',
    fileName: 'INV-2024-089.pdf',
    fileSize: '1.2 MB',
    progress: 85,
    statusText: 'ANALYZING LINE ITEMS...',
    status: 'processing',
    thumbnailUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB83oXcWmIdXWDjMNo2hjDthAEmXQxXtCWpRleafRbaR72XtRowhFeo-FZJ4V8kcmJqEoPhycX_wMZXgUUA6r0_t9QN1nwE8IXIQCcAMdEOaUeVO94PB8MKnOOWheY9VtRw3knWWubgiae4sfM7g2oFu5HXKwmAhbJajpDbAUhhetR54TmBnXAxpN2eNerfuhX-u4HVGnJGIvAfJQmqbaO1ryaIl4eDikautp6zRD0apB8b5jMS4_t2tWDzQs8Teg9jA5Y9GonuBfxY'
  },
  {
    id: 'batch-2',
    fileName: 'Starbucks_Receipt.jpg',
    fileSize: '480 KB',
    progress: 0,
    statusText: 'WAITING IN QUEUE',
    status: 'queued'
  },
  {
    id: 'batch-3',
    fileName: 'Unknown_Doc_44.pdf',
    fileSize: '2.1 MB',
    progress: 100,
    statusText: 'OCR Confidence Low. Manual review required for total amount.',
    status: 'low_confidence',
    issue: 'Unclear handwritten total'
  },
  {
    id: 'batch-4',
    fileName: 'Adobe_Subscription_May.pdf',
    fileSize: '890 KB',
    progress: 100,
    statusText: 'ARCHIVED IN "EXPENSES"',
    status: 'verified'
  }
];
