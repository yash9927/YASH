export interface FeatureFlag {
  id: string;
  name: string;
  description: string;
  enabled: boolean;
  category: 'Beta' | 'System' | 'Module';
}

export const mockFeatureFlags: FeatureFlag[] = [
  {
    id: 'ff-001',
    name: 'AI Sales Assistant',
    description: 'Enable the experimental AI Copilot in the sidebar.',
    enabled: true,
    category: 'Beta'
  },
  {
    id: 'ff-002',
    name: 'Advanced Analytics v2',
    description: 'Use the new Recharts-based rendering engine.',
    enabled: true,
    category: 'Beta'
  },
  {
    id: 'ff-003',
    name: 'Developer Mode',
    description: 'Show raw API responses and detailed error stacks.',
    enabled: false,
    category: 'System'
  },
  {
    id: 'ff-004',
    name: 'Maintenance Mode',
    description: 'Lock out non-admin users and show maintenance screen.',
    enabled: false,
    category: 'System'
  },
  {
    id: 'ff-005',
    name: 'Property Module',
    description: 'Core CRM Property Management tools.',
    enabled: true,
    category: 'Module'
  },
  {
    id: 'ff-006',
    name: 'Deals Module',
    description: 'Pipeline and Deals management.',
    enabled: true,
    category: 'Module'
  }
];
