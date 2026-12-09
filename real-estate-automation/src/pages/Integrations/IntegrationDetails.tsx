import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, RefreshCw, XCircle, CheckCircle2, AlertCircle } from 'lucide-react';
import { ContentContainer } from '../../components/layout/ContentContainer';
import { mockIntegrations, mockSyncHistory } from '../../mock/integrations/integrations';
import { SyncSettings } from './components/SyncSettings';
import { DataMapping } from './components/DataMapping';
import { cn } from '../../lib/utils/utils';

export function IntegrationDetails() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  
  const [integration, setIntegration] = useState(() => 
    mockIntegrations.find(i => i.id === id) || mockIntegrations[0]
  );
  
  const [isSyncing, setIsSyncing] = useState(false);

  if (!integration) return null;

  const isConnected = integration.status === 'connected';

  const handleSyncNow = () => {
    setIsSyncing(true);
    setTimeout(() => {
      setIsSyncing(false);
      setIntegration(prev => ({ ...prev, lastSynced: new Date().toISOString() }));
      console.log(`Toast: Synced successfully with ${integration.name}.`);
    }, 2000);
  };

  const handleDisconnect = () => {
    // Simulated disconnect
    if (window.confirm('Are you sure you want to disconnect this integration?')) {
      setIntegration(prev => ({ ...prev, status: 'not_connected', connectedAccount: undefined }));
      console.log(`Toast: ${integration.name} disconnected.`);
    }
  };

  return (
    <ContentContainer>
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <button 
          onClick={() => navigate('/app/integrations')}
          className="p-2 bg-surface border border-border rounded-lg hover:bg-surface-hover text-text-secondary transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div className="flex-1">
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold text-text-primary">{integration.name} Integration</h1>
            {isConnected ? (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-success/10 text-success uppercase tracking-wider border border-success/20">
                <CheckCircle2 className="w-3.5 h-3.5" /> Connected
              </span>
            ) : integration.status === 'requires_attention' ? (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-warning/10 text-warning uppercase tracking-wider border border-warning/20">
                <AlertCircle className="w-3.5 h-3.5" /> Needs Attention
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-border/50 text-text-secondary uppercase tracking-wider border border-border">
                Not Connected
              </span>
            )}
          </div>
          <p className="text-sm text-text-secondary mt-1">{integration.description}</p>
        </div>
        
        {isConnected && (
          <div className="flex gap-3">
            <button 
              onClick={handleSyncNow}
              disabled={isSyncing}
              className="flex items-center gap-2 px-4 py-2 bg-primary text-bg text-sm font-medium rounded-lg hover:bg-primary-hover transition-colors disabled:opacity-80"
            >
              <RefreshCw className={cn("w-4 h-4", isSyncing && "animate-spin")} />
              Sync Now
            </button>
            <button 
              onClick={handleDisconnect}
              className="flex items-center gap-2 px-4 py-2 bg-surface border border-border text-danger text-sm font-medium rounded-lg hover:bg-danger/10 transition-colors"
            >
              <XCircle className="w-4 h-4" />
              Disconnect
            </button>
          </div>
        )}
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-surface border border-border/50 rounded-xl p-4 shadow-sm">
          <p className="text-xs font-semibold text-text-secondary uppercase tracking-wider mb-1">Status</p>
          <p className="text-lg font-bold text-text-primary capitalize">{integration.status.replace('_', ' ')}</p>
        </div>
        <div className="bg-surface border border-border/50 rounded-xl p-4 shadow-sm">
          <p className="text-xs font-semibold text-text-secondary uppercase tracking-wider mb-1">Connected Account</p>
          <p className="text-lg font-bold text-text-primary truncate">{integration.connectedAccount || 'None'}</p>
        </div>
        <div className="bg-surface border border-border/50 rounded-xl p-4 shadow-sm">
          <p className="text-xs font-semibold text-text-secondary uppercase tracking-wider mb-1">Last Sync</p>
          <p className="text-lg font-bold text-text-primary">
            {integration.lastSynced ? new Date(integration.lastSynced).toLocaleTimeString() : 'Never'}
          </p>
        </div>
        <div className="bg-surface border border-border/50 rounded-xl p-4 shadow-sm">
          <p className="text-xs font-semibold text-text-secondary uppercase tracking-wider mb-1">Records Synced</p>
          <p className="text-lg font-bold text-text-primary">15,420</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="lg:col-span-1 space-y-6">
          <SyncSettings />
        </div>
        <div className="lg:col-span-2 space-y-6">
          <DataMapping />
        </div>
      </div>

      {/* Sync History Table */}
      <div className="bg-surface border border-border/50 rounded-xl shadow-sm overflow-hidden mb-10">
        <div className="px-6 py-4 border-b border-border/50">
          <h3 className="text-base font-bold text-text-primary">Recent Sync History</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-hover border-b border-border/50">
                <th className="px-6 py-3 text-xs font-semibold text-text-secondary uppercase tracking-wider">Date</th>
                <th className="px-6 py-3 text-xs font-semibold text-text-secondary uppercase tracking-wider">Type</th>
                <th className="px-6 py-3 text-xs font-semibold text-text-secondary uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-xs font-semibold text-text-secondary uppercase tracking-wider">Records</th>
                <th className="px-6 py-3 text-xs font-semibold text-text-secondary uppercase tracking-wider">Message</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/50">
              {mockSyncHistory.map(history => (
                <tr key={history.id}>
                  <td className="px-6 py-4 text-sm text-text-primary">{new Date(history.date).toLocaleString()}</td>
                  <td className="px-6 py-4 text-sm text-text-secondary">{history.type}</td>
                  <td className="px-6 py-4">
                    <span className={cn(
                      "inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider",
                      history.status === 'Successful' ? "bg-success/10 text-success" : "bg-danger/10 text-danger"
                    )}>
                      {history.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-text-secondary">{history.recordsSynced}</td>
                  <td className="px-6 py-4 text-sm text-text-secondary">{history.message}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </ContentContainer>
  );
}
