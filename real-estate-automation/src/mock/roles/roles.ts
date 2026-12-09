export interface Role {
  id: string;
  name: string;
  description: string;
  usersCount: number;
  status: 'Active' | 'Inactive';
  color: string;
  departments: string[];
  permissionsCount: number;
  createdAt: string;
  createdBy: string;
  lastUpdated: string;
}

export const mockRoles: Role[] = [
  {
    id: 'r-001',
    name: 'Administrator',
    description: 'Full system access including billing, settings, and team management.',
    usersCount: 3,
    status: 'Active',
    color: 'bg-brand-purple',
    departments: ['All Departments'],
    permissionsCount: 145,
    createdAt: '2021-01-15T00:00:00Z',
    createdBy: 'System',
    lastUpdated: new Date().toISOString()
  },
  {
    id: 'r-002',
    name: 'Sales Manager',
    description: 'Can view team pipeline, approve deals, and manage sales agents.',
    usersCount: 12,
    status: 'Active',
    color: 'bg-blue-500',
    departments: ['Sales'],
    permissionsCount: 86,
    createdAt: '2022-03-10T00:00:00Z',
    createdBy: 'Sarah Jenkins',
    lastUpdated: new Date(Date.now() - 86400000).toISOString()
  },
  {
    id: 'r-003',
    name: 'Sales Agent',
    description: 'Standard access for real estate agents. Can manage own leads and deals.',
    usersCount: 45,
    status: 'Active',
    color: 'bg-success',
    departments: ['Sales'],
    permissionsCount: 42,
    createdAt: '2022-03-10T00:00:00Z',
    createdBy: 'Sarah Jenkins',
    lastUpdated: new Date(Date.now() - 172800000).toISOString()
  },
  {
    id: 'r-004',
    name: 'Marketing Manager',
    description: 'Access to campaigns, lead sources, and marketing analytics.',
    usersCount: 4,
    status: 'Active',
    color: 'bg-amber-500',
    departments: ['Marketing'],
    permissionsCount: 64,
    createdAt: '2022-06-15T00:00:00Z',
    createdBy: 'Emma Watson',
    lastUpdated: new Date(Date.now() - 432000000).toISOString()
  },
  {
    id: 'r-005',
    name: 'External Broker',
    description: 'Limited read-only access for partnered external brokers.',
    usersCount: 8,
    status: 'Inactive',
    color: 'bg-gray-500',
    departments: ['Partnerships'],
    permissionsCount: 12,
    createdAt: '2023-01-20T00:00:00Z',
    createdBy: 'System',
    lastUpdated: new Date(Date.now() - 2592000000).toISOString()
  }
];
