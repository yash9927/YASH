import type { PaymentMethod } from './types';

export const mockPaymentMethods: PaymentMethod[] = [
  {
    id: 'pm_1',
    type: 'card',
    last4: '4242',
    brand: 'Visa',
    expMonth: 12,
    expYear: 2026,
    isDefault: true
  },
  {
    id: 'pm_2',
    type: 'card',
    last4: '8210',
    brand: 'Mastercard',
    expMonth: 5,
    expYear: 2025,
    isDefault: false
  }
];
