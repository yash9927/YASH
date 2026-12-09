import { useState, useEffect } from 'react';
import { Badge } from '../../../components/ui/badge';

interface CalendarOption {
  id: string;
  name: string;
  icon: string;
  connected: boolean;
}

interface ConnectCalendarProps {
  onValidationChange: (isValid: boolean) => void;
}

export function ConnectCalendar({ onValidationChange }: ConnectCalendarProps) {
  const [calendars, setCalendars] = useState<CalendarOption[]>([
    { id: 'google', name: 'Google Calendar', icon: '📅', connected: false },
    { id: 'outlook', name: 'Outlook Calendar', icon: '📧', connected: false },
  ]);

  const isConnected = calendars.some(c => c.connected);

  useEffect(() => {
    onValidationChange(isConnected);
  }, [isConnected, onValidationChange]);

  const selectCalendar = (id: string) => {
    setCalendars(prev =>
      prev.map(calendar => ({
        ...calendar,
        connected: calendar.id === id,
      }))
    );
  };

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-display text-text-primary">Connect Calendar</h2>
        <p className="text-text-secondary">Choose your primary calendar provider</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {calendars.map((calendar) => (
          <button
            key={calendar.id}
            onClick={() => selectCalendar(calendar.id)}
            className={`
              p-6 border rounded-lg transition-all text-left
              ${calendar.connected
                ? 'border-primary bg-surface-hover'
                : 'border-border bg-surface hover:border-primary'
              }
            `}
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-3xl">{calendar.icon}</span>
              {calendar.connected && (
                <Badge variant="default" className="bg-success text-bg">
                  Selected
                </Badge>
              )}
            </div>
            <h3 className="font-medium text-text-primary">{calendar.name}</h3>
            <p className="text-sm text-text-secondary mt-1">
              {calendar.connected ? 'Selected as primary' : 'Click to select'}
            </p>
          </button>
        ))}
      </div>

      {!isConnected && (
        <p className="text-warning text-sm">Please select a calendar provider</p>
      )}
    </div>
  );
}