import { useState, useEffect } from 'react';
import { Badge } from '../../../components/ui/badge';

interface LeadSource {
  id: string;
  name: string;
  icon: string;
  connected: boolean;
}

interface ConnectLeadSourcesProps {
  onValidationChange: (isValid: boolean) => void;
}

export function ConnectLeadSources({ onValidationChange }: ConnectLeadSourcesProps) {
  const [sources, setSources] = useState<LeadSource[]>([
    { id: 'zillow', name: 'Zillow', icon: '🏠', connected: false },
    { id: 'facebook', name: 'Facebook Ads', icon: '📱', connected: false },
    { id: 'website', name: 'Website Form', icon: '🌐', connected: false },
  ]);

  const connectedCount = sources.filter(s => s.connected).length;

  useEffect(() => {
    onValidationChange(connectedCount > 0);
  }, [connectedCount, onValidationChange]);

  const toggleSource = (id: string) => {
    setSources(prev =>
      prev.map(source =>
        source.id === id
          ? { ...source, connected: !source.connected }
          : source
      )
    );
  };

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-display text-text-primary">Connect Lead Sources</h2>
        <p className="text-text-secondary">Connect at least one lead source to get started</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {sources.map((source) => (
          <button
            key={source.id}
            onClick={() => toggleSource(source.id)}
            className={`
              p-6 border rounded-lg transition-all text-left
              ${source.connected
                ? 'border-primary bg-surface-hover'
                : 'border-border bg-surface hover:border-primary'
              }
            `}
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-3xl">{source.icon}</span>
              {source.connected && (
                <Badge variant="default" className="bg-success text-bg">
                  Connected
                </Badge>
              )}
            </div>
            <h3 className="font-medium text-text-primary">{source.name}</h3>
            <p className="text-sm text-text-secondary mt-1">
              {source.connected ? 'Connected successfully' : 'Click to connect'}
            </p>
          </button>
        ))}
      </div>

      {connectedCount === 0 && (
        <p className="text-warning text-sm">Please connect at least one lead source</p>
      )}
    </div>
  );
}