import { toast } from 'sonner';
import { useState } from 'react';
import { Save, Settings, ShieldAlert, Clock, Bell, Bot } from 'lucide-react';
import { PageHeader } from '../../components/layout/PageHeader';
import { ContentContainer } from '../../components/layout/ContentContainer';
import type { AutomationSettings } from '../../mock/automations/types';
import { cn } from '../../lib/utils/utils';

export function AutomationSettingsPage() {
  
  const [settings, setSettings] = useState<AutomationSettings>({
    enableAutomation: true,
    allowAiActions: true,
    retryFailed: true,
    maxRetries: 3,
    notifyOnFailure: true,
    notifyOnSuccess: false,
    businessHoursOnly: false,
  });

  const handleToggle = (key: keyof AutomationSettings) => {
    setSettings(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSave = () => {
    toast('');
  };

  const Switch = ({ checked, onChange }: { checked: boolean; onChange: () => void }) => (
    <button 
      onClick={onChange}
      className={cn(
        "w-11 h-6 rounded-full transition-colors relative",
        checked ? "bg-primary" : "bg-border"
      )}
    >
      <span className={cn(
        "absolute top-1 left-1 bg-white w-4 h-4 rounded-full transition-transform",
        checked ? "translate-x-5" : "translate-x-0"
      )} />
    </button>
  );

  return (
    <ContentContainer>
      <PageHeader 
        title="Automation Settings" 
        description="Configure global behavior for all workflows."
        actions={
          <button 
            onClick={handleSave}
            className="flex items-center gap-2 px-4 py-2 bg-primary text-bg text-sm font-medium rounded-lg hover:bg-primary-hover transition-colors"
          >
            <Save className="w-4 h-4" /> Save Settings
          </button>
        }
      />

      <div className="max-w-3xl space-y-6 mb-10">
        
        {/* Core Settings */}
        <div className="bg-surface border border-border/50 rounded-xl overflow-hidden shadow-sm">
          <div className="p-5 border-b border-border/50 bg-bg/50 flex items-center gap-3">
            <Settings className="w-5 h-5 text-text-secondary" />
            <h3 className="font-bold text-text-primary">Core Configuration</h3>
          </div>
          <div className="p-5 space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-bold text-sm text-text-primary mb-1">Enable Automation Engine</p>
                <p className="text-xs text-text-secondary">Globally enable or disable all background workflows.</p>
              </div>
              <Switch checked={settings.enableAutomation} onChange={() => handleToggle('enableAutomation')} />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-bold text-sm text-text-primary mb-1 flex items-center gap-2">
                  Allow AI Actions <Bot className="w-3.5 h-3.5 text-success" />
                </p>
                <p className="text-xs text-text-secondary">Permit workflows to execute AI-driven nodes (costs credits).</p>
              </div>
              <Switch checked={settings.allowAiActions} onChange={() => handleToggle('allowAiActions')} />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-bold text-sm text-text-primary mb-1 flex items-center gap-2">
                  Business Hours Only <Clock className="w-3.5 h-3.5 text-primary" />
                </p>
                <p className="text-xs text-text-secondary">Pause outbound communication actions outside of 9AM-5PM.</p>
              </div>
              <Switch checked={settings.businessHoursOnly} onChange={() => handleToggle('businessHoursOnly')} />
            </div>
          </div>
        </div>

        {/* Failure Handling */}
        <div className="bg-surface border border-border/50 rounded-xl overflow-hidden shadow-sm">
          <div className="p-5 border-b border-border/50 bg-bg/50 flex items-center gap-3">
            <ShieldAlert className="w-5 h-5 text-warning" />
            <h3 className="font-bold text-text-primary">Failure & Recovery</h3>
          </div>
          <div className="p-5 space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-bold text-sm text-text-primary mb-1">Auto-Retry Failed Runs</p>
                <p className="text-xs text-text-secondary">Automatically attempt to run failed workflows again after 5 minutes.</p>
              </div>
              <Switch checked={settings.retryFailed} onChange={() => handleToggle('retryFailed')} />
            </div>
            {settings.retryFailed && (
              <div>
                <p className="font-bold text-sm text-text-primary mb-2">Maximum Retries</p>
                <select 
                  value={settings.maxRetries}
                  onChange={(e) => setSettings({ ...settings, maxRetries: parseInt(e.target.value) })}
                  className="w-full max-w-xs px-3 py-2 bg-bg border border-border rounded-lg text-sm focus:border-primary outline-none"
                >
                  <option value={1}>1 time</option>
                  <option value={3}>3 times</option>
                  <option value={5}>5 times</option>
                </select>
              </div>
            )}
          </div>
        </div>

        {/* Notifications */}
        <div className="bg-surface border border-border/50 rounded-xl overflow-hidden shadow-sm">
          <div className="p-5 border-b border-border/50 bg-bg/50 flex items-center gap-3">
            <Bell className="w-5 h-5 text-primary" />
            <h3 className="font-bold text-text-primary">Admin Notifications</h3>
          </div>
          <div className="p-5 space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-bold text-sm text-text-primary mb-1">Notify on Workflow Failure</p>
                <p className="text-xs text-text-secondary">Send an alert to the notification center when a run fails completely.</p>
              </div>
              <Switch checked={settings.notifyOnFailure} onChange={() => handleToggle('notifyOnFailure')} />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-bold text-sm text-text-primary mb-1">Notify on Workflow Success</p>
                <p className="text-xs text-text-secondary">Send an alert every time a workflow successfully completes (not recommended).</p>
              </div>
              <Switch checked={settings.notifyOnSuccess} onChange={() => handleToggle('notifyOnSuccess')} />
            </div>
          </div>
        </div>

      </div>
    </ContentContainer>
  );
}
