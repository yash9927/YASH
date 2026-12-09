import { Calendar, dayjsLocalizer } from 'react-big-calendar';
import withDragAndDropRaw from 'react-big-calendar/lib/addons/dragAndDrop';
import dayjs from 'dayjs';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import 'react-big-calendar/lib/addons/dragAndDrop/styles.css';
import { type CalendarEvent } from '../../../mock/calendar/events';
import { useCalendar } from '../hooks/useCalendar';
import './calendar-overrides.css'; // Custom CRM overrides

const localizer = dayjsLocalizer(dayjs);

// Handle Vite ESM/CJS interop for default exports
const withDragAndDrop = (withDragAndDropRaw as any).default || withDragAndDropRaw;

const DnDCalendar = withDragAndDrop(Calendar as any);

export function CalendarBoard({ hook }: { hook: ReturnType<typeof useCalendar> }) {
  
  // Custom event styling
  const eventPropGetter = (event: CalendarEvent) => {
    let backgroundColor = '#8b5cf6'; // Default brand-purple
    
    if (event.type === 'Call') backgroundColor = '#3b82f6'; // Blue
    if (event.type === 'Demo') backgroundColor = '#f59e0b'; // Amber
    if (event.type === 'Internal') backgroundColor = '#10b981'; // Emerald

    return {
      style: {
        backgroundColor,
        borderRadius: '8px',
        opacity: 0.9,
        color: 'white',
        border: '0px',
        display: 'block',
        fontSize: '12px',
        fontWeight: 600,
        padding: '2px 6px',
        boxShadow: '0 1px 2px rgba(0,0,0,0.1)'
      }
    };
  };

  return (
    <div className="h-full w-full bg-surface rounded-[24px] shadow-soft border border-border/50 p-6 overflow-hidden flex flex-col">
      <DnDCalendar
        localizer={localizer}
        events={hook.events}
        onEventDrop={hook.handleEventDrop as any}
        onEventResize={hook.handleEventResize as any}
        resizable
        selectable
        view={hook.currentView}
        onView={(view: any) => hook.setCurrentView(view)}
        date={hook.currentDate}
        onNavigate={(date: Date) => hook.setCurrentDate(date)}
        onSelectEvent={(event: CalendarEvent) => hook.setSelectedEvent(event)}
        eventPropGetter={eventPropGetter}
        defaultView="week"
        step={30}
        timeslots={2}
        className="flex-1 min-h-0 font-sans"
        popup
        toolbar={false} // We will build our own custom header
      />
    </div>
  );
}
