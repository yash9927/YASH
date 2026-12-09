import type { PricingPlan } from './types';

export const mockPlans: PricingPlan[] = [
  {
    id: 'starter',
    name: 'Starter',
    description: 'Perfect for solo agents and small teams.',
    monthlyPrice: 49,
    annualPrice: 39,
    users: 3,
    storage: 10,
    apiRequests: 1000,
    features: [
      { name: 'Lead Management', included: true },
      { name: 'Basic Pipeline', included: true },
      { name: 'Email Integration', included: true },
      { name: 'AI Assistant', included: false },
      { name: 'Custom Automations', included: false },
    ]
  },
  {
    id: 'professional',
    name: 'Professional',
    description: 'Advanced tools for growing brokerages.',
    monthlyPrice: 99,
    annualPrice: 79,
    users: 10,
    storage: 50,
    apiRequests: 10000,
    isRecommended: true,
    features: [
      { name: 'Lead Management', included: true },
      { name: 'Advanced Pipeline', included: true },
      { name: 'Email Integration', included: true },
      { name: 'AI Assistant', included: true },
      { name: 'Custom Automations', included: false },
    ]
  },
  {
    id: 'business',
    name: 'Business',
    description: 'Full power for established agencies.',
    monthlyPrice: 199,
    annualPrice: 159,
    users: 25,
    storage: 250,
    apiRequests: 50000,
    features: [
      { name: 'Lead Management', included: true },
      { name: 'Advanced Pipeline', included: true },
      { name: 'Email Integration', included: true },
      { name: 'AI Assistant', included: true },
      { name: 'Custom Automations', included: true },
    ]
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    description: 'Custom solutions for large organizations.',
    monthlyPrice: 499,
    annualPrice: 399,
    users: 100,
    storage: 1000,
    apiRequests: 500000,
    features: [
      { name: 'Lead Management', included: true },
      { name: 'Advanced Pipeline', included: true },
      { name: 'Email Integration', included: true },
      { name: 'AI Assistant', included: true },
      { name: 'Custom Automations', included: true },
    ]
  }
];
