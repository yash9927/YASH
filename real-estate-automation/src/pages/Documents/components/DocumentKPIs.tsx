import { FileText, Building2, User, HardDrive } from 'lucide-react';
import { mockDocuments } from '../../../mock/documents/documents';

export function DocumentKPIs() {
  const kpis = [
    { label: 'Total Documents', value: mockDocuments.length, icon: <FileText className="w-5 h-5 text-blue-500" />, bg: 'bg-blue-500/10' },
    { label: 'Property Files', value: mockDocuments.filter(d => d.folderId === 'property').length, icon: <Building2 className="w-5 h-5 text-amber-500" />, bg: 'bg-amber-500/10' },
    { label: 'Client Files', value: mockDocuments.filter(d => d.folderId === 'client' || d.folderId === 'kyc').length, icon: <User className="w-5 h-5 text-brand-purple" />, bg: 'bg-brand-purple/10' },
    { label: 'Storage Used', value: '45 GB', icon: <HardDrive className="w-5 h-5 text-success" />, bg: 'bg-success/10' },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
      {kpis.map((kpi, i) => (
        <div key={i} className="bg-surface border border-border/50 rounded-[24px] p-5 shadow-sm hover:shadow-md transition-shadow group">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-xs font-bold text-text-secondary uppercase tracking-wider mb-2">{kpi.label}</p>
              <h3 className="text-2xl font-display font-bold text-text-primary tracking-tight">{kpi.value}</h3>
            </div>
            <div className={`w-10 h-10 rounded-2xl flex items-center justify-center ${kpi.bg} group-hover:scale-110 transition-transform duration-300`}>
              {kpi.icon}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
