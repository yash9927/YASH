import { useCalendar } from '../hooks/useCalendar';
import { Calendar as MiniCal } from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import './mini-calendar.css';
import { Building, Phone, Video, Users } from 'lucide-react';

export function CalendarSidebar({ hook }: { hook: ReturnType<typeof useCalendar> }) {
  
  const categories = [
    { type: 'Visit', label: 'Property Visits', color: 'bg-brand-purple', icon: <Building className="w-3.5 h-3.5" /> },
    { type: 'Call', label: 'Phone Calls', color: 'bg-blue-500', icon: <Phone className="w-3.5 h-3.5" /> },
    { type: 'Demo', label: 'Video Calls', color: 'bg-amber-500', icon: <Video className="w-3.5 h-3.5" /> },
    { type: 'Internal', label: 'Internal Meetings', color: 'bg-emerald-500', icon: <Users className="w-3.5 h-3.5" /> },
  ];

  return (
    <div className="w-64 shrink-0 flex flex-col gap-6 hidden xl:flex">
      
      {/* Mini Calendar */}
      <div className="bg-surface border border-border/50 rounded-[24px] p-5 shadow-soft">
        <MiniCal 
          value={hook.currentDate}
          onChange={(val) => hook.setCurrentDate(val as Date)}
          className="w-full border-none font-sans"
          next2Label={null}
          prev2Label={null}
        />
      </div>

      {/* Categories */}
      <div className="bg-surface border border-border/50 rounded-[24px] p-5 shadow-soft">
        <h3 className="text-xs font-semibold text-text-secondary uppercase tracking-wider mb-4">Categories</h3>
        <div className="space-y-3">
          {categories.map(cat => {
            const isActive = hook.filters[cat.type as keyof typeof hook.filters];
            return (
              <label key={cat.type} className="flex items-center gap-3 cursor-pointer group">
                <input 
                  type="checkbox"
                  checked={isActive}
                  onChange={() => hook.toggleFilter(cat.type as keyof typeof hook.filters)}
                  className="hidden"
                />
                <div className={`w-5 h-5 rounded-md flex items-center justify-center border transition-colors ${
                  isActive ? `${cat.color} border-transparent text-white` : 'border-border/50 bg-bg text-transparent'
                }`}>
                  <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div className="flex items-center gap-2">
                  <div className={`text-text-secondary ${isActive ? 'text-brand-purple' : ''}`}>
                    {cat.icon}
                  </div>
                  <span className={`text-sm font-medium ${isActive ? 'text-text-primary' : 'text-text-secondary'}`}>
                    {cat.label}
                  </span>
                </div>
              </label>
            );
          })}
        </div>
      </div>

    </div>
  );
}
