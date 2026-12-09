
import { useCalendar } from './hooks/useCalendar';
import { CalendarHeader } from './components/CalendarHeader';
import { CalendarSidebar } from './components/CalendarSidebar';
import { CalendarBoard } from './components/CalendarBoard';
import { CalendarRightPanel } from './components/CalendarRightPanel';
import { EventDetailsModal } from './components/EventDetailsModal';
import { CreateMeetingModal } from './components/CreateMeetingModal';
import { useState } from 'react';

export function Calendar() {
  const hook = useCalendar();
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  return (
    <div className="h-full flex flex-col px-4 py-6 md:px-8 xl:px-12 bg-bg max-w-[1920px] mx-auto w-full relative">
      <CalendarHeader hook={hook} onAddMeeting={() => setIsCreateModalOpen(true)} />
      
      <div className="flex-1 flex gap-6 overflow-hidden min-h-0">
        <CalendarSidebar hook={hook} />
        <CalendarBoard hook={hook} />
        <CalendarRightPanel events={hook.allEvents} currentDate={hook.currentDate} />
      </div>

      <EventDetailsModal event={hook.selectedEvent} onClose={() => hook.setSelectedEvent(null)} />
      <CreateMeetingModal isOpen={isCreateModalOpen} onClose={() => setIsCreateModalOpen(false)} />
    </div>
  );
}
