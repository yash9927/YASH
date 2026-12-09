
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Edit2, Play, Square, Download } from 'lucide-react';

import { ContentContainer } from '../../components/layout/ContentContainer';
import { mockCampaigns, mockMarketingTimeSeries } from '../../mock/marketing/mockData';
import { SalesChart } from '../Reports/components/SalesChart';
import { ResponsiveContainer, FunnelChart, Funnel, Tooltip, LabelList } from 'recharts';

export function CampaignDetails() {
  const { campaignId } = useParams<{ campaignId: string }>();
  const navigate = useNavigate();

  const campaign = mockCampaigns.find(c => c.id === campaignId) || mockCampaigns[0];

  const handleToggleStatus = () => {
    console.log(`Toast: Campaign ${campaign.status === 'Active' ? 'paused' : 'activated'} successfully.`);
  };

  // Mock Funnel Data for this campaign
  const funnelData = [
    { name: 'Impressions', value: 45000, fill: '#8b5cf6' },
    { name: 'Clicks', value: 3200, fill: '#a78bfa' },
    { name: 'Leads', value: campaign.leads, fill: '#c4b5fd' },
    { name: 'Qualified', value: campaign.qualified, fill: '#ddd6fe' },
    { name: 'Won', value: campaign.conversions, fill: '#ede9fe' },
  ];

  return (
    <ContentContainer>
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => navigate('/app/marketing/campaigns')}
            className="p-2 bg-surface border border-border rounded-lg hover:bg-surface-hover text-text-secondary transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold text-text-primary">{campaign.name}</h1>
              <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                campaign.status === 'Active' ? 'bg-success/10 text-success' : 'bg-bg border border-border text-text-secondary'
              }`}>
                {campaign.status}
              </span>
            </div>
            <p className="text-sm text-text-secondary mt-1">{campaign.channel} • {campaign.owner}</p>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <button 
            onClick={handleToggleStatus}
            className="flex items-center gap-2 px-3 py-2 bg-surface border border-border text-text-primary text-sm font-medium rounded-lg hover:bg-surface-hover transition-colors"
          >
            {campaign.status === 'Active' ? <><Square className="w-4 h-4 fill-current" /> Pause</> : <><Play className="w-4 h-4 fill-current" /> Resume</>}
          </button>
          <button 
            className="flex items-center gap-2 px-3 py-2 bg-surface border border-border text-text-primary text-sm font-medium rounded-lg hover:bg-surface-hover transition-colors"
          >
            <Download className="w-4 h-4" /> Export
          </button>
          <button 
            className="flex items-center gap-2 px-4 py-2 bg-primary text-bg text-sm font-medium rounded-lg hover:bg-primary-hover transition-colors"
          >
            <Edit2 className="w-4 h-4" /> Edit Campaign
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-surface border border-border/50 rounded-xl p-4 shadow-sm">
          <p className="text-xs text-text-secondary uppercase mb-1">Total Spend</p>
          <p className="text-xl font-bold text-text-primary">₹{campaign.spend.toLocaleString('en-IN')}</p>
        </div>
        <div className="bg-surface border border-border/50 rounded-xl p-4 shadow-sm">
          <p className="text-xs text-text-secondary uppercase mb-1">Total Revenue</p>
          <p className="text-xl font-bold text-success">₹{campaign.revenue.toLocaleString('en-IN')}</p>
        </div>
        <div className="bg-surface border border-border/50 rounded-xl p-4 shadow-sm">
          <p className="text-xs text-text-secondary uppercase mb-1">Cost Per Lead (CPL)</p>
          <p className="text-xl font-bold text-text-primary">₹{campaign.cpl}</p>
        </div>
        <div className="bg-surface border border-border/50 rounded-xl p-4 shadow-sm">
          <p className="text-xs text-text-secondary uppercase mb-1">ROI</p>
          <p className="text-xl font-bold text-success">{campaign.roi}%</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="lg:col-span-2">
          {/* Reuse SalesChart to show Campaign Trend over time */}
          <SalesChart data={mockMarketingTimeSeries} />
        </div>
        <div className="lg:col-span-1 bg-surface border border-border/50 rounded-xl p-6 shadow-sm">
          <h3 className="text-base font-bold text-text-primary mb-4">Campaign Funnel</h3>
          <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <FunnelChart>
                <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                <Funnel
                  dataKey="value"
                  data={funnelData}
                  isAnimationActive
                >
                  <LabelList position="right" fill="var(--color-text-secondary)" stroke="none" dataKey="name" fontSize={12} />
                </Funnel>
              </FunnelChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="bg-surface border border-border/50 rounded-xl shadow-sm overflow-hidden mb-10">
        <div className="px-6 py-4 border-b border-border/50">
          <h3 className="text-base font-bold text-text-primary">Campaign Activity</h3>
        </div>
        <div className="p-6 text-sm text-text-secondary">
          <div className="relative pl-6 border-l-2 border-border/50 space-y-6">
             <div className="relative">
                <span className="absolute -left-[31px] top-1 bg-bg border-2 border-primary w-4 h-4 rounded-full"></span>
                <p className="font-bold text-text-primary">Campaign Launched</p>
                <p className="text-xs mt-1">{campaign.startDate}</p>
             </div>
             <div className="relative">
                <span className="absolute -left-[31px] top-1 bg-bg border-2 border-border w-4 h-4 rounded-full"></span>
                <p className="font-bold text-text-primary">First Lead Generated</p>
                <p className="text-xs mt-1">2 days after launch</p>
             </div>
             <div className="relative">
                <span className="absolute -left-[31px] top-1 bg-bg border-2 border-success w-4 h-4 rounded-full"></span>
                <p className="font-bold text-text-primary">First Conversion</p>
                <p className="text-xs mt-1">15 days after launch</p>
             </div>
          </div>
        </div>
      </div>
      
    </ContentContainer>
  );
}
