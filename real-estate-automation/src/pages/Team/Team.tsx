import { useTeam } from './hooks/useTeam';
import { TeamHeader } from './components/TeamHeader';
import { TeamKPIs } from './components/TeamKPIs';
import { FilterPanel } from './components/FilterPanel';
import { TeamTable } from './components/views/TeamTable';
import { TeamGrid } from './components/views/TeamGrid';
import { OrganizationChart } from './components/views/OrganizationChart';
import { EmployeeDrawer } from './components/EmployeeDrawer';
import { AddMemberModal } from './components/AddMemberModal';

export function Team() {
  const hook = useTeam();

  return (
    <div className="h-full flex flex-col px-4 py-6 md:px-8 xl:px-12 bg-bg max-w-[1920px] mx-auto w-full overflow-hidden">
      <div className="flex-none">
        <TeamHeader hook={hook} />
        <TeamKPIs />
        <FilterPanel />
      </div>
      
      <div className="flex-1 overflow-y-auto mt-2 custom-scrollbar pr-2">
        {hook.viewMode === 'table' && <TeamTable hook={hook} />}
        {hook.viewMode === 'grid' && <TeamGrid hook={hook} />}
        {hook.viewMode === 'org' && <OrganizationChart />}
      </div>

      <EmployeeDrawer hook={hook} />
      <AddMemberModal hook={hook} />
    </div>
  );
}
