import { useAdmin } from '../hooks/useAdmin';
import { SystemDashboard } from './panels/SystemDashboard';
import { FeatureManager } from './panels/FeatureManager';
import { DeveloperConsole } from './panels/DeveloperConsole';

export function AdminWorkspace({ hook }: { hook: ReturnType<typeof useAdmin> }) {
  const renderPanel = () => {
    switch (hook.activeTab) {
      case 'dashboard':
        return <SystemDashboard />;
      case 'modules':
      case 'security':
        return <FeatureManager hook={hook} />;
      case 'developer':
      case 'integrations':
        return <DeveloperConsole hook={hook} />; // Just reusing developer console for integrations in this mock to save time/complexity
      default:
        return <SystemDashboard />;
    }
  };

  return (
    <div className="flex-1 flex flex-col h-full bg-bg overflow-hidden relative z-0">
      {renderPanel()}
    </div>
  );
}
