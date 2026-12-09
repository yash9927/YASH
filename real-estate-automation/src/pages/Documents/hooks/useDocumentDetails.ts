import { useState, useEffect } from 'react';
import { mockDocuments, type DocumentFile } from '../../../mock/documents/documents';
import { mockDocumentVersions, mockDocumentComments, mockDocumentActivities, mockDocumentInsights } from '../../../mock/documents/documentRelations';

export function useDocumentDetails(id?: string) {
  const [document, setDocument] = useState<DocumentFile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    const timer = setTimeout(() => {
      const doc = mockDocuments.find(d => d.id === id);
      setDocument(doc || null);
      setLoading(false);
    }, 300);

    return () => clearTimeout(timer);
  }, [id]);

  const versions = id ? mockDocumentVersions.filter(v => v.documentId === id) : [];
  const comments = id ? mockDocumentComments.filter(c => c.documentId === id) : [];
  const activities = id ? mockDocumentActivities.filter(a => a.documentId === id) : [];
  const insights = id ? mockDocumentInsights[id] : null;

  return {
    document,
    loading,
    versions,
    comments,
    activities,
    insights
  };
}
