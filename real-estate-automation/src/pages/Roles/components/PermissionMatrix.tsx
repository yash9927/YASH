import { useRoles } from '../hooks/useRoles';
import { Check } from 'lucide-react';

export function PermissionMatrix({ hook }: { hook: ReturnType<typeof useRoles> }) {
  
  return (
    <div className="flex-1 flex flex-col h-full bg-bg overflow-hidden relative z-0">
      <div className="p-5 border-b border-border/50 bg-surface flex justify-between items-center">
        <div>
          <h2 className="text-lg font-display font-bold text-text-primary">{hook.selectedRole.name} Permissions</h2>
          <p className="text-xs text-text-secondary mt-0.5">Configure granular access for {hook.selectedRole.name.toLowerCase()}s.</p>
        </div>
        <div className="flex gap-2">
          <button className="px-3 py-1.5 text-xs font-bold text-brand-purple bg-brand-purple/10 hover:bg-brand-purple hover:text-white transition-colors rounded-lg">
            Select All
          </button>
          <button className="px-3 py-1.5 text-xs font-bold text-text-secondary hover:bg-surface-hover border border-border/50 transition-colors rounded-lg">
            Clear All
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-auto custom-scrollbar">
        <div className="overflow-x-auto w-full -mx-4 px-4 sm:mx-0 sm:px-0 hide-scrollbar"><table className="w-full text-left border-collapse">
          <thead className="bg-bg/80 backdrop-blur-md sticky top-0 z-10">
            <tr className="border-b border-border/50">
              <th className="px-6 py-4 text-xs font-bold text-text-secondary uppercase tracking-wider w-48 shadow-[1px_0_0_rgba(139,141,151,0.1)]">Module</th>
              {hook.permissionActions.map(action => (
                <th key={action} className="px-4 py-4 text-xs font-bold text-text-secondary text-center uppercase tracking-wider">
                  {action}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border/50">
            {hook.permissionModules.map(module => (
              <tr key={module} className="hover:bg-surface transition-colors group">
                <td className="px-6 py-4 text-sm font-semibold text-text-primary shadow-[1px_0_0_rgba(139,141,151,0.1)] group-hover:text-brand-purple transition-colors">
                  <div className="flex items-center justify-between">
                    {module}
                    <button 
                      onClick={() => hook.toggleAllInModule(module, true)}
                      className="text-[10px] font-bold text-brand-purple opacity-0 group-hover:opacity-100 uppercase tracking-wider hover:underline"
                    >
                      All
                    </button>
                  </div>
                </td>
                
                {hook.permissionActions.map(action => {
                  const hasPerm = hook.permissions[module]?.[action] || false;
                  
                  return (
                    <td key={action} className="px-4 py-4 text-center">
                      <button
                        onClick={() => hook.togglePermission(module, action)}
                        className={`w-5 h-5 rounded flex items-center justify-center transition-all mx-auto ${
                          hasPerm 
                            ? 'bg-brand-purple border-brand-purple text-white shadow-[0_0_10px_rgba(139,92,246,0.3)]' 
                            : 'bg-surface border border-border/50 text-transparent hover:border-brand-purple/50'
                        }`}
                      >
                        <Check className="w-3.5 h-3.5" strokeWidth={3} />
                      </button>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table></div>
      </div>
    </div>
  );
}
