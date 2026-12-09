import { useAdmin } from '../../hooks/useAdmin';
import { ToggleLeft, ToggleRight, Info } from 'lucide-react';

export function FeatureManager({ hook }: { hook: ReturnType<typeof useAdmin> }) {
  
  const renderFlags = (category: string) => {
    const flags = hook.flags.filter(f => f.category === category);
    if (flags.length === 0) return null;

    return (
      <div className="mb-8">
        <h3 className="text-xs font-bold text-text-secondary uppercase tracking-wider mb-4 border-b border-border/50 pb-2">
          {category} Features
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {flags.map(flag => (
            <div key={flag.id} className="bg-surface border border-border/50 rounded-2xl p-5 shadow-sm flex items-start justify-between group hover:border-brand-purple/30 transition-colors">
              <div>
                <h4 className="text-sm font-bold text-text-primary flex items-center gap-2">
                  {flag.name}
                  {flag.category === 'Beta' && <span className="bg-brand-purple/10 text-brand-purple text-[9px] px-1.5 py-0.5 rounded uppercase tracking-wider">Beta</span>}
                </h4>
                <p className="text-xs text-text-secondary mt-1 max-w-[280px] leading-relaxed">{flag.description}</p>
              </div>
              
              <button 
                onClick={() => hook.toggleFlag(flag.id)}
                className={`transition-colors ${flag.enabled ? 'text-success' : 'text-text-secondary hover:text-text-primary'}`}
              >
                {flag.enabled ? <ToggleRight className="w-8 h-8" strokeWidth={1.5} /> : <ToggleLeft className="w-8 h-8" strokeWidth={1.5} />}
              </button>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="flex-1 overflow-y-auto custom-scrollbar p-6 bg-bg">
      <div className="mb-6">
        <h2 className="text-xl font-display font-bold text-text-primary tracking-tight">Feature Flags & Modules</h2>
        <p className="text-sm text-text-secondary mt-0.5">Toggle system capabilities and experimental features globally.</p>
      </div>

      <div className="bg-blue-500/10 border border-blue-500/30 rounded-xl p-4 mb-6 flex gap-3">
        <Info className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
        <p className="text-sm text-blue-500 font-medium">Changes to feature flags apply instantly across all connected clients. Use caution when modifying System or Module flags in production.</p>
      </div>

      {renderFlags('System')}
      {renderFlags('Beta')}
      {renderFlags('Module')}
    </div>
  );
}
