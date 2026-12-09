import { Plus, Key, Eye, Copy, Trash2, Clock } from 'lucide-react';
import { useAdmin } from '../../hooks/useAdmin';
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';

dayjs.extend(relativeTime);

export function DeveloperConsole({ hook }: { hook: ReturnType<typeof useAdmin> }) {
  return (
    <div className="flex-1 overflow-y-auto custom-scrollbar p-6 bg-bg flex flex-col">
      <div className="flex justify-between items-end mb-6">
        <div>
          <h2 className="text-xl font-display font-bold text-text-primary tracking-tight">API & Webhooks</h2>
          <p className="text-sm text-text-secondary mt-0.5">Manage programmatic access and event subscriptions.</p>
        </div>
        <button className="bg-brand-purple text-white hover:bg-brand-purple/90 transition-colors px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 shadow-sm">
          <Plus className="w-4 h-4" /> Generate New Key
        </button>
      </div>

      <div className="bg-surface border border-border/50 rounded-2xl shadow-sm overflow-hidden flex-1 flex flex-col">
        <div className="p-4 border-b border-border/50 bg-bg/50">
          <h3 className="text-sm font-bold text-text-primary flex items-center gap-2">
            <Key className="w-4 h-4 text-brand-purple" /> Active API Keys
          </h3>
        </div>
        
        <div className="overflow-x-auto flex-1 custom-scrollbar">
          <table className="w-full text-left border-collapse whitespace-nowrap min-w-[800px]">
            <thead className="bg-bg/50 sticky top-0 z-10">
              <tr className="border-b border-border/50">
                <th className="px-6 py-4 text-xs font-bold text-text-secondary uppercase tracking-wider">Key Name</th>
                <th className="px-6 py-4 text-xs font-bold text-text-secondary uppercase tracking-wider">Token Prefix</th>
                <th className="px-6 py-4 text-xs font-bold text-text-secondary uppercase tracking-wider">Created</th>
                <th className="px-6 py-4 text-xs font-bold text-text-secondary uppercase tracking-wider">Last Used</th>
                <th className="px-6 py-4 text-xs font-bold text-text-secondary uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/50">
              {hook.keys.map(key => (
                <tr key={key.id} className="hover:bg-surface-hover transition-colors group">
                  <td className="px-6 py-4">
                    <p className="text-sm font-bold text-text-primary">{key.name}</p>
                  </td>
                  <td className="px-6 py-4">
                    <code className="text-xs font-mono bg-bg px-2 py-1 rounded text-text-secondary border border-border/50">{key.keyPrefix}</code>
                  </td>
                  <td className="px-6 py-4 text-xs text-text-secondary">{dayjs(key.created).format('MMM D, YYYY')}</td>
                  <td className="px-6 py-4 text-xs text-text-secondary flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" /> {dayjs(key.lastUsed).fromNow()}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider border ${
                      key.status === 'Active' ? 'bg-success/10 text-success border-success/20' : 'bg-danger/10 text-danger border-danger/20'
                    }`}>
                      {key.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-1.5 text-text-secondary hover:text-brand-purple hover:bg-brand-purple/10 rounded-lg transition-colors"><Eye className="w-4 h-4" /></button>
                      <button className="p-1.5 text-text-secondary hover:text-blue-500 hover:bg-blue-500/10 rounded-lg transition-colors"><Copy className="w-4 h-4" /></button>
                      <button className="p-1.5 text-text-secondary hover:text-danger hover:bg-danger/10 rounded-lg transition-colors"><Trash2 className="w-4 h-4" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
