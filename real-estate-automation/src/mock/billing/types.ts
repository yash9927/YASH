export type BillingCycle = 'monthly' | 'annual';
export type InvoiceStatus = 'paid' | 'pending' | 'failed' | 'overdue' | 'refunded';

export interface PlanFeature {
  name: string;
  included: boolean;
  limit?: string | number;
}

export interface PricingPlan {
  id: string;
  name: string;
  description: string;
  monthlyPrice: number;
  annualPrice: number;
  users: number;
  storage: number; // in GB
  apiRequests: number;
  features: PlanFeature[];
  isRecommended?: boolean;
}

export interface PaymentMethod {
  id: string;
  type: 'card' | 'bank';
  last4: string;
  brand?: string; // e.g., 'Visa', 'Mastercard'
  expMonth?: number;
  expYear?: number;
  isDefault: boolean;
}

export interface Subscription {
  id: string;
  planId: string;
  status: 'active' | 'canceled' | 'past_due';
  cycle: BillingCycle;
  currentPeriodStart: string;
  currentPeriodEnd: string;
  cancelAtPeriodEnd: boolean;
}

export interface InvoiceItem {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
  total: number;
}

export interface Invoice {
  id: string;
  number: string;
  date: string;
  dueDate: string;
  amount: number;
  tax: number;
  total: number;
  status: InvoiceStatus;
  paymentMethodId?: string;
  periodStart: string;
  periodEnd: string;
  planName: string;
  items: InvoiceItem[];
}

export interface UsageMetric {
  id: string;
  label: string;
  used: number;
  limit: number;
  unit?: string;
}
