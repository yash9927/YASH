import { ChevronLeft, ChevronRight, Search, Filter, Plus, Printer, Download } from 'lucide-react';
import { Button } from '../../../components/ui/button';
import { useCalendar } from '../hooks/useCalendar';
import { Views } from 'react-big-calendar';
import dayjs from 'dayjs';

export function CalendarHeader({ hook, onAddMeeting }: { hook: ReturnType<typeof useCalendar>, onAddMeeting: () => void }) {
  
  const handlePrev = () => {
    if (hook.currentView === Views.MONTH) hook.setCurrentDate(dayjs(hook.currentDate).subtract(1, 'month').toDate());
    if (hook.currentView === Views.WEEK) hook.setCurrentDate(dayjs(hook.currentDate).subtract(1, 'week').toDate());
    if (hook.currentView === Views.DAY || hook.currentView === Views.AGENDA) hook.setCurrentDate(dayjs(hook.currentDate).subtract(1, 'day').toDate());
  };

  const handleNext = () => {
    if (hook.currentView === Views.MONTH) hook.setCurrentDate(dayjs(hook.currentDate).add(1, 'month').toDate());
    if (hook.currentView === Views.WEEK) hook.setCurrentDate(dayjs(hook.currentDate).add(1, 'week').toDate());
    if (hook.currentView === Views.DAY || hook.currentView === Views.AGENDA) hook.setCurrentDate(dayjs(hook.currentDate).add(1, 'day').toDate());
  };

  const handleToday = () => {
    hook.setCurrentDate(new Date());
  };

  return (
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
      
      <div className="flex items-center gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold text-text-primary tracking-tight">Calendar</h1>
          <p className="text-sm text-text-secondary mt-0.5">Manage appointments, follow-ups and meetings.</p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        {/* Navigation */}
        <div className="flex items-center bg-surface border border-border/50 rounded-xl p-1 shadow-sm">
          <Button variant="ghost" onClick={handlePrev} size="icon" className="w-8 h-8 rounded-lg text-text-secondary">
            <ChevronLeft className="w-4 h-4" />
          </Button>
          <Button variant="ghost" onClick={handleToday} className="h-8 px-3 text-xs font-bold rounded-lg text-text-secondary hover:text-text-primary">
            Today
          </Button>
          <Button variant="ghost" onClick={handleNext} size="icon" className="w-8 h-8 rounded-lg text-text-secondary">
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>

        <h2 className="text-lg font-display font-bold text-text-primary min-w-[140px] text-center hidden xl:block">
          {dayjs(hook.currentDate).format('MMMM YYYY')}
        </h2>

        {/* View Toggles */}
        <div className="flex items-center bg-surface border border-border/50 rounded-xl p-1 shadow-sm">
          {[Views.MONTH, Views.WEEK, Views.DAY, Views.AGENDA].map(view => (
            <Button
              key={view}
              variant="ghost"
              onClick={() => hook.setCurrentView(view)}
              className={`h-8 px-3 text-xs font-bold rounded-lg capitalize ${
                hook.currentView === view 
                  ? 'bg-brand-purple/10 text-brand-purple' 
                  : 'text-text-secondary hover:text-text-primary hover:bg-surface-hover'
              }`}
            >
              {view}
            </Button>
          ))}
        </div>

        <div className="h-6 w-px bg-border/50 hidden md:block mx-1" />

        <div className="flex items-center gap-2">
          <Button variant="outline" size="icon" className="rounded-xl border-border/50 shadow-sm">
            <Search className="w-4 h-4 text-text-secondary" />
          </Button>
          <Button variant="outline" size="icon" className="rounded-xl border-border/50 shadow-sm">
            <Filter className="w-4 h-4 text-text-secondary" />
          </Button>
          <Button variant="outline" size="icon" className="rounded-xl border-border/50 shadow-sm hidden lg:flex">
            <Printer className="w-4 h-4 text-text-secondary" />
          </Button>
          <Button variant="outline" size="icon" className="rounded-xl border-border/50 shadow-sm hidden lg:flex">
            <Download className="w-4 h-4 text-text-secondary" />
          </Button>
          
          <Button onClick={onAddMeeting} className="gap-2 rounded-xl shadow-md bg-brand-purple text-white hover:bg-brand-purple/90">
            <Plus className="w-4 h-4" /> Add Meeting
          </Button>
        </div>
      </div>
    </div>
  );
}
