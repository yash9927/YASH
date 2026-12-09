import { Users, MoreHorizontal } from 'lucide-react';
import { useRoles } from '../hooks/useRoles';

export function RoleSidebar({ hook }: { hook: ReturnType<typeof useRoles> }) {
  return (
    <div className="w-80 flex-shrink-0 flex flex-col border-r border-border/50 h-full bg-surface relative z-10 hidden lg:flex">
      <div className="p-4 border-b border-border/50 bg-bg/50">
        <h2 className="text-sm font-bold text-text-primary flex items-center gap-2">
          Roles List
        </h2>
      </div>

      <div className="flex-1 overflow-y-auto p-3 space-y-1.5 custom-scrollbar">
        {hook.roles.map(role => (
          <button
            key={role.id}
            onClick={() => hook.setSelectedRoleId(role.id)}
            className={`w-full text-left px-3 py-3 rounded-xl transition-all group relative ${
              hook.selectedRole.id === role.id 
                ? 'bg-brand-purple/10 border border-brand-purple/30' 
                : 'bg-transparent border border-transparent hover:bg-surface-hover hover:border-border/50'
            }`}
          >
            <div className="flex justify-between items-start mb-2">
              <div className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full ${role.color}`} />
                <p className={`text-sm font-bold ${hook.selectedRole.id === role.id ? 'text-brand-purple' : 'text-text-primary group-hover:text-brand-purple transition-colors'}`}>
                  {role.name}
                </p>
              </div>
              <MoreHorizontal className="w-4 h-4 text-text-secondary opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            
            <p className="text-xs text-text-secondary line-clamp-1 mb-2">
              {role.description}
            </p>
            
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-1 text-[10px] font-bold text-text-secondary uppercase tracking-wider">
                <Users className="w-3 h-3" /> {role.usersCount} Users
              </div>
              <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border ${
                role.status === 'Active' ? 'bg-success/10 text-success border-success/20' : 'bg-gray-500/10 text-gray-500 border-gray-500/20'
              }`}>
                {role.status}
              </span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
