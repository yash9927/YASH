export interface Employee {
  id: string;
  name: string;
  email: string;
  phone: string;
  department: string;
  designation: string;
  role: string;
  manager: string | null;
  status: 'Online' | 'Offline' | 'In Meeting' | 'On Leave';
  joiningDate: string;
  performanceScore: number;
  assignedLeads: number;
  assignedDeals: number;
  assignedTasks: number;
  lastLogin: string;
  avatar: string;
}

export const mockEmployees: Employee[] = [
  {
    id: 'emp-001',
    name: 'Sarah Jenkins',
    email: 'sarah.j@reaplatform.com',
    phone: '+1 (555) 123-4567',
    department: 'Sales',
    designation: 'Senior Sales Director',
    role: 'Admin',
    manager: null,
    status: 'Online',
    joiningDate: '2021-03-15T00:00:00Z',
    performanceScore: 98,
    assignedLeads: 45,
    assignedDeals: 12,
    assignedTasks: 8,
    lastLogin: new Date().toISOString(),
    avatar: 'https://i.pravatar.cc/150?u=sarah'
  },
  {
    id: 'emp-002',
    name: 'Alex Mercer',
    email: 'alex.m@reaplatform.com',
    phone: '+1 (555) 234-5678',
    department: 'Sales',
    designation: 'Real Estate Agent',
    role: 'Agent',
    manager: 'Sarah Jenkins',
    status: 'In Meeting',
    joiningDate: '2022-06-10T00:00:00Z',
    performanceScore: 85,
    assignedLeads: 32,
    assignedDeals: 8,
    assignedTasks: 14,
    lastLogin: new Date(Date.now() - 3600000).toISOString(),
    avatar: 'https://i.pravatar.cc/150?u=alex'
  },
  {
    id: 'emp-003',
    name: 'Emma Watson',
    email: 'emma.w@reaplatform.com',
    phone: '+1 (555) 345-6789',
    department: 'Marketing',
    designation: 'Marketing Manager',
    role: 'Manager',
    manager: 'Sarah Jenkins',
    status: 'Online',
    joiningDate: '2022-01-20T00:00:00Z',
    performanceScore: 92,
    assignedLeads: 0,
    assignedDeals: 0,
    assignedTasks: 22,
    lastLogin: new Date().toISOString(),
    avatar: 'https://i.pravatar.cc/150?u=emma'
  },
  {
    id: 'emp-004',
    name: 'David Chen',
    email: 'david.c@reaplatform.com',
    phone: '+1 (555) 456-7890',
    department: 'Operations',
    designation: 'Property Manager',
    role: 'Manager',
    manager: null,
    status: 'Offline',
    joiningDate: '2020-11-05T00:00:00Z',
    performanceScore: 88,
    assignedLeads: 0,
    assignedDeals: 0,
    assignedTasks: 15,
    lastLogin: new Date(Date.now() - 86400000).toISOString(),
    avatar: 'https://i.pravatar.cc/150?u=david'
  },
  {
    id: 'emp-005',
    name: 'Michael Ross',
    email: 'michael.r@reaplatform.com',
    phone: '+1 (555) 567-8901',
    department: 'Sales',
    designation: 'Junior Agent',
    role: 'Agent',
    manager: 'Alex Mercer',
    status: 'Online',
    joiningDate: '2023-08-01T00:00:00Z',
    performanceScore: 76,
    assignedLeads: 15,
    assignedDeals: 3,
    assignedTasks: 5,
    lastLogin: new Date().toISOString(),
    avatar: 'https://i.pravatar.cc/150?u=michael'
  }
];
