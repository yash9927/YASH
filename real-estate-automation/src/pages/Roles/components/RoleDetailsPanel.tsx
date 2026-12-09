import { useRoles } from '../hooks/useRoles';
import { mockAuditLogs } from '../../../mock/roles/auditLogs';
import { ShieldAlert, Info, Clock } from 'lucide-react';
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';

dayjs.extend(relativeTime);

export function RoleDetailsPanel({ hook }: { hook: ReturnType<typeof useRoles> }) {
  const role = hook.selectedRole;

  return (
    <div className="w-80 flex-shrink-0 flex flex-col border-l border-border/50 h-full bg-surface hidden xl:flex relative z-10">
      
      <div className="p-4 border-b border-border/50 bg-bg/50">
        <h2 className="text-sm font-bold text-text-primary flex items-center gap-2">
          <Info className="w-4 h-4 text-brand-purple" /> Role Details
        </h2>
      </div>

      <div className="flex-1 overflow-y-auto custom-scrollbar p-5 space-y-6">
        
        {/* Info Box */}
        <div className="bg-bg border border-border/50 rounded-2xl p-4 shadow-sm relative overflow-hidden">
          <div className={`absolute -right-4 -top-4 w-16 h-16 rounded-full blur-2xl opacity-20 ${role.color}`} />
          <div className="flex items-center gap-2 mb-2 relative z-10">
            <div className={`w-3 h-3 rounded-full ${role.color}`} />
            <h3 className="text-lg font-bold text-text-primary">{role.name}</h3>
          </div>
          <p className="text-xs text-text-secondary leading-relaxed relative z-10">{role.description}</p>
          
          <div className="mt-4 pt-4 border-t border-border/50 grid grid-cols-2 gap-4 relative z-10">
            <div>
              <p className="text-[10px] text-text-secondary uppercase tracking-wider font-bold mb-0.5">Created By</p>
              <p className="text-sm font-semibold text-text-primary">{role.createdBy}</p>
            </div>
            <div>
              <p className="text-[10px] text-text-secondary uppercase tracking-wider font-bold mb-0.5">Users</p>
              <p className="text-sm font-semibold text-brand-purple">{role.usersCount} Assigned</p>
            </div>
            <div className="col-span-2">
              <p className="text-[10px] text-text-secondary uppercase tracking-wider font-bold mb-0.5">Last Updated</p>
              <p className="text-xs font-semibold text-text-primary flex items-center gap-1.5"><Clock className="w-3 h-3" /> {dayjs(role.lastUpdated).fromNow()}</p>
            </div>
          </div>
        </div>

        {/* AI Security Insights */}
        {role.name === 'Administrator' && (
          <div className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-4 shadow-sm">
            <h3 className="text-xs font-bold text-amber-500 uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <ShieldAlert className="w-4 h-4" /> AI Security Alert
            </h3>
            <p className="text-xs text-amber-500/90 font-medium leading-relaxed">
              This role has unrestricted global delete access. Consider implementing Least Privilege principles.
            </p>
          </div>
        )}

        {/* Audit Logs */}
        <div>
          <h3 className="text-xs font-bold text-text-secondary uppercase tracking-wider mb-4">Recent Audit Logs</h3>
          <div className="space-y-4">
            {mockAuditLogs.map((log, i) => (
              <div key={log.id} className="relative pl-4">
                {/* Timeline line */}
                {i !== mockAuditLogs.length - 1 && (
                  <div className="absolute top-2 left-[5px] w-px h-full bg-border/50" />
                )}
                {/* Timeline dot */}
                <div className={`absolute top-1.5 left-0 w-3 h-3 rounded-full border-2 border-surface ${
                  log.type === 'Create' ? 'bg-success' : log.type === 'Update' ? 'bg-brand-purple' : 'bg-blue-500'
                }`} />
                
                <p className="text-xs text-text-secondary leading-relaxed">
                  <span className="font-bold text-text-primary">{log.performedBy}</span> {log.action} <span className="font-bold text-text-primary">{log.target}</span>.
                </p>
                <p className="text-[10px] text-text-secondary/70 mt-0.5">{dayjs(log.timestamp).fromNow()}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
