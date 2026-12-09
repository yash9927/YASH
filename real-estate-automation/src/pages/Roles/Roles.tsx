import { useRoles } from './hooks/useRoles';
import { RoleHeader } from './components/RoleHeader';
import { RoleKPIs } from './components/RoleKPIs';
import { RoleSidebar } from './components/RoleSidebar';
import { PermissionMatrix } from './components/PermissionMatrix';
import { RoleDetailsPanel } from './components/RoleDetailsPanel';
import { CreateRoleModal } from './components/CreateRoleModal';

export function Roles() {
  const hook = useRoles();

  return (
    <div className="h-full flex flex-col px-4 py-6 md:px-8 xl:px-12 bg-bg max-w-[1920px] mx-auto w-full overflow-hidden">
      
      <RoleHeader hook={hook} />
      <RoleKPIs />
      
      {/* 3-Column Interface Container */}
      <div className="flex-1 flex gap-6 overflow-hidden bg-surface border border-border/50 rounded-[24px] shadow-sm relative">
        
        {/* Left Column: Role List */}
        <RoleSidebar hook={hook} />

        {/* Center Column: Permission Matrix */}
        <PermissionMatrix hook={hook} />

        {/* Right Column: Role Details & Audit */}
        <RoleDetailsPanel hook={hook} />

      </div>

      <CreateRoleModal hook={hook} />

    </div>
  );
}
