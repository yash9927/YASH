import { FolderOpen, FileText, Image, Grid, Archive, Trash2, ShieldCheck, FileSpreadsheet, Building2, User } from 'lucide-react';
import { useDocuments } from '../hooks/useDocuments';
import { } from '../../../mock/documents/documents';

export function FolderSidebar({ hook }: { hook: ReturnType<typeof useDocuments> }) {
  
  const getIcon = (id: string) => {
    switch(id) {
      case 'all': return <Grid className="w-4 h-4" />;
      case 'contracts': return <FileText className="w-4 h-4" />;
      case 'property': return <Building2 className="w-4 h-4" />;
      case 'client': return <User className="w-4 h-4" />;
      case 'kyc': return <ShieldCheck className="w-4 h-4" />;
      case 'invoices': return <FileSpreadsheet className="w-4 h-4" />;
      case 'images': return <Image className="w-4 h-4" />;
      case 'archive': return <Archive className="w-4 h-4" />;
      case 'trash': return <Trash2 className="w-4 h-4" />;
      default: return <FolderOpen className="w-4 h-4" />;
    }
  };

  return (
    <div className="w-64 flex-shrink-0 flex flex-col gap-1 pr-6 border-r border-border/50 h-full overflow-y-auto hidden md:flex">
      <h3 className="text-xs font-bold text-text-secondary uppercase tracking-wider mb-2 px-3">Folders</h3>
      
      {hook.folders.map(folder => (
        <button
          key={folder.id}
          onClick={() => hook.setActiveFolderId(folder.id)}
          className={`flex items-center justify-between px-3 py-2.5 rounded-xl transition-all ${
            hook.activeFolderId === folder.id 
              ? 'bg-brand-purple/10 text-brand-purple font-bold' 
              : 'text-text-secondary hover:bg-surface-hover hover:text-text-primary font-medium'
          }`}
        >
          <div className="flex items-center gap-3 text-sm">
            {getIcon(folder.id)}
            <span>{folder.name}</span>
          </div>
          <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${hook.activeFolderId === folder.id ? 'bg-brand-purple/20' : 'bg-surface border border-border/50'}`}>
            {folder.count}
          </span>
        </button>
      ))}

      <div className="mt-8">
        <h3 className="text-xs font-bold text-text-secondary uppercase tracking-wider mb-2 px-3">Storage</h3>
        <div className="px-3">
          <div className="w-full h-1.5 bg-bg border border-border/50 rounded-full overflow-hidden mb-2">
            <div className="h-full bg-brand-purple" style={{ width: '45%' }} />
          </div>
          <p className="text-xs text-text-secondary font-medium">45 GB of 100 GB used</p>
        </div>
      </div>
    </div>
  );
}
