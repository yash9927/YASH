import { useState, useMemo } from 'react';
import { mockCalendarEvents, type CalendarEvent, type EventType } from '../../../mock/calendar/events';
import { Views, type View } from 'react-big-calendar';

export function useCalendar() {
  const [events, setEvents] = useState<CalendarEvent[]>(mockCalendarEvents);
  const [currentView, setCurrentView] = useState<View>(Views.WEEK);
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedEvent, setSelectedEvent] = useState<CalendarEvent | null>(null);
  
  const [filters, setFilters] = useState<Record<EventType, boolean>>({
    Visit: true,
    Call: true,
    Demo: true,
    Internal: true
  });

  const filteredEvents = useMemo(() => {
    return events.filter(e => filters[e.type]);
  }, [events, filters]);

  const handleEventDrop = (args: { event: CalendarEvent, start: Date, end: Date }) => {
    const { event, start, end } = args;
    setEvents(prev => prev.map(e => e.id === event.id ? { ...e, start, end } : e));
  };

  const handleEventResize = (args: { event: CalendarEvent, start: Date, end: Date }) => {
    const { event, start, end } = args;
    setEvents(prev => prev.map(e => e.id === event.id ? { ...e, start, end } : e));
  };

  const toggleFilter = (type: EventType) => {
    setFilters(prev => ({ ...prev, [type]: !prev[type] }));
  };

  return {
    events: filteredEvents,
    allEvents: events,
    currentView,
    setCurrentView,
    currentDate,
    setCurrentDate,
    selectedEvent,
    setSelectedEvent,
    filters,
    toggleFilter,
    handleEventDrop,
    handleEventResize
  };
}
