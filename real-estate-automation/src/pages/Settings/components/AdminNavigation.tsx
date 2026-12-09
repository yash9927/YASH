import { LayoutDashboard, Shield, Zap, KeyRound, Blocks, ChevronRight } from 'lucide-react';
import { useAdmin, type AdminTab } from '../hooks/useAdmin';

export function AdminNavigation({ hook }: { hook: ReturnType<typeof useAdmin> }) {
  const categories = [
    {
      title: 'General',
      items: [
        { id: 'dashboard', label: 'Admin Dashboard', icon: <LayoutDashboard className="w-4 h-4" /> },
        { id: 'modules', label: 'CRM Modules', icon: <Blocks className="w-4 h-4" /> }
      ]
    },
    {
      title: 'Developer & Security',
      items: [
        { id: 'developer', label: 'API & Webhooks', icon: <KeyRound className="w-4 h-4" /> },
        { id: 'security', label: 'Feature Flags', icon: <Shield className="w-4 h-4" /> }
      ]
    },
    {
      title: 'Integrations',
      items: [
        { id: 'integrations', label: 'Connected Apps', icon: <Zap className="w-4 h-4" /> }
      ]
    }
  ];

  return (
    <div className="w-full lg:w-64 flex-shrink-0 flex flex-col border-b lg:border-b-0 lg:border-r border-border/50 lg:h-full bg-surface relative z-10 max-h-64 lg:max-h-none overflow-y-auto">
      <div className="p-4 border-b border-border/50 bg-bg/50">
        <h2 className="text-sm font-bold text-text-primary flex items-center gap-2">
          Admin Settings
        </h2>
      </div>

      <div className="flex-1 overflow-y-auto p-3 space-y-6 custom-scrollbar">
        {categories.map(cat => (
          <div key={cat.title}>
            <h3 className="text-[10px] font-bold text-text-secondary uppercase tracking-wider px-3 mb-2">{cat.title}</h3>
            <div className="space-y-1">
              {cat.items.map(item => (
                <button
                  key={item.id}
                  onClick={() => hook.setActiveTab(item.id as AdminTab)}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-xl transition-all group ${
                    hook.activeTab === item.id 
                      ? 'bg-brand-purple text-white shadow-sm font-bold' 
                      : 'text-text-secondary hover:text-text-primary hover:bg-surface-hover font-medium'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`${hook.activeTab === item.id ? 'text-white' : 'text-text-secondary group-hover:text-brand-purple'} transition-colors`}>
                      {item.icon}
                    </div>
                    <span className="text-sm">{item.label}</span>
                  </div>
                  {hook.activeTab === item.id && (
                    <ChevronRight className="w-4 h-4 opacity-50" />
                  )}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
