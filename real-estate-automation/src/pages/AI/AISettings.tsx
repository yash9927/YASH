import { toast } from 'sonner';
import { useState } from 'react';
import { Save, RefreshCcw } from 'lucide-react';
import { PageHeader } from '../../components/layout/PageHeader';
import { ContentContainer } from '../../components/layout/ContentContainer';

export function AISettings() {
  const [settings, setSettings] = useState({
    aiEnabled: true,
    responseSpeed: 'Normal (10-30s)',
    responseStyle: 'Professional',
    handoffThreshold: 'Medium (60%)',
    autoFollowUp: true,
    suggestAppointments: true,
    updateLeadScore: true,
    createTasks: true
  });

  const handleSave = () => {
    toast('');
  };

  const handleReset = () => {
    toast('');
  };

  return (
    <ContentContainer>
      <PageHeader 
        title="AI Assistant Settings" 
        description="Configure how AI handles conversations and lead engagement."
        actions={
          <div className="flex gap-2">
            <button 
              onClick={handleReset}
              className="flex items-center gap-2 px-4 py-2 bg-surface border border-border text-text-secondary hover:text-text-primary text-sm font-medium rounded-lg hover:bg-surface-hover transition-colors"
            >
              <RefreshCcw className="w-4 h-4" /> Reset
            </button>
            <button 
              onClick={handleSave}
              className="flex items-center gap-2 px-4 py-2 bg-primary text-bg text-sm font-medium rounded-lg hover:bg-primary-hover transition-colors"
            >
              <Save className="w-4 h-4" /> Save Changes
            </button>
          </div>
        }
      />

      <div className="max-w-4xl space-y-6 mb-10">
        
        <div className="bg-surface border border-border/50 rounded-xl shadow-sm p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-bold text-text-primary text-lg">Master Control</h3>
              <p className="text-sm text-text-secondary">Enable or disable the AI Assistant globally.</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" checked={settings.aiEnabled} onChange={e => setSettings({...settings, aiEnabled: e.target.checked})} />
              <div className="w-11 h-6 bg-border peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
            </label>
          </div>
        </div>

        <div className="bg-surface border border-border/50 rounded-xl shadow-sm p-6">
          <h3 className="font-bold text-text-primary text-lg mb-4">Response Settings</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-text-primary mb-1">Response Speed</label>
              <select 
                value={settings.responseSpeed}
                onChange={e => setSettings({...settings, responseSpeed: e.target.value})}
                className="w-full bg-bg border border-border rounded-lg px-3 py-2 text-sm text-text-primary focus:border-primary outline-none"
              >
                <option>Instant (0-2s)</option>
                <option>Fast (2-10s)</option>
                <option>Normal (10-30s)</option>
                <option>Human-like (1-3m)</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-text-primary mb-1">Response Style</label>
              <select 
                value={settings.responseStyle}
                onChange={e => setSettings({...settings, responseStyle: e.target.value})}
                className="w-full bg-bg border border-border rounded-lg px-3 py-2 text-sm text-text-primary focus:border-primary outline-none"
              >
                <option>Professional</option>
                <option>Friendly</option>
                <option>Direct</option>
                <option>Enthusiastic</option>
              </select>
            </div>
          </div>
        </div>

        <div className="bg-surface border border-border/50 rounded-xl shadow-sm p-6">
          <h3 className="font-bold text-text-primary text-lg mb-4">Human Handoff</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-text-primary mb-1">Handoff Threshold</label>
              <select 
                value={settings.handoffThreshold}
                onChange={e => setSettings({...settings, handoffThreshold: e.target.value})}
                className="w-full bg-bg border border-border rounded-lg px-3 py-2 text-sm text-text-primary focus:border-primary outline-none"
              >
                <option>Low (Any frustration)</option>
                <option>Medium (60%)</option>
                <option>High (Strict explicit request only)</option>
              </select>
            </div>
          </div>
        </div>

        <div className="bg-surface border border-border/50 rounded-xl shadow-sm p-6">
          <h3 className="font-bold text-text-primary text-lg mb-4">AI Behavior & Permissions</h3>
          
          <div className="space-y-4">
            <label className="flex items-center gap-3 cursor-pointer">
              <input type="checkbox" checked={settings.autoFollowUp} onChange={e => setSettings({...settings, autoFollowUp: e.target.checked})} className="w-4 h-4 text-primary rounded border-border focus:ring-primary" />
              <div>
                <p className="text-sm font-bold text-text-primary">Automatic Follow-ups</p>
                <p className="text-xs text-text-secondary">AI will send follow-up messages to unresponsive leads.</p>
              </div>
            </label>
            <label className="flex items-center gap-3 cursor-pointer">
              <input type="checkbox" checked={settings.suggestAppointments} onChange={e => setSettings({...settings, suggestAppointments: e.target.checked})} className="w-4 h-4 text-primary rounded border-border focus:ring-primary" />
              <div>
                <p className="text-sm font-bold text-text-primary">Suggest Appointments</p>
                <p className="text-xs text-text-secondary">AI can actively try to book showings and read calendar availability.</p>
              </div>
            </label>
            <label className="flex items-center gap-3 cursor-pointer">
              <input type="checkbox" checked={settings.updateLeadScore} onChange={e => setSettings({...settings, updateLeadScore: e.target.checked})} className="w-4 h-4 text-primary rounded border-border focus:ring-primary" />
              <div>
                <p className="text-sm font-bold text-text-primary">Update Lead Scores</p>
                <p className="text-xs text-text-secondary">Allow AI to dynamically adjust lead scores based on conversation intent.</p>
              </div>
            </label>
            <label className="flex items-center gap-3 cursor-pointer">
              <input type="checkbox" checked={settings.createTasks} onChange={e => setSettings({...settings, createTasks: e.target.checked})} className="w-4 h-4 text-primary rounded border-border focus:ring-primary" />
              <div>
                <p className="text-sm font-bold text-text-primary">Create System Tasks</p>
                <p className="text-xs text-text-secondary">AI can create CRM tasks for agents based on conversation commitments.</p>
              </div>
            </label>
          </div>
        </div>

      </div>
    </ContentContainer>
  );
}
