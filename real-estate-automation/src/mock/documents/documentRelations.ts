import dayjs from 'dayjs';

export interface DocumentVersion {
  id: string;
  documentId: string;
  versionNumber: string;
  updatedBy: string;
  timestamp: string;
  changeNotes: string;
  size: number;
}

export const mockDocumentVersions: DocumentVersion[] = [
  { id: 'v2', documentId: 'DOC-001', versionNumber: 'v2.0', updatedBy: 'Sarah Jenkins', timestamp: dayjs().subtract(1, 'hour').toISOString(), changeNotes: 'Updated closing date and revised clause 4.2', size: 2450000 },
  { id: 'v1', documentId: 'DOC-001', versionNumber: 'v1.0', updatedBy: 'Legal Team', timestamp: dayjs().subtract(2, 'day').toISOString(), changeNotes: 'Initial draft uploaded', size: 2410000 }
];

export interface DocumentComment {
  id: string;
  documentId: string;
  user: string;
  avatar: string;
  text: string;
  timestamp: string;
}

export const mockDocumentComments: DocumentComment[] = [
  { id: 'c1', documentId: 'DOC-001', user: 'Alex Mercer', avatar: 'Alex Mercer', text: 'Looks good to me. Please have the client review the highlighted section on page 4.', timestamp: dayjs().subtract(2, 'hour').toISOString() },
  { id: 'c2', documentId: 'DOC-001', user: 'Sarah Jenkins', avatar: 'Sarah Jenkins', text: 'Will do. Sending it out via DocuSign now.', timestamp: dayjs().subtract(1, 'hour').toISOString() }
];

export interface DocumentActivity {
  id: string;
  documentId: string;
  type: 'Uploaded' | 'Downloaded' | 'Shared' | 'Updated' | 'Deleted' | 'Viewed' | 'Comment Added' | 'Status Changed';
  user: string;
  description: string;
  timestamp: string;
}

export const mockDocumentActivities: DocumentActivity[] = [
  { id: 'a1', documentId: 'DOC-001', type: 'Uploaded', user: 'Legal Team', description: 'Uploaded v1.0', timestamp: dayjs().subtract(2, 'day').toISOString() },
  { id: 'a2', documentId: 'DOC-001', type: 'Shared', user: 'Sarah Jenkins', description: 'Shared with client via secure link', timestamp: dayjs().subtract(1, 'day').toISOString() },
  { id: 'a3', documentId: 'DOC-001', type: 'Viewed', user: 'Marcus Holdings', description: 'Client viewed the document', timestamp: dayjs().subtract(20, 'hour').toISOString() },
  { id: 'a4', documentId: 'DOC-001', type: 'Updated', user: 'Sarah Jenkins', description: 'Uploaded v2.0', timestamp: dayjs().subtract(1, 'hour').toISOString() },
  { id: 'a5', documentId: 'DOC-001', type: 'Status Changed', user: 'System', description: 'Status changed to Pending Review', timestamp: dayjs().subtract(50, 'minute').toISOString() }
];

export interface DocumentAIInsight {
  documentId: string;
  completenessScore: number;
  missingFields: string[];
  riskDetection: 'Low' | 'Medium' | 'High';
  riskAlerts: string[];
  summary: string;
}

export const mockDocumentInsights: Record<string, DocumentAIInsight> = {
  'DOC-001': {
    documentId: 'DOC-001',
    completenessScore: 92,
    missingFields: ['Client Digital Signature', 'Witness Signature'],
    riskDetection: 'Low',
    riskAlerts: [],
    summary: 'Purchase agreement for Skyline Penthouse. Outlines $4.5M acquisition terms, standard contingencies, and a 15-day closing window.'
  },
  'DOC-006': {
    documentId: 'DOC-006',
    completenessScore: 100,
    missingFields: [],
    riskDetection: 'High',
    riskAlerts: ['This brokerage agreement has expired.', 'Requires immediate renewal before further representation.'],
    summary: 'Standard exclusive representation agreement.'
  }
};
