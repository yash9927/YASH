import type { Invoice } from './types';

export const mockInvoices: Invoice[] = [
  {
    id: 'inv_1',
    number: 'INV-2026-08',
    date: new Date(Date.now() - 1000 * 60 * 60 * 24 * 5).toISOString(),
    dueDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 25).toISOString(),
    amount: 79,
    tax: 0,
    total: 79,
    status: 'paid',
    paymentMethodId: 'pm_1',
    periodStart: new Date(Date.now() - 1000 * 60 * 60 * 24 * 35).toISOString(),
    periodEnd: new Date(Date.now() - 1000 * 60 * 60 * 24 * 5).toISOString(),
    planName: 'Professional (Annual)',
    items: [
      { id: 'item_1', description: 'Professional Plan (Annual)', quantity: 1, unitPrice: 79, total: 79 }
    ]
  },
  {
    id: 'inv_2',
    number: 'INV-2026-07',
    date: new Date(Date.now() - 1000 * 60 * 60 * 24 * 36).toISOString(),
    dueDate: new Date(Date.now() - 1000 * 60 * 60 * 24 * 6).toISOString(),
    amount: 99,
    tax: 0,
    total: 99,
    status: 'paid',
    paymentMethodId: 'pm_1',
    periodStart: new Date(Date.now() - 1000 * 60 * 60 * 24 * 66).toISOString(),
    periodEnd: new Date(Date.now() - 1000 * 60 * 60 * 24 * 36).toISOString(),
    planName: 'Professional (Monthly)',
    items: [
      { id: 'item_2', description: 'Professional Plan (Monthly)', quantity: 1, unitPrice: 99, total: 99 }
    ]
  },
  {
    id: 'inv_3',
    number: 'INV-2026-06',
    date: new Date(Date.now() - 1000 * 60 * 60 * 24 * 67).toISOString(),
    dueDate: new Date(Date.now() - 1000 * 60 * 60 * 24 * 37).toISOString(),
    amount: 99,
    tax: 0,
    total: 99,
    status: 'paid',
    paymentMethodId: 'pm_2',
    periodStart: new Date(Date.now() - 1000 * 60 * 60 * 24 * 97).toISOString(),
    periodEnd: new Date(Date.now() - 1000 * 60 * 60 * 24 * 67).toISOString(),
    planName: 'Professional (Monthly)',
    items: [
      { id: 'item_3', description: 'Professional Plan (Monthly)', quantity: 1, unitPrice: 99, total: 99 }
    ]
  },
  {
    id: 'inv_4',
    number: 'INV-2026-05',
    date: new Date(Date.now() - 1000 * 60 * 60 * 24 * 98).toISOString(),
    dueDate: new Date(Date.now() - 1000 * 60 * 60 * 24 * 68).toISOString(),
    amount: 49,
    tax: 0,
    total: 49,
    status: 'refunded',
    paymentMethodId: 'pm_2',
    periodStart: new Date(Date.now() - 1000 * 60 * 60 * 24 * 128).toISOString(),
    periodEnd: new Date(Date.now() - 1000 * 60 * 60 * 24 * 98).toISOString(),
    planName: 'Starter (Monthly)',
    items: [
      { id: 'item_4', description: 'Starter Plan (Monthly)', quantity: 1, unitPrice: 49, total: 49 }
    ]
  }
];
