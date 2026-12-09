import { useState } from 'react';
import { Settings2, ArrowRight } from 'lucide-react';
import { PageHeader } from '../../components/layout/PageHeader';
import { ContentContainer } from '../../components/layout/ContentContainer';
import { mockAttributionLeads } from '../../mock/marketing/mockData';

export function LeadAttribution() {
  const [model, setModel] = useState('First Touch');

  // We are simulating model differences by adjusting the rendered mock data
  const getRenderedModelName = (lead: any) => {
    if (model === 'First Touch') return lead.firstSource;
    if (model === 'Last Touch') return lead.lastSource;
    return `${lead.firstSource} + ${lead.touchpoints - 1} others`;
  };

  return (
    <ContentContainer>
      <PageHeader 
        title="Lead Attribution" 
        description="Understand the complete journey from acquisition to conversion."
      />

      <div className="flex items-center justify-between mb-8 pb-4 border-b border-border/50">
        <div className="flex items-center gap-4">
          <label className="text-sm font-semibold text-text-secondary">Attribution Model:</label>
          <select 
            value={model}
            onChange={(e) => setModel(e.target.value)}
            className="bg-surface border border-border rounded-lg px-3 py-2 text-sm text-text-primary focus:border-primary outline-none"
          >
            <option value="First Touch">First Touch</option>
            <option value="Last Touch">Last Touch</option>
            <option value="Linear">Linear (Equal Weight)</option>
            <option value="Time Decay">Time Decay</option>
            <option value="Position Based">Position Based (U-Shape)</option>
          </select>
        </div>
        <button className="flex items-center gap-2 px-3 py-2 bg-bg border border-border rounded-lg text-sm text-text-secondary hover:text-text-primary transition-colors">
          <Settings2 className="w-4 h-4" /> Advanced Settings
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-surface border border-border/50 rounded-xl p-4 shadow-sm">
          <p className="text-xs text-text-secondary uppercase mb-1">Attributed Revenue</p>
          <p className="text-xl font-bold text-success">₹15,400,000</p>
        </div>
        <div className="bg-surface border border-border/50 rounded-xl p-4 shadow-sm">
          <p className="text-xs text-text-secondary uppercase mb-1">Total Touchpoints</p>
          <p className="text-xl font-bold text-text-primary">12,450</p>
        </div>
        <div className="bg-surface border border-border/50 rounded-xl p-4 shadow-sm">
          <p className="text-xs text-text-secondary uppercase mb-1">Assisted Conversions</p>
          <p className="text-xl font-bold text-text-primary">84</p>
        </div>
        <div className="bg-surface border border-border/50 rounded-xl p-4 shadow-sm">
          <p className="text-xs text-text-secondary uppercase mb-1">Avg Journey Length</p>
          <p className="text-xl font-bold text-text-primary">14 Days</p>
        </div>
      </div>

      <div className="bg-surface border border-border/50 rounded-xl shadow-sm p-6 mb-8">
        <h3 className="text-base font-bold text-text-primary mb-6">Customer Journey Preview</h3>
        <div className="flex items-center justify-between max-w-4xl mx-auto">
          <div className="text-center">
            <div className="w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-2 text-sm font-bold">1</div>
            <p className="text-xs font-semibold text-text-primary">Google Ads</p>
            <p className="text-[10px] text-text-secondary">First Touch</p>
          </div>
          <ArrowRight className="w-6 h-6 text-border" />
          <div className="text-center">
            <div className="w-12 h-12 bg-bg border-2 border-border text-text-secondary rounded-full flex items-center justify-center mx-auto mb-2 text-sm font-bold">2</div>
            <p className="text-xs font-semibold text-text-primary">Website</p>
            <p className="text-[10px] text-text-secondary">Viewed Pricing</p>
          </div>
          <ArrowRight className="w-6 h-6 text-border" />
          <div className="text-center">
            <div className="w-12 h-12 bg-bg border-2 border-border text-text-secondary rounded-full flex items-center justify-center mx-auto mb-2 text-sm font-bold">3</div>
            <p className="text-xs font-semibold text-text-primary">Retargeting</p>
            <p className="text-[10px] text-text-secondary">Meta Ads</p>
          </div>
          <ArrowRight className="w-6 h-6 text-border" />
          <div className="text-center">
            <div className="w-12 h-12 bg-success/10 text-success rounded-full flex items-center justify-center mx-auto mb-2 text-sm font-bold">4</div>
            <p className="text-xs font-semibold text-text-primary">Meeting</p>
            <p className="text-[10px] text-text-secondary">Last Touch (Converted)</p>
          </div>
        </div>
      </div>

      <div className="bg-surface border border-border/50 rounded-xl shadow-sm overflow-hidden mb-10">
        <div className="px-6 py-4 border-b border-border/50 flex justify-between items-center">
          <h3 className="text-base font-bold text-text-primary">Recent Attributions ({model})</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-hover border-b border-border/50">
                <th className="px-6 py-3 text-xs font-semibold text-text-secondary uppercase">Lead</th>
                <th className="px-6 py-3 text-xs font-semibold text-text-secondary uppercase">Attributed Source</th>
                <th className="px-6 py-3 text-xs font-semibold text-text-secondary uppercase">Touchpoints</th>
                <th className="px-6 py-3 text-xs font-semibold text-text-secondary uppercase">Deal Value</th>
                <th className="px-6 py-3 text-xs font-semibold text-text-secondary uppercase">Attributed Revenue</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/50">
              {mockAttributionLeads.map(lead => (
                <tr key={lead.id} className="hover:bg-surface-hover/50 transition-colors">
                  <td className="px-6 py-4 text-sm font-bold text-text-primary">{lead.name}</td>
                  <td className="px-6 py-4 text-sm text-text-secondary">
                    {getRenderedModelName(lead)}
                  </td>
                  <td className="px-6 py-4 text-sm text-text-primary">{lead.touchpoints}</td>
                  <td className="px-6 py-4 text-sm text-text-primary">₹{lead.dealValue.toLocaleString('en-IN')}</td>
                  <td className="px-6 py-4 text-sm font-bold text-success">
                    ₹{(lead.revenueAttributed * (model === 'First Touch' || model === 'Last Touch' ? 1 : 0.5)).toLocaleString('en-IN')}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </ContentContainer>
  );
}
