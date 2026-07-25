export type InvoiceStatus = 'pending' | 'needs_review' | 'processed' | 'flagged' | 'rejected';

export interface UserProfile {
  uid: string;
  name: string;
  email: string;
  plan: string;
  createdAt: string;
}

export interface ShopSettings {
  shopName: string;
  shopLogoUrl: string;
  shopEmail: string;
  shopPhone: string;
  shopAddress: string;
  taxId: string;
  currencySymbol: string;
}

export interface LineItem {
  id: string;
  description: string;
  quantity: number;
  unit_price: number;
  amount: number;
  confidence?: number;
  needsCheck?: boolean;
}

export interface ConfidenceScores {
  vendor_name: number;
  invoice_number: number;
  invoice_date: number;
  due_date?: number;
  total_amount: number;
  line_items?: number;
}

export interface Invoice {
  id: string;
  workspace_id: string;
  source_type: 'email' | 'upload' | 'sample' | 'generated';
  original_file_name: string;
  original_file_url?: string;
  file_type?: string;
  status: InvoiceStatus;
  vendor_name: string;
  vendor_account?: string;
  shop_logo?: string;
  client_name?: string;
  client_email?: string;
  client_address?: string;
  category?: string;
  invoice_number: string;
  invoice_date: string;
  due_date?: string;
  total_amount: number;
  currency: string;
  tax_amount?: number;
  discount_amount?: number;
  confidence_scores: ConfidenceScores;
  overall_confidence: number;
  line_items: LineItem[];
  notations?: string;
  created_at: string;
  processed_at?: string;
  needsCheckReason?: string;
}

export interface WorkspaceStats {
  timeSavedHours: number;
  invoicesPending: number;
  needsReviewCount: number;
  processedThisWeek: number;
  totalSpendMonth: number;
  planLimit: number;
  processedThisMonth: number;
}

export interface CorrectionLog {
  id: string;
  invoice_id: string;
  field_name: string;
  old_value: string;
  new_value: string;
  corrected_by: string;
  corrected_at: string;
}
