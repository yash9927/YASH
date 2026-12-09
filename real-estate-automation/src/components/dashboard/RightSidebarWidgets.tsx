import { motion } from "framer-motion";
import { useAppStore } from "../../store/useAppStore";
// Derived dynamically from useAppStore now
import { Calendar as CalendarIcon, CheckSquare, Activity, Video, Users, Phone, CheckCircle2, Circle } from "lucide-react";
import { Avatar, AvatarImage } from "@radix-ui/react-avatar";

export function CalendarWidget() {
  const allTasks = useAppStore(state => state.tasks);
  
  // Synthesize calendar from Meeting tasks
  const meetings = allTasks
    .filter(t => t.category === 'Meetings' && t.status !== 'Completed')
    .slice(0, 4)
    .map(t => ({
      id: t.id,
      time: t.dueDate,
      duration: "1h",
      title: t.title,
      type: 'Video',
      attendee: {
        name: t.assignedTo || "Client",
        avatar: undefined
      }
    }));

  return (
    <div className="bg-surface border border-border/50 rounded-[24px] p-5 shadow-soft">
      <div className="flex items-center gap-2 mb-4">
        <CalendarIcon className="w-5 h-5 text-brand-purple" />
        <h3 className="font-display font-semibold text-text-primary">Today's Schedule</h3>
      </div>
      <div className="space-y-4 relative before:absolute before:inset-0 before:ml-2 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-border before:to-transparent">
        {meetings.length === 0 ? (
          <p className="text-sm text-text-secondary">No upcoming meetings.</p>
        ) : meetings.map((meeting, _i) => (
          <div key={meeting.id} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
            {/* Timeline dot */}
            <div className="flex items-center justify-center w-5 h-5 rounded-full border-2 border-surface bg-brand-purple shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-sm relative z-10">
              <div className="w-1.5 h-1.5 bg-white rounded-full" />
            </div>
            
            {/* Content */}
            <div className="w-[calc(100%-2rem)] md:w-[calc(50%-1.5rem)] bg-bg border border-border/50 p-3 rounded-xl shadow-sm hover:shadow-md hover:border-brand-purple/30 transition-all cursor-pointer">
              <div className="flex justify-between items-start mb-1">
                <span className="text-xs font-bold text-brand-purple">{meeting.time}</span>
                <span className="text-[10px] text-text-secondary bg-surface-hover px-1.5 py-0.5 rounded-md font-medium">{meeting.duration}</span>
              </div>
              <p className="text-sm font-semibold text-text-primary truncate">{meeting.title}</p>
              <div className="flex items-center gap-2 mt-2">
                {meeting.attendee.avatar ? (
                  <Avatar className="w-5 h-5 rounded-full border border-border/50 overflow-hidden shrink-0">
                    <AvatarImage src={meeting.attendee.avatar} className="w-full h-full object-cover" />
                  </Avatar>
                ) : (
                  <div className="w-5 h-5 rounded-full bg-surface-hover flex items-center justify-center text-[8px] font-bold text-text-secondary border border-border/50 shrink-0">
                    {meeting.attendee.name.split(' ').map(n => n[0]).join('')}
                  </div>
                )}
                <span className="text-xs text-text-secondary truncate">{meeting.attendee.name}</span>
                <div className="ml-auto flex items-center justify-center w-5 h-5 rounded-full bg-surface-hover text-text-secondary">
                  {meeting.type === 'Video' && <Video className="w-3 h-3" />}
                  {meeting.type === 'In-Person' && <Users className="w-3 h-3" />}
                  {meeting.type === 'Call' && <Phone className="w-3 h-3" />}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function TaskWidget() {
  const allTasks = useAppStore(state => state.tasks);
  const tasks = allTasks.slice(0, 4); // Only show top 4
  const updateTask = useAppStore(state => state.updateTask);
  return (
    <div className="bg-surface border border-border/50 rounded-[24px] p-5 shadow-soft">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <CheckSquare className="w-5 h-5 text-emerald-500" />
          <h3 className="font-display font-semibold text-text-primary">Tasks</h3>
        </div>
        <span className="text-xs font-medium text-emerald-600 bg-emerald-500/10 px-2 py-1 rounded-full">
          {tasks.filter(t => t.status === 'Completed').length}/{tasks.length} Done
        </span>
      </div>
      <div className="space-y-2">
        {tasks.map((task) => (
          <div key={task.id} className={`flex items-start gap-3 p-3 rounded-xl border transition-colors cursor-pointer ${task.status === 'Completed' ? 'bg-bg/50 border-transparent opacity-60' : 'bg-bg border-border/50 hover:border-emerald-500/30'}`}>
            <button 
              onClick={() => updateTask(task.id, { status: task.status === 'Completed' ? 'To Do' : 'Completed' })}
              className={`mt-0.5 shrink-0 ${task.status === 'Completed' ? 'text-emerald-500' : 'text-text-secondary hover:text-emerald-500'}`}>
              {task.status === 'Completed' ? <CheckCircle2 className="w-5 h-5" /> : <Circle className="w-5 h-5" />}
            </button>
            <div className="flex-1 min-w-0">
              <p className={`text-sm font-medium truncate ${task.status === 'Completed' ? 'text-text-secondary line-through' : 'text-text-primary'}`}>
                {task.title}
              </p>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-xs text-text-secondary">{task.dueDate}</span>
                {task.status !== 'Completed' && (
                  <span className={`text-[10px] font-semibold px-1.5 py-0.5 rounded-md ${
                    task.priority === 'High' ? 'bg-danger/10 text-danger' : 
                    task.priority === 'Medium' ? 'bg-amber-500/10 text-amber-600' : 
                    'bg-surface-hover text-text-secondary'
                  }`}>
                    {task.priority}
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ActivityFeed() {
  const leads = useAppStore(state => state.leads);
  const deals = useAppStore(state => state.deals);

  // Generate timeline
  const activities = [
    ...leads.slice(0, 3).map(l => ({
      id: `l-${l.id}`,
      user: l.assignedTo?.name || "System",
      description: `added a new lead ${l.fullName}`,
      timestamp: new Date(l.createdDate).toLocaleDateString()
    })),
    ...deals.slice(0, 2).map(d => ({
      id: `d-${d.id}`,
      user: d.assignedAgent || "System",
      description: `created a deal ${d.name}`,
      timestamp: "Recently"
    }))
  ];

  return (
    <div className="bg-surface border border-border/50 rounded-[24px] p-5 shadow-soft">
      <div className="flex items-center gap-2 mb-4">
        <Activity className="w-5 h-5 text-blue-500" />
        <h3 className="font-display font-semibold text-text-primary">Recent Activity</h3>
      </div>
      <div className="space-y-4">
        {activities.map((act) => (
          <div key={act.id} className="flex gap-3">
            <div className="w-2 h-2 rounded-full bg-blue-500 mt-2 shrink-0" />
            <div>
              <p className="text-sm text-text-primary leading-snug">
                <span className="font-medium">{act.user}</span> {act.description.replace(act.user, '')}
              </p>
              <span className="text-xs text-text-secondary mt-0.5 block">{act.timestamp}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function RightSidebarWidgets() {
  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.7, ease: "easeOut" }}
      className="flex flex-col gap-6"
    >
      <CalendarWidget />
      <TaskWidget />
      <ActivityFeed />
    </motion.div>
  );
}
