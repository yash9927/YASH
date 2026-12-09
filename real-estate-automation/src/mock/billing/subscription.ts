import type { Subscription } from './types';

export const mockSubscription: Subscription = {
  id: 'sub_123456789',
  planId: 'professional',
  status: 'active',
  cycle: 'annual',
  currentPeriodStart: new Date(Date.now() - 1000 * 60 * 60 * 24 * 45).toISOString(), // 45 days ago
  currentPeriodEnd: new Date(Date.now() + 1000 * 60 * 60 * 24 * 320).toISOString(), // 320 days from now
  cancelAtPeriodEnd: false,
};
