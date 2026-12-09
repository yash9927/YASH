import { type PropertyDocument } from '../../../mock/properties/propertyRelations';
import { FileText, FileImage, Download, Eye } from 'lucide-react';
import dayjs from 'dayjs';

export function PropertyDocuments({ documents }: { documents: PropertyDocument[] }) {
  if (documents.length === 0) {
    return (
      <div className="bg-surface border border-border/50 rounded-[24px] p-8 text-center text-text-secondary shadow-sm">
        <FileText className="w-8 h-8 mx-auto mb-3 opacity-30" />
        <p className="text-sm">No documents uploaded yet.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {documents.map(doc => (
        <div key={doc.id} className="bg-surface border border-border/50 rounded-2xl p-4 shadow-sm hover:shadow-md transition-shadow group flex items-start gap-4 cursor-pointer">
          <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 bg-brand-purple/10 text-brand-purple">
            {doc.type === 'PDF' ? <FileText className="w-6 h-6" /> : <FileImage className="w-6 h-6" />}
          </div>
          
          <div className="flex-1 min-w-0">
            <h4 className="text-sm font-bold text-text-primary truncate mb-1 group-hover:text-brand-purple transition-colors">{doc.name}</h4>
            <div className="flex items-center gap-2 text-[10px] font-bold text-text-secondary uppercase tracking-wider">
              <span>{doc.size}</span>
              <span>•</span>
              <span>{dayjs(doc.uploadedAt).format('MMM D')}</span>
            </div>
          </div>

          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <button className="w-8 h-8 rounded-lg flex items-center justify-center text-text-secondary hover:bg-surface-hover hover:text-text-primary transition-colors">
              <Eye className="w-4 h-4" />
            </button>
            <button className="w-8 h-8 rounded-lg flex items-center justify-center text-text-secondary hover:bg-surface-hover hover:text-brand-purple transition-colors">
              <Download className="w-4 h-4" />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
