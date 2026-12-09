import { toast } from 'sonner';
import { useState } from 'react';
import { ArrowLeft, Save, Rocket, AlertCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { ContentContainer } from '../../components/layout/ContentContainer';

export function CreateCampaign() {
  const navigate = useNavigate();

  // Mock form state
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    channel: 'Google Ads',
    budget: 10000,
    startDate: '',
    endDate: ''
  });

  const handleLaunch = () => {
    toast('');
    navigate('/app/marketing/campaigns');
  };

  const handleSaveDraft = () => {
    toast('');
    navigate('/app/marketing/campaigns');
  };

  // Derived mock calculations
  const expectedLeads = Math.floor(formData.budget / 150);
  const expectedRevenue = formData.budget * 4.5;

  return (
    <ContentContainer>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => navigate('/app/marketing/campaigns')}
            className="p-2 bg-surface border border-border rounded-lg hover:bg-surface-hover text-text-secondary transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-2xl font-bold text-text-primary">Create Campaign</h1>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={handleSaveDraft}
            className="flex items-center gap-2 px-4 py-2 bg-surface border border-border text-text-primary text-sm font-medium rounded-lg hover:bg-surface-hover transition-colors"
          >
            <Save className="w-4 h-4" />
            Save Draft
          </button>
          <button 
            onClick={handleLaunch}
            className="flex items-center gap-2 px-4 py-2 bg-primary text-bg text-sm font-medium rounded-lg hover:bg-primary-hover transition-colors"
          >
            <Rocket className="w-4 h-4" />
            Launch Campaign
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Form Fields */}
        <div className="lg:col-span-2 bg-surface border border-border/50 rounded-xl p-6 shadow-sm">
          <h3 className="text-lg font-bold text-text-primary mb-6">Campaign Details</h3>
          
          <div className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-text-primary mb-1">Campaign Name</label>
              <input 
                type="text" 
                placeholder="e.g. Q3 Luxury Villas Retargeting"
                value={formData.name}
                onChange={e => setFormData({...formData, name: e.target.value})}
                className="w-full bg-bg border border-border rounded-lg px-3 py-2 text-sm text-text-primary focus:border-primary outline-none"
              />
            </div>
            
            <div>
              <label className="block text-sm font-semibold text-text-primary mb-1">Description</label>
              <textarea 
                rows={3}
                placeholder="What is the goal of this campaign?"
                value={formData.description}
                onChange={e => setFormData({...formData, description: e.target.value})}
                className="w-full bg-bg border border-border rounded-lg px-3 py-2 text-sm text-text-primary focus:border-primary outline-none resize-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-text-primary mb-1">Channel</label>
                <select 
                  value={formData.channel}
                  onChange={e => setFormData({...formData, channel: e.target.value})}
                  className="w-full bg-bg border border-border rounded-lg px-3 py-2 text-sm text-text-primary focus:border-primary outline-none"
                >
                  <option value="Google Ads">Google Ads</option>
                  <option value="Meta Ads">Meta Ads</option>
                  <option value="LinkedIn">LinkedIn</option>
                  <option value="Email">Email</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-text-primary mb-1">Total Budget (₹)</label>
                <input 
                  type="number"
                  value={formData.budget}
                  onChange={e => setFormData({...formData, budget: Number(e.target.value)})}
                  className="w-full bg-bg border border-border rounded-lg px-3 py-2 text-sm text-text-primary focus:border-primary outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-text-primary mb-1">Start Date</label>
                <input 
                  type="date"
                  value={formData.startDate}
                  onChange={e => setFormData({...formData, startDate: e.target.value})}
                  className="w-full bg-bg border border-border rounded-lg px-3 py-2 text-sm text-text-primary focus:border-primary outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-text-primary mb-1">End Date</label>
                <input 
                  type="date"
                  value={formData.endDate}
                  onChange={e => setFormData({...formData, endDate: e.target.value})}
                  className="w-full bg-bg border border-border rounded-lg px-3 py-2 text-sm text-text-primary focus:border-primary outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-text-primary mb-1">Target Audience</label>
              <div className="p-4 bg-bg border border-border rounded-lg text-sm text-text-secondary text-center">
                Audience builder component would go here (Locations, Interests, Tags)
              </div>
            </div>
          </div>
        </div>

        {/* Live Preview / Estimator */}
        <div className="lg:col-span-1 bg-surface border border-border/50 rounded-xl shadow-sm flex flex-col h-min sticky top-6">
          <div className="p-4 border-b border-border/50">
            <h3 className="font-bold text-text-primary flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-primary" />
              Campaign Estimates
            </h3>
          </div>
          <div className="p-5 space-y-6">
            <div>
              <p className="text-xs font-semibold text-text-secondary uppercase mb-1">Estimated Leads</p>
              <p className="text-2xl font-bold text-text-primary">{expectedLeads.toLocaleString('en-IN')}</p>
            </div>
            <div>
              <p className="text-xs font-semibold text-text-secondary uppercase mb-1">Estimated CPL</p>
              <p className="text-2xl font-bold text-text-primary">₹{(formData.budget > 0 ? (formData.budget / expectedLeads).toFixed(0) : 0)}</p>
            </div>
            <div>
              <p className="text-xs font-semibold text-text-secondary uppercase mb-1">Projected Revenue</p>
              <p className="text-2xl font-bold text-success">₹{expectedRevenue.toLocaleString('en-IN')}</p>
            </div>
            
            <div className="p-3 bg-primary/10 rounded-lg">
              <p className="text-xs text-primary font-medium">
                These estimates are based on historical performance for {formData.channel}.
              </p>
            </div>
          </div>
        </div>

      </div>
    </ContentContainer>
  );
}
