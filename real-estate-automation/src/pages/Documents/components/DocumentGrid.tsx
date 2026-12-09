import { useDocuments } from '../hooks/useDocuments';
import { FileText, FileSpreadsheet, Lock } from 'lucide-react';
import dayjs from 'dayjs';

export function DocumentGrid({ hook }: { hook: ReturnType<typeof useDocuments> }) {

  const getPlaceholder = (type: string) => {
    switch(type) {
      case 'PDF': return <div className="w-full h-full bg-red-500/5 flex items-center justify-center"><FileText className="w-12 h-12 text-red-500/20" /></div>;
      case 'Spreadsheet': return <div className="w-full h-full bg-green-500/5 flex items-center justify-center"><FileSpreadsheet className="w-12 h-12 text-green-500/20" /></div>;
      default: return <div className="w-full h-full bg-gray-500/5 flex items-center justify-center"><FileText className="w-12 h-12 text-gray-500/20" /></div>;
    }
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 h-[calc(100vh-220px)] min-h-[500px] overflow-y-auto pb-10 content-start">
      {hook.documents.map(doc => (
        <div 
          key={doc.id}
          onClick={() => hook.setSelectedDocId(doc.id)}
          className="bg-surface border border-border/50 rounded-2xl overflow-hidden shadow-sm hover:shadow-md hover:border-brand-purple/30 transition-all cursor-pointer group flex flex-col h-[280px]"
        >
          {/* Thumbnail Area */}
          <div className="h-40 bg-bg relative overflow-hidden flex-shrink-0 border-b border-border/50">
            {doc.thumbnailUrl ? (
              <img src={doc.thumbnailUrl} alt={doc.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            ) : (
              getPlaceholder(doc.type)
            )}
            
            <div className="absolute top-3 right-3 flex gap-1">
              <span className="bg-bg/80 backdrop-blur text-[10px] font-bold text-text-primary px-2 py-1 rounded-md shadow-sm uppercase tracking-wider">
                {doc.type}
              </span>
              {doc.tags.includes('Confidential') && (
                <span className="bg-amber-500/90 text-white p-1 rounded-md shadow-sm">
                  <Lock className="w-3 h-3" />
                </span>
              )}
            </div>
          </div>

          {/* Details Area */}
          <div className="p-4 flex flex-col flex-1">
            <h3 className="text-sm font-bold text-text-primary truncate mb-1 group-hover:text-brand-purple transition-colors" title={doc.name}>
              {doc.name}
            </h3>
            
            <div className="text-xs text-text-secondary space-y-1 mb-auto">
              <p className="truncate">{doc.propertyName || doc.clientName || 'General Document'}</p>
              <p>{(doc.size / 1024 / 1024).toFixed(2)} MB</p>
            </div>

            <div className="flex justify-between items-end mt-4 pt-3 border-t border-border/50">
              <span className="text-[10px] font-medium text-text-secondary">
                {dayjs(doc.modifiedDate).format('MMM D, YYYY')}
              </span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-surface border border-border/50 text-text-primary uppercase">
                {doc.status}
              </span>
            </div>
          </div>
        </div>
      ))}
      
      {hook.documents.length === 0 && (
        <div className="col-span-full py-12 text-center text-text-secondary border-2 border-dashed border-border/50 rounded-[24px]">
          No documents found in this folder.
        </div>
      )}
    </div>
  );
}
