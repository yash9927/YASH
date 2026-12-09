
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Play, Square, Settings } from 'lucide-react';

import { ContentContainer } from '../../components/layout/ContentContainer';
import { mockLeadSources, mockMarketingTimeSeries } from '../../mock/marketing/mockData';
import { SalesChart } from '../Reports/components/SalesChart';

export function SourceDetails() {
  const { sourceId } = useParams<{ sourceId: string }>();
  const navigate = useNavigate();

  const source = mockLeadSources.find(s => s.id === sourceId) || mockLeadSources[0];

  const handleToggleStatus = () => {
    console.log(`Toast: Source ${source.status === 'Active' ? 'paused' : 'activated'} successfully.`);
  };

  return (
    <ContentContainer>
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => navigate('/app/marketing/sources')}
            className="p-2 bg-surface border border-border rounded-lg hover:bg-surface-hover text-text-secondary transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold text-text-primary">{source.name}</h1>
              <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                source.status === 'Active' ? 'bg-success/10 text-success' : 'bg-bg border border-border text-text-secondary'
              }`}>
                {source.status}
              </span>
            </div>
            <p className="text-sm text-text-secondary mt-1">{source.category} • ROI: {source.roi}%</p>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <button 
            onClick={handleToggleStatus}
            className="flex items-center gap-2 px-3 py-2 bg-surface border border-border text-text-primary text-sm font-medium rounded-lg hover:bg-surface-hover transition-colors"
          >
            {source.status === 'Active' ? <><Square className="w-4 h-4 fill-current" /> Disable</> : <><Play className="w-4 h-4 fill-current" /> Enable</>}
          </button>
          <button 
            className="flex items-center gap-2 px-3 py-2 bg-surface border border-border text-text-primary text-sm font-medium rounded-lg hover:bg-surface-hover transition-colors"
          >
            <Settings className="w-4 h-4" /> Configure
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
        <div className="bg-surface border border-border/50 rounded-xl p-4 shadow-sm">
          <p className="text-xs text-text-secondary uppercase mb-1">Total Leads</p>
          <p className="text-xl font-bold text-text-primary">{source.leads}</p>
        </div>
        <div className="bg-surface border border-border/50 rounded-xl p-4 shadow-sm">
          <p className="text-xs text-text-secondary uppercase mb-1">Converted</p>
          <p className="text-xl font-bold text-text-primary">{source.converted}</p>
        </div>
        <div className="bg-surface border border-border/50 rounded-xl p-4 shadow-sm">
          <p className="text-xs text-text-secondary uppercase mb-1">Conversion Rate</p>
          <p className="text-xl font-bold text-text-primary">{source.conversionRate}%</p>
        </div>
        <div className="bg-surface border border-border/50 rounded-xl p-4 shadow-sm">
          <p className="text-xs text-text-secondary uppercase mb-1">Cost Per Lead</p>
          <p className="text-xl font-bold text-text-primary">₹{source.cpl}</p>
        </div>
        <div className="bg-surface border border-border/50 rounded-xl p-4 shadow-sm">
          <p className="text-xs text-text-secondary uppercase mb-1">Total Spend</p>
          <p className="text-xl font-bold text-text-primary">₹{source.cost.toLocaleString('en-IN')}</p>
        </div>
      </div>

      <div className="mb-8">
        <SalesChart data={mockMarketingTimeSeries} />
      </div>

      <div className="bg-surface border border-border/50 rounded-xl shadow-sm overflow-hidden mb-10">
        <div className="px-6 py-4 border-b border-border/50">
          <h3 className="text-base font-bold text-text-primary">Recent Leads from {source.name}</h3>
        </div>
        <div className="p-10 flex flex-col items-center justify-center text-text-secondary">
          <p className="text-sm">In a real app, this would be a table of filtered leads originating from {source.name}.</p>
        </div>
      </div>
      
    </ContentContainer>
  );
}
