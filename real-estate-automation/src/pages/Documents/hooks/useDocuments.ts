import { useState, useMemo } from 'react';
import { mockDocuments, mockFolders, type DocumentFile } from '../../../mock/documents/documents';

export function useDocuments() {
  const [documents, _setDocuments] = useState<DocumentFile[]>(mockDocuments);
  const [activeFolderId, setActiveFolderId] = useState<string>('all');
  const [view, setView] = useState<'grid' | 'table'>('table');
  const [search, setSearch] = useState('');
  const [selectedDocId, setSelectedDocId] = useState<string | null>(null);

  const filteredDocuments = useMemo(() => {
    return documents.filter(doc => {
      // Folder filter
      if (activeFolderId !== 'all' && activeFolderId !== 'trash' && activeFolderId !== 'archive') {
        if (doc.folderId !== activeFolderId) return false;
      }
      if (activeFolderId === 'trash' && doc.folderId !== 'trash') return false;
      if (activeFolderId === 'archive' && doc.folderId !== 'archive') return false;
      if (activeFolderId === 'all' && (doc.folderId === 'trash' || doc.folderId === 'archive')) return false;

      // Search filter
      if (search) {
        const query = search.toLowerCase();
        if (!doc.name.toLowerCase().includes(query) &&
            !doc.tags.some(t => t.toLowerCase().includes(query)) &&
            !(doc.propertyName && doc.propertyName.toLowerCase().includes(query)) &&
            !(doc.clientName && doc.clientName.toLowerCase().includes(query))) {
          return false;
        }
      }

      return true;
    });
  }, [documents, activeFolderId, search]);

  return {
    documents: filteredDocuments,
    allDocuments: documents,
    folders: mockFolders,
    activeFolderId, setActiveFolderId,
    view, setView,
    search, setSearch,
    selectedDocId, setSelectedDocId
  };
}
