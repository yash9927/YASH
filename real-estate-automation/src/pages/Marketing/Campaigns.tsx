import { useState } from 'react';
import { Search, Filter, Plus, MoreHorizontal } from 'lucide-react';
import { PageHeader } from '../../components/layout/PageHeader';
import { ContentContainer } from '../../components/layout/ContentContainer';
import { mockCampaigns } from '../../mock/marketing/mockData';
import { useNavigate } from 'react-router-dom';

export function Campaigns() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCampaigns = mockCampaigns.filter(c => 
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    c.channel.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <ContentContainer>
      <PageHeader 
        title="Campaigns" 
        description="Create and manage marketing campaigns across all acquisition channels."
        actions={
          <button 
            onClick={() => navigate('/app/marketing/campaigns/new')}
            className="flex items-center gap-2 px-4 py-2 bg-primary text-bg text-sm font-medium rounded-lg hover:bg-primary-hover transition-colors"
          >
            <Plus className="w-4 h-4" /> Create Campaign
          </button>
        }
      />

      <div className="flex items-center gap-4 mb-6">
        <div className="relative w-full max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
          <input 
            type="text" 
            placeholder="Search campaigns..." 
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-2 bg-surface border border-border rounded-lg text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none"
          />
        </div>
        <button className="flex items-center gap-2 px-3 py-2 bg-surface border border-border rounded-lg text-text-secondary hover:text-text-primary hover:bg-surface-hover transition-colors text-sm">
          <Filter className="w-4 h-4" />
          Filter
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
        {filteredCampaigns.map(camp => (
          <div 
            key={camp.id}
            onClick={() => navigate(`/app/marketing/campaigns/${camp.id}`)}
            className="bg-surface border border-border/80 rounded-xl p-5 shadow-sm hover:shadow-md hover:border-primary/30 transition-all cursor-pointer group flex flex-col"
          >
            <div className="flex items-start justify-between mb-3">
              <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${
                camp.status === 'Active' ? 'bg-success/10 text-success' :
                camp.status === 'Completed' ? 'bg-primary/10 text-primary' :
                'bg-bg border border-border text-text-secondary'
              }`}>
                {camp.status}
              </span>
              <button 
                onClick={(e) => e.stopPropagation()}
                className="text-text-secondary hover:text-text-primary transition-colors opacity-0 group-hover:opacity-100"
              >
                <MoreHorizontal className="w-4 h-4" />
              </button>
            </div>
            
            <h3 className="text-base font-bold text-text-primary mb-1">{camp.name}</h3>
            <p className="text-sm text-text-secondary line-clamp-2 mb-4">{camp.description}</p>
            
            <div className="grid grid-cols-2 gap-4 mb-4 mt-auto">
              <div>
                <p className="text-xs text-text-secondary">Spend</p>
                <p className="text-sm font-bold text-text-primary">₹{camp.spend.toLocaleString('en-IN')}</p>
              </div>
              <div>
                <p className="text-xs text-text-secondary">Revenue</p>
                <p className="text-sm font-bold text-success">₹{camp.revenue.toLocaleString('en-IN')}</p>
              </div>
              <div>
                <p className="text-xs text-text-secondary">Leads</p>
                <p className="text-sm font-bold text-text-primary">{camp.leads}</p>
              </div>
              <div>
                <p className="text-xs text-text-secondary">ROI</p>
                <p className="text-sm font-bold text-text-primary">{camp.roi}%</p>
              </div>
            </div>

            <div className="w-full bg-bg rounded-full h-1.5 mt-2">
              <div className="bg-primary h-1.5 rounded-full" style={{ width: `${camp.progress}%` }} />
            </div>
            <p className="text-[10px] text-text-secondary text-right mt-1">{camp.progress}% Budget Utilized</p>

          </div>
        ))}
      </div>

    </ContentContainer>
  );
}
