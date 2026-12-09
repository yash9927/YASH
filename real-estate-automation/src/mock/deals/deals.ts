import dayjs from 'dayjs';

export type DealStage = 'New' | 'Qualified' | 'Property Visit' | 'Negotiation' | 'Documentation' | 'Payment Pending' | 'Won' | 'Lost';
export type DealPriority = 'Low' | 'Medium' | 'High' | 'Urgent';

export interface Deal {
  id: string;
  name: string;
  clientId: string;
  clientName: string;
  leadId?: string;
  propertyId: string;
  propertyName: string;
  assignedAgent: string;
  stage: DealStage;
  priority: DealPriority;
  expectedRevenue: number;
  probability: number;
  closingDate: string;
  status: 'Active' | 'Won' | 'Lost';
  createdDate: string;
  lastActivity: string;
  source: string;
  tags: string[];
}

export const dealStages: DealStage[] = [
  'New', 'Qualified', 'Property Visit', 'Negotiation', 'Documentation', 'Payment Pending', 'Won', 'Lost'
];

export const mockDeals: Deal[] = [
  {
    id: 'DEAL-001',
    name: 'Skyline Penthouse Acquisition',
    clientId: 'CLI-001',
    clientName: 'Marcus Holdings',
    propertyId: 'PROP-001',
    propertyName: 'Skyline Penthouse',
    assignedAgent: 'Sarah Jenkins',
    stage: 'Negotiation',
    priority: 'High',
    expectedRevenue: 4500000,
    probability: 75,
    closingDate: dayjs().add(15, 'day').toISOString(),
    status: 'Active',
    createdDate: dayjs().subtract(30, 'day').toISOString(),
    lastActivity: dayjs().subtract(2, 'hour').toISOString(),
    source: 'Referral',
    tags: ['Luxury', 'Cash Buyer']
  },
  {
    id: 'DEAL-002',
    name: 'Marina Villa Expansion',
    clientId: 'CLI-002',
    clientName: 'Oceanview Trust',
    propertyId: 'PROP-002',
    propertyName: 'Marina Villa',
    assignedAgent: 'Alex Mercer',
    stage: 'Documentation',
    priority: 'Urgent',
    expectedRevenue: 8200000,
    probability: 90,
    closingDate: dayjs().add(5, 'day').toISOString(),
    status: 'Active',
    createdDate: dayjs().subtract(45, 'day').toISOString(),
    lastActivity: dayjs().subtract(1, 'day').toISOString(),
    source: 'Website',
    tags: ['Waterfront', 'Corporate']
  },
  {
    id: 'DEAL-003',
    name: 'Downtown Loft Investment',
    clientId: 'CLI-003',
    clientName: 'Emma Watson',
    propertyId: 'PROP-003',
    propertyName: 'Downtown Loft',
    assignedAgent: 'Sarah Jenkins',
    stage: 'Qualified',
    priority: 'Medium',
    expectedRevenue: 1250000,
    probability: 40,
    closingDate: dayjs().add(45, 'day').toISOString(),
    status: 'Active',
    createdDate: dayjs().subtract(10, 'day').toISOString(),
    lastActivity: dayjs().subtract(3, 'day').toISOString(),
    source: 'Social Media',
    tags: ['First Time Buyer']
  },
  {
    id: 'DEAL-004',
    name: 'Highland Estate Sale',
    clientId: 'CLI-004',
    clientName: 'Summit Group',
    propertyId: 'PROP-004',
    propertyName: 'Highland Estate',
    assignedAgent: 'Marketing Team',
    stage: 'Won',
    priority: 'High',
    expectedRevenue: 5400000,
    probability: 100,
    closingDate: dayjs().subtract(2, 'day').toISOString(),
    status: 'Won',
    createdDate: dayjs().subtract(90, 'day').toISOString(),
    lastActivity: dayjs().subtract(2, 'day').toISOString(),
    source: 'Direct Mail',
    tags: ['Luxury', 'Completed']
  },
  {
    id: 'DEAL-005',
    name: 'Sunnyvale Pre-construction',
    clientId: 'CLI-005',
    clientName: 'Valley Builders LLC',
    propertyId: 'PROP-005',
    propertyName: 'Sunnyvale Townhouse',
    assignedAgent: 'Alex Mercer',
    stage: 'Property Visit',
    priority: 'Low',
    expectedRevenue: 850000,
    probability: 25,
    closingDate: dayjs().add(60, 'day').toISOString(),
    status: 'Active',
    createdDate: dayjs().subtract(5, 'day').toISOString(),
    lastActivity: dayjs().subtract(1, 'day').toISOString(),
    source: 'Zillow',
    tags: ['New Construction']
  },
  {
    id: 'DEAL-006',
    name: 'Central Plaza Commercial',
    clientId: 'CLI-006',
    clientName: 'TechCorp Industries',
    propertyId: 'PROP-006',
    propertyName: 'Central Plaza Office',
    assignedAgent: 'Sarah Jenkins',
    stage: 'New',
    priority: 'High',
    expectedRevenue: 12500000,
    probability: 10,
    closingDate: dayjs().add(120, 'day').toISOString(),
    status: 'Active',
    createdDate: dayjs().subtract(1, 'day').toISOString(),
    lastActivity: dayjs().subtract(1, 'day').toISOString(),
    source: 'Networking',
    tags: ['Commercial', 'High Value']
  }
];
