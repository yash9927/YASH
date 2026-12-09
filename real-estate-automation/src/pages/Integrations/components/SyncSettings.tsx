import { useState } from 'react';
import { Settings, Save } from 'lucide-react';

export function SyncSettings() {
  const [syncFreq, setSyncFreq] = useState('hourly');
  const [syncDir, setSyncDir] = useState('two_way');
  const [autoSync, setAutoSync] = useState(true);

  return (
    <div className="bg-surface border border-border/50 rounded-xl p-6 shadow-sm">
      <div className="flex items-center gap-2 mb-6 border-b border-border/50 pb-4">
        <Settings className="w-5 h-5 text-primary" />
        <h3 className="text-base font-bold text-text-primary">Sync Settings</h3>
      </div>

      <div className="space-y-6">
        <div className="flex items-center justify-between p-3 bg-bg border border-border/50 rounded-lg">
          <div>
            <h4 className="text-sm font-semibold text-text-primary">Automatic Sync</h4>
            <p className="text-xs text-text-secondary mt-0.5">Enable background synchronization.</p>
          </div>
          <button 
            onClick={() => setAutoSync(!autoSync)}
            className={`w-10 h-6 rounded-full transition-colors relative ${autoSync ? 'bg-primary' : 'bg-border'}`}
          >
            <div className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform ${autoSync ? 'translate-x-4' : 'translate-x-0'}`} />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-xs font-semibold text-text-secondary mb-2">Sync Frequency</label>
            <select 
              value={syncFreq}
              onChange={e => setSyncFreq(e.target.value)}
              disabled={!autoSync}
              className="w-full bg-bg border border-border rounded-lg px-3 py-2 text-sm text-text-primary focus:border-primary outline-none disabled:opacity-50"
            >
              <option value="5_min">Every 5 minutes</option>
              <option value="15_min">Every 15 minutes</option>
              <option value="hourly">Every hour</option>
              <option value="daily">Daily</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-text-secondary mb-2">Sync Direction</label>
            <select 
              value={syncDir}
              onChange={e => setSyncDir(e.target.value)}
              className="w-full bg-bg border border-border rounded-lg px-3 py-2 text-sm text-text-primary focus:border-primary outline-none"
            >
              <option value="crm_to_ext">CRM → Service</option>
              <option value="ext_to_crm">Service → CRM</option>
              <option value="two_way">Two Way Sync</option>
            </select>
          </div>
        </div>

        <div className="flex justify-end pt-4 border-t border-border/50">
          <button className="flex items-center gap-2 px-4 py-2 bg-primary text-bg text-sm font-medium rounded-lg hover:bg-primary-hover transition-colors">
            <Save className="w-4 h-4" />
            Save Settings
          </button>
        </div>
      </div>
    </div>
  );
}
