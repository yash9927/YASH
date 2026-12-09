import { useState, useMemo } from 'react';
import { Search, Filter, Plus } from 'lucide-react';
import { PageHeader } from '../../components/layout/PageHeader';
import { ContentContainer } from '../../components/layout/ContentContainer';
import { mockIntegrations } from '../../mock/integrations/integrations';
import type { Integration, IntegrationCategory } from '../../mock/integrations/types';
import { IntegrationCard } from './components/IntegrationCard';
import { ConnectModal } from './components/ConnectModal';
import { BillingKpiCard } from '../Billing/components/BillingKpiCard';
import { Plug, WifiHigh, AlertTriangle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const categories: (IntegrationCategory | 'All')[] = [
  'All', 'Communication', 'Email', 'Calendar', 'Marketing', 'Productivity', 'AI', 'Payments'
];

export function IntegrationsCenter() {
  const navigate = useNavigate();
  const [integrations, setIntegrations] = useState<Integration[]>(mockIntegrations);
  
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<IntegrationCategory | 'All'>('All');
  const [statusFilter, setStatusFilter] = useState<'all' | 'connected' | 'not_connected' | 'requires_attention'>('all');

  const [integrationToConnect, setIntegrationToConnect] = useState<Integration | null>(null);
  const [isConnectModalOpen, setIsConnectModalOpen] = useState(false);

  const filteredIntegrations = useMemo(() => {
    return integrations.filter(int => {
      const matchesSearch = int.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            int.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = activeCategory === 'All' || int.category === activeCategory;
      const matchesStatus = statusFilter === 'all' || int.status === statusFilter;
      return matchesSearch && matchesCategory && matchesStatus;
    });
  }, [integrations, searchQuery, activeCategory, statusFilter]);

  const stats = {
    connected: integrations.filter(i => i.status === 'connected').length,
    available: integrations.filter(i => i.status === 'not_connected').length,
    attention: integrations.filter(i => i.status === 'requires_attention').length,
  };

  const handleConnectInitiate = (integration: Integration) => {
    setIntegrationToConnect(integration);
    setIsConnectModalOpen(true);
  };

  const handleConnectSuccess = (integrationId: string) => {
    setIntegrations(prev => prev.map(int => 
      int.id === integrationId ? { ...int, status: 'connected', connectedAccount: 'user@example.com' } : int
    ));
    setIsConnectModalOpen(false);
    console.log(`Toast: ${integrationToConnect?.name} connected successfully.`);
  };

  const handleViewDetails = (integrationId: string) => {
    navigate(`/app/integrations/${integrationId}`);
  };

  return (
    <ContentContainer>
      <PageHeader 
        title="Integrations" 
        description="Connect the tools your team already uses and extend your CRM workflow."
        actions={
          <button className="flex items-center gap-2 px-4 py-2 bg-primary text-bg text-sm font-medium rounded-lg hover:bg-primary-hover transition-colors">
            <Plus className="w-4 h-4" />
            Add Custom Integration
          </button>
        }
      />

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <BillingKpiCard label="Connected" value={stats.connected.toString()} icon={WifiHigh} color="text-success" bg="bg-success/10" />
        <BillingKpiCard label="Requires Attention" value={stats.attention.toString()} icon={AlertTriangle} color="text-warning" bg="bg-warning/10" />
        <BillingKpiCard label="Available" value={stats.available.toString()} icon={Plug} color="text-primary" bg="bg-primary/10" />
      </div>

      {/* Search & Filters */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 hide-scrollbar w-full md:w-auto">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors ${
                activeCategory === cat 
                  ? 'bg-primary text-bg' 
                  : 'bg-surface border border-border text-text-secondary hover:text-text-primary hover:border-border/80'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
            <input 
              type="text" 
              placeholder="Search integrations..." 
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-2 bg-surface border border-border rounded-lg text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none"
            />
          </div>
          <div className="flex items-center gap-2 px-3 py-2 bg-surface border border-border rounded-lg shrink-0">
            <Filter className="w-4 h-4 text-text-secondary" />
            <select 
              value={statusFilter}
              onChange={e => setStatusFilter(e.target.value as any)}
              className="bg-transparent border-none text-sm text-text-primary focus:outline-none cursor-pointer"
            >
              <option value="all">All Status</option>
              <option value="connected">Connected</option>
              <option value="not_connected">Not Connected</option>
              <option value="requires_attention">Requires Attention</option>
            </select>
          </div>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 pb-10">
        {filteredIntegrations.map(integration => (
          <IntegrationCard 
            key={integration.id} 
            integration={integration} 
            onConnect={handleConnectInitiate}
            onViewDetails={handleViewDetails}
          />
        ))}
        {filteredIntegrations.length === 0 && (
          <div className="col-span-full py-12 text-center text-text-secondary">
            <Plug className="w-12 h-12 mx-auto mb-3 opacity-20" />
            <p>No integrations found matching your criteria.</p>
          </div>
        )}
      </div>

      <ConnectModal 
        isOpen={isConnectModalOpen}
        onClose={() => setIsConnectModalOpen(false)}
        integration={integrationToConnect}
        onSuccess={handleConnectSuccess}
      />
    </ContentContainer>
  );
}
