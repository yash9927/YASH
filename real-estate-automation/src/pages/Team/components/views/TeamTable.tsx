import { MoreHorizontal, Mail, Phone } from 'lucide-react';
import { useTeam } from '../../hooks/useTeam';


export function TeamTable({ hook }: { hook: ReturnType<typeof useTeam> }) {

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Online': return 'bg-success/10 text-success border-success/20';
      case 'In Meeting': return 'bg-amber-500/10 text-amber-500 border-amber-500/20';
      case 'On Leave': return 'bg-danger/10 text-danger border-danger/20';
      default: return 'bg-gray-500/10 text-gray-500 border-gray-500/20';
    }
  };

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'Admin': return 'bg-brand-purple/10 text-brand-purple';
      case 'Manager': return 'bg-blue-500/10 text-blue-500';
      default: return 'bg-surface border border-border/50 text-text-secondary';
    }
  };

  return (
    <div className="bg-surface border border-border/50 rounded-2xl shadow-sm overflow-hidden flex-1 flex flex-col">
      <div className="overflow-x-auto flex-1 custom-scrollbar">
        <table className="w-full text-left border-collapse whitespace-nowrap min-w-[1000px]">
          <thead className="bg-bg/50 sticky top-0 z-10">
            <tr className="border-b border-border/50">
              <th className="px-6 py-4 text-xs font-bold text-text-secondary uppercase tracking-wider">Employee</th>
              <th className="px-6 py-4 text-xs font-bold text-text-secondary uppercase tracking-wider">Contact</th>
              <th className="px-6 py-4 text-xs font-bold text-text-secondary uppercase tracking-wider">Role & Dept</th>
              <th className="px-6 py-4 text-xs font-bold text-text-secondary uppercase tracking-wider">Status</th>
              <th className="px-6 py-4 text-xs font-bold text-text-secondary uppercase tracking-wider">Performance</th>
              <th className="px-6 py-4 text-right"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/50">
            {hook.employees.map(emp => (
              <tr
                key={emp.id}
                onClick={() => hook.setSelectedEmployeeId(emp.id)}
                className="hover:bg-surface-hover transition-colors group cursor-pointer"
              >
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <img src={emp.avatar} alt={emp.name} className="w-10 h-10 rounded-full object-cover border border-border/50" />
                    <div>
                      <p className="text-sm font-bold text-text-primary group-hover:text-brand-purple transition-colors">{emp.name}</p>
                      <p className="text-[10px] text-text-secondary mt-0.5 uppercase tracking-wider">{emp.designation}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="space-y-1">
                    <p className="text-xs text-text-secondary flex items-center gap-1.5"><Mail className="w-3.5 h-3.5" /> {emp.email}</p>
                    <p className="text-xs text-text-secondary flex items-center gap-1.5"><Phone className="w-3.5 h-3.5" /> {emp.phone}</p>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex flex-col gap-1.5 items-start">
                    <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold tracking-wider ${getRoleColor(emp.role)}`}>
                      {emp.role}
                    </span>
                    <span className="text-xs font-medium text-text-primary">{emp.department}</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className={`px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider border flex items-center gap-1.5 w-fit ${getStatusColor(emp.status)}`}>
                    <div className="w-1.5 h-1.5 rounded-full bg-current" />
                    {emp.status}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-24 h-1.5 bg-bg rounded-full overflow-hidden">
                      <div className="h-full bg-success rounded-full" style={{ width: `${emp.performanceScore}%` }} />
                    </div>
                    <span className="text-xs font-bold text-text-primary">{emp.performanceScore}%</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-right">
                  <button className="p-2 text-text-secondary hover:text-brand-purple hover:bg-brand-purple/10 rounded-lg transition-colors opacity-0 group-hover:opacity-100">
                    <MoreHorizontal className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination Footer */}
      <div className="p-4 border-t border-border/50 flex items-center justify-between bg-bg/50">
        <span className="text-xs font-medium text-text-secondary">Showing 1 to {hook.employees.length} of {hook.employees.length} entries</span>
        <div className="flex items-center gap-1">
          <button className="px-3 py-1.5 rounded-lg border border-border/50 text-xs font-bold text-text-secondary hover:bg-surface-hover disabled:opacity-50" disabled>Previous</button>
          <button className="px-3 py-1.5 rounded-lg bg-brand-purple text-white text-xs font-bold shadow-sm">1</button>
          <button className="px-3 py-1.5 rounded-lg border border-border/50 text-xs font-bold text-text-secondary hover:bg-surface-hover disabled:opacity-50" disabled>Next</button>
        </div>
      </div>
    </div>
  );
}
