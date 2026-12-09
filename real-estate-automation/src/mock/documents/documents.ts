import dayjs from 'dayjs';

export type DocumentType = 'PDF' | 'Image' | 'Spreadsheet' | 'Word' | 'Other';
export type DocumentStatus = 'Draft' | 'Pending Review' | 'Approved' | 'Rejected' | 'Archived' | 'Expired';

export interface DocumentFolder {
  id: string;
  name: string;
  icon?: string;
  count: number;
}

export const mockFolders: DocumentFolder[] = [
  { id: 'all', name: 'All Documents', count: 124 },
  { id: 'contracts', name: 'Contracts', count: 45 },
  { id: 'property', name: 'Property Files', count: 38 },
  { id: 'client', name: 'Client Files', count: 22 },
  { id: 'kyc', name: 'KYC & ID', count: 15 },
  { id: 'invoices', name: 'Invoices', count: 8 },
  { id: 'images', name: 'Images', count: 65 },
  { id: 'floorplans', name: 'Floor Plans', count: 12 },
  { id: 'archive', name: 'Archive', count: 210 },
  { id: 'trash', name: 'Trash', count: 5 },
];

export interface DocumentFile {
  id: string;
  name: string;
  type: DocumentType;
  folderId: string;
  size: number; // in bytes
  owner: string;
  status: DocumentStatus;
  createdDate: string;
  modifiedDate: string;
  expiryDate?: string;
  propertyId?: string;
  propertyName?: string;
  clientId?: string;
  clientName?: string;
  dealId?: string;
  dealName?: string;
  tags: string[];
  thumbnailUrl?: string;
}

export const mockDocuments: DocumentFile[] = [
  {
    id: 'DOC-001',
    name: 'Penthouse_Purchase_Agreement_v2.pdf',
    type: 'PDF',
    folderId: 'contracts',
    size: 2450000, // 2.45 MB
    owner: 'Sarah Jenkins',
    status: 'Pending Review',
    createdDate: dayjs().subtract(2, 'day').toISOString(),
    modifiedDate: dayjs().subtract(1, 'hour').toISOString(),
    expiryDate: dayjs().add(15, 'day').toISOString(),
    propertyId: 'PROP-001',
    propertyName: 'Skyline Penthouse',
    clientId: 'CLI-001',
    clientName: 'Marcus Holdings',
    dealId: 'DEAL-001',
    dealName: 'Skyline Penthouse Acquisition',
    tags: ['Contract', 'High Priority', 'Signature Required'],
    thumbnailUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop'
  },
  {
    id: 'DOC-002',
    name: 'Marina_Villa_FloorPlan.pdf',
    type: 'PDF',
    folderId: 'floorplans',
    size: 5120000,
    owner: 'Alex Mercer',
    status: 'Approved',
    createdDate: dayjs().subtract(15, 'day').toISOString(),
    modifiedDate: dayjs().subtract(15, 'day').toISOString(),
    propertyId: 'PROP-002',
    propertyName: 'Marina Villa',
    tags: ['Floor Plan', 'Architecture'],
  },
  {
    id: 'DOC-003',
    name: 'Marcus_Holdings_KYC_Passport.jpg',
    type: 'Image',
    folderId: 'kyc',
    size: 1024000,
    owner: 'Compliance Team',
    status: 'Approved',
    createdDate: dayjs().subtract(45, 'day').toISOString(),
    modifiedDate: dayjs().subtract(40, 'day').toISOString(),
    expiryDate: dayjs().add(180, 'day').toISOString(),
    clientId: 'CLI-001',
    clientName: 'Marcus Holdings',
    tags: ['ID', 'Verified', 'Confidential'],
    thumbnailUrl: 'https://images.unsplash.com/photo-1544723795-3ca315f40356?q=80&w=150&auto=format&fit=crop'
  },
  {
    id: 'DOC-004',
    name: 'Q3_Revenue_Projections.xlsx',
    type: 'Spreadsheet',
    folderId: 'all',
    size: 850000,
    owner: 'Finance Dept',
    status: 'Draft',
    createdDate: dayjs().subtract(5, 'day').toISOString(),
    modifiedDate: dayjs().subtract(10, 'minute').toISOString(),
    tags: ['Internal', 'Finance'],
  },
  {
    id: 'DOC-005',
    name: 'Downtown_Loft_Inspection_Report.pdf',
    type: 'PDF',
    folderId: 'property',
    size: 3200000,
    owner: 'Sarah Jenkins',
    status: 'Approved',
    createdDate: dayjs().subtract(12, 'day').toISOString(),
    modifiedDate: dayjs().subtract(10, 'day').toISOString(),
    propertyId: 'PROP-003',
    propertyName: 'Downtown Loft',
    tags: ['Inspection', 'Report'],
  },
  {
    id: 'DOC-006',
    name: 'Brokerage_Agreement_Expired.pdf',
    type: 'PDF',
    folderId: 'contracts',
    size: 1500000,
    owner: 'System',
    status: 'Expired',
    createdDate: dayjs().subtract(400, 'day').toISOString(),
    modifiedDate: dayjs().subtract(365, 'day').toISOString(),
    expiryDate: dayjs().subtract(5, 'day').toISOString(),
    tags: ['Contract', 'Expired'],
  }
];
