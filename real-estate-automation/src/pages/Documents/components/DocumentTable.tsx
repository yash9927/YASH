import { useDocuments } from '../hooks/useDocuments';
import { FileText, Image, FileSpreadsheet, Lock, MoreHorizontal, Download } from 'lucide-react';
import dayjs from 'dayjs';

export function DocumentTable({ hook }: { hook: ReturnType<typeof useDocuments> }) {
  
  const getIcon = (type: string) => {
    switch(type) {
      case 'PDF': return <div className="w-8 h-8 rounded-lg bg-red-500/10 text-red-500 flex items-center justify-center"><FileText className="w-4 h-4" /></div>;
      case 'Image': return <div className="w-8 h-8 rounded-lg bg-blue-500/10 text-blue-500 flex items-center justify-center"><Image className="w-4 h-4" /></div>;
      case 'Spreadsheet': return <div className="w-8 h-8 rounded-lg bg-green-500/10 text-green-500 flex items-center justify-center"><FileSpreadsheet className="w-4 h-4" /></div>;
      default: return <div className="w-8 h-8 rounded-lg bg-gray-500/10 text-gray-500 flex items-center justify-center"><FileText className="w-4 h-4" /></div>;
    }
  };

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'Approved': return 'bg-success/10 text-success border-success/20';
      case 'Pending Review': return 'bg-amber-500/10 text-amber-500 border-amber-500/20';
      case 'Expired': return 'bg-danger/10 text-danger border-danger/20';
      default: return 'bg-surface border-border/50 text-text-secondary';
    }
  };

  return (
    <div className="bg-surface border border-border/50 rounded-[24px] shadow-sm overflow-hidden flex flex-col flex-1 h-[calc(100vh-220px)] min-h-[500px]">
      <div className="overflow-x-auto flex-1">
        <table className="w-full text-left border-collapse whitespace-nowrap">
          <thead className="sticky top-0 bg-surface z-10">
            <tr className="border-b border-border/50">
              <th className="px-6 py-4 w-12"><input type="checkbox" className="rounded border-border/50 bg-bg text-brand-purple focus:ring-brand-purple" /></th>
              <th className="px-6 py-4 text-xs font-bold text-text-secondary uppercase tracking-wider">Document Name</th>
              <th className="px-6 py-4 text-xs font-bold text-text-secondary uppercase tracking-wider">Size</th>
              <th className="px-6 py-4 text-xs font-bold text-text-secondary uppercase tracking-wider">Owner</th>
              <th className="px-6 py-4 text-xs font-bold text-text-secondary uppercase tracking-wider">Status</th>
              <th className="px-6 py-4 text-xs font-bold text-text-secondary uppercase tracking-wider">Modified</th>
              <th className="px-6 py-4 text-right"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/50">
            {hook.documents.map(doc => (
              <tr 
                key={doc.id} 
                onClick={() => hook.setSelectedDocId(doc.id)}
                className="hover:bg-surface-hover transition-colors cursor-pointer group"
              >
                <td className="px-6 py-4" onClick={e => e.stopPropagation()}>
                  <input type="checkbox" className="rounded border-border/50 bg-bg text-brand-purple focus:ring-brand-purple" />
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    {getIcon(doc.type)}
                    <div>
                      <p className="text-sm font-semibold text-text-primary group-hover:text-brand-purple transition-colors flex items-center gap-2">
                        {doc.name}
                        {doc.tags.includes('Confidential') && <Lock className="w-3 h-3 text-amber-500" />}
                      </p>
                      <p className="text-[10px] text-text-secondary mt-0.5">
                        {doc.propertyName || doc.clientName || 'General Document'}
                      </p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-text-secondary">
                  {(doc.size / 1024 / 1024).toFixed(2)} MB
                </td>
                <td className="px-6 py-4 text-sm font-medium text-text-primary">
                  {doc.owner}
                </td>
                <td className="px-6 py-4">
                  <span className={`px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider border ${getStatusColor(doc.status)}`}>
                    {doc.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-text-secondary">
                  {dayjs(doc.modifiedDate).format('MMM D, YYYY')}
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity" onClick={e => e.stopPropagation()}>
                    <button className="p-1.5 text-text-secondary hover:text-brand-purple hover:bg-brand-purple/10 rounded-lg">
                      <Download className="w-4 h-4" />
                    </button>
                    <button className="p-1.5 text-text-secondary hover:text-brand-purple hover:bg-brand-purple/10 rounded-lg">
                      <MoreHorizontal className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            
            {hook.documents.length === 0 && (
              <tr>
                <td colSpan={7} className="px-6 py-12 text-center text-text-secondary">
                  No documents found in this folder.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
