import dayjs from 'dayjs';

export interface PropertyImage {
  id: string;
  propertyId: string;
  url: string;
  alt: string;
  isCover: boolean;
}

export const mockPropertyImages: PropertyImage[] = [
  { id: 'img-1', propertyId: 'PROP-001', url: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=2000', alt: 'Exterior', isCover: true },
  { id: 'img-2', propertyId: 'PROP-001', url: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=2000', alt: 'Living Room', isCover: false },
  { id: 'img-3', propertyId: 'PROP-001', url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=2000', alt: 'Kitchen', isCover: false },
  { id: 'img-4', propertyId: 'PROP-001', url: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&q=80&w=2000', alt: 'Bedroom', isCover: false },
];

export interface PropertyDocument {
  id: string;
  propertyId: string;
  name: string;
  type: 'PDF' | 'Image' | 'Document';
  category: 'Floor Plan' | 'Brochure' | 'Agreement' | 'Tax Document' | 'Inspection Report';
  size: string;
  uploadedAt: string;
}

export const mockPropertyDocuments: PropertyDocument[] = [
  { id: 'doc-1', propertyId: 'PROP-001', name: 'Penthouse_FloorPlan.pdf', type: 'PDF', category: 'Floor Plan', size: '2.4 MB', uploadedAt: dayjs().subtract(10, 'day').toISOString() },
  { id: 'doc-2', propertyId: 'PROP-001', name: 'Luxury_Brochure_2023.pdf', type: 'PDF', category: 'Brochure', size: '5.1 MB', uploadedAt: dayjs().subtract(12, 'day').toISOString() },
  { id: 'doc-3', propertyId: 'PROP-001', name: 'Inspection_Report_Q3.pdf', type: 'PDF', category: 'Inspection Report', size: '1.2 MB', uploadedAt: dayjs().subtract(5, 'day').toISOString() },
];

export interface PropertyTimelineEvent {
  id: string;
  propertyId: string;
  type: 'Created' | 'Updated' | 'Viewed' | 'Shared' | 'Status Change' | 'Document Uploaded' | 'Lead Assigned';
  user: string;
  description: string;
  timestamp: string;
}

export const mockPropertyTimeline: PropertyTimelineEvent[] = [
  { id: 't-1', propertyId: 'PROP-001', type: 'Created', user: 'Admin', description: 'Listed property', timestamp: dayjs().subtract(15, 'day').toISOString() },
  { id: 't-2', propertyId: 'PROP-001', type: 'Document Uploaded', user: 'Sarah Jenkins', description: 'Uploaded Floor Plan PDF', timestamp: dayjs().subtract(10, 'day').toISOString() },
  { id: 't-3', propertyId: 'PROP-001', type: 'Lead Assigned', user: 'System', description: 'New lead Michael Chang assigned', timestamp: dayjs().subtract(2, 'day').toISOString() },
  { id: 't-4', propertyId: 'PROP-001', type: 'Status Change', user: 'Sarah Jenkins', description: 'Changed status from Coming Soon to Available', timestamp: dayjs().subtract(1, 'day').toISOString() },
];
