import * as Dialog from '@radix-ui/react-dialog';
import { X, Calendar as CalIcon, Building, User, MessageSquare, CheckSquare, AlignLeft } from 'lucide-react';
import { Button } from '../../../components/ui/button';
import { type Task } from '../../../mock/tasks/tasks';
import { type TaskActivity } from '../../../mock/tasks/activities';
import * as Tabs from '@radix-ui/react-tabs';
import dayjs from 'dayjs';

export function TaskDrawer({ task, activities, isOpen, onClose }: { task: Task | null, activities: TaskActivity[], isOpen: boolean, onClose: () => void }) {
  if (!task) return null;

  const taskActivities = activities.filter(a => a.taskId === task.id).sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());

  return (
    <Dialog.Root open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
        <Dialog.Content className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-md bg-bg border-l border-border/50 shadow-2xl flex flex-col data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right">
          
          <div className="flex items-center justify-between p-6 border-b border-border/50">
            <div className="flex items-center gap-3">
              <div className={`px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider border ${
                task.status === 'Completed' ? 'bg-success/10 text-success border-success/20' : 'bg-brand-purple/10 text-brand-purple border-brand-purple/20'
              }`}>
                {task.status}
              </div>
            </div>
            <Dialog.Close asChild>
              <button className="rounded-full w-8 h-8 flex items-center justify-center bg-surface hover:bg-surface-hover text-text-secondary transition-colors border border-border/50">
                <X className="w-4 h-4" />
                <span className="sr-only">Close</span>
              </button>
            </Dialog.Close>
          </div>

          <div className="flex-1 overflow-y-auto">
            <div className="p-6 pb-2 border-b border-border/50 bg-surface/30">
              <h2 className="text-2xl font-display font-semibold text-text-primary tracking-tight mb-4">{task.title}</h2>
              
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div>
                  <p className="text-[10px] font-bold text-text-secondary uppercase tracking-wider mb-1">Assignee</p>
                  <div className="flex items-center gap-2">
                    <img src={task.assigneeAvatar} alt={task.assignedTo} className="w-6 h-6 rounded-full" />
                    <span className="text-sm font-medium text-text-primary">{task.assignedTo}</span>
                  </div>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-text-secondary uppercase tracking-wider mb-1">Due Date</p>
                  <div className="flex items-center gap-2 text-sm font-medium text-text-primary">
                    <CalIcon className="w-4 h-4 text-brand-purple" />
                    {dayjs(task.dueDate).format('MMM D, YYYY')}
                  </div>
                </div>
                {task.customer && (
                  <div>
                    <p className="text-[10px] font-bold text-text-secondary uppercase tracking-wider mb-1">Customer</p>
                    <div className="flex items-center gap-2 text-sm font-medium text-text-primary">
                      <User className="w-4 h-4 text-blue-500" />
                      {task.customer}
                    </div>
                  </div>
                )}
                {task.property && (
                  <div>
                    <p className="text-[10px] font-bold text-text-secondary uppercase tracking-wider mb-1">Property</p>
                    <div className="flex items-center gap-2 text-sm font-medium text-text-primary">
                      <Building className="w-4 h-4 text-amber-500" />
                      {task.property}
                    </div>
                  </div>
                )}
              </div>
            </div>

            <Tabs.Root defaultValue="details" className="flex flex-col h-full">
              <Tabs.List className="flex border-b border-border/50 px-6 bg-surface/30 overflow-x-auto hide-scrollbar whitespace-nowrap">
                <Tabs.Trigger value="details" className="px-4 py-3 text-sm font-semibold text-text-secondary data-[state=active]:text-brand-purple data-[state=active]:border-b-2 data-[state=active]:border-brand-purple transition-all outline-none">
                  Details
                </Tabs.Trigger>
                <Tabs.Trigger value="comments" className="px-4 py-3 text-sm font-semibold text-text-secondary data-[state=active]:text-brand-purple data-[state=active]:border-b-2 data-[state=active]:border-brand-purple transition-all outline-none flex items-center gap-2">
                  Comments <span className="bg-brand-purple/10 text-brand-purple px-1.5 py-0.5 rounded-md text-[10px]">{task.comments.length}</span>
                </Tabs.Trigger>
                <Tabs.Trigger value="activity" className="px-4 py-3 text-sm font-semibold text-text-secondary data-[state=active]:text-brand-purple data-[state=active]:border-b-2 data-[state=active]:border-brand-purple transition-all outline-none">
                  Activity
                </Tabs.Trigger>
              </Tabs.List>

              <Tabs.Content value="details" className="p-6 outline-none space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
                
                <div>
                  <h3 className="text-xs font-bold text-text-secondary uppercase tracking-wider mb-3 flex items-center gap-2">
                    <AlignLeft className="w-4 h-4" /> Description
                  </h3>
                  <div className="bg-surface border border-border/50 rounded-xl p-4 text-sm text-text-secondary leading-relaxed">
                    {task.description}
                  </div>
                </div>

                {task.checklist.length > 0 && (
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-xs font-bold text-text-secondary uppercase tracking-wider flex items-center gap-2">
                        <CheckSquare className="w-4 h-4" /> Checklist
                      </h3>
                      <span className="text-xs font-bold text-brand-purple">
                        {task.checklist.filter(c => c.isCompleted).length} / {task.checklist.length}
                      </span>
                    </div>
                    
                    <div className="w-full bg-surface rounded-full h-1.5 mb-4">
                      <div 
                        className="bg-brand-purple h-1.5 rounded-full transition-all duration-500" 
                        style={{ width: `${(task.checklist.filter(c => c.isCompleted).length / task.checklist.length) * 100}%` }}
                      />
                    </div>

                    <div className="space-y-2">
                      {task.checklist.map(item => (
                        <label key={item.id} className="flex items-start gap-3 p-3 bg-surface border border-border/50 rounded-xl cursor-pointer group hover:border-brand-purple/50 transition-colors">
                          <input type="checkbox" defaultChecked={item.isCompleted} className="mt-0.5 accent-brand-purple w-4 h-4 rounded border-border/50" />
                          <span className={`text-sm font-medium flex-1 ${item.isCompleted ? 'text-text-secondary line-through' : 'text-text-primary'}`}>
                            {item.text}
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>
                )}

              </Tabs.Content>

              <Tabs.Content value="comments" className="p-6 outline-none space-y-6 flex flex-col h-full animate-in fade-in slide-in-from-bottom-2 duration-300">
                <div className="flex-1 space-y-6 overflow-y-auto min-h-[200px]">
                  {task.comments.length === 0 ? (
                    <div className="text-center py-8 text-text-secondary">
                      <MessageSquare className="w-8 h-8 mx-auto mb-3 opacity-20" />
                      <p className="text-sm">No comments yet.</p>
                    </div>
                  ) : (
                    task.comments.map(comment => (
                      <div key={comment.id} className="flex gap-3">
                        <img src={comment.avatar} alt={comment.author} className="w-8 h-8 rounded-full" />
                        <div className="flex-1">
                          <div className="bg-surface border border-border/50 rounded-2xl rounded-tl-none p-3 shadow-sm">
                            <div className="flex justify-between items-start mb-1">
                              <span className="text-xs font-bold text-text-primary">{comment.author}</span>
                              <span className="text-[10px] text-text-secondary">{dayjs(comment.timestamp).format('MMM D, h:mm A')}</span>
                            </div>
                            <p className="text-sm text-text-secondary">{comment.text}</p>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>

                <div className="mt-auto pt-4 border-t border-border/50">
                  <div className="relative">
                    <textarea rows={2} placeholder="Add a comment..." className="w-full bg-surface border border-border/50 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-purple/50 focus:ring-1 focus:ring-brand-purple/50 resize-none" />
                    <Button size="sm" className="absolute right-2 bottom-2 h-7 px-3 bg-brand-purple hover:bg-brand-purple/90 rounded-lg text-xs font-bold">
                      Post
                    </Button>
                  </div>
                </div>
              </Tabs.Content>

              <Tabs.Content value="activity" className="p-6 outline-none animate-in fade-in slide-in-from-bottom-2 duration-300">
                <div className="space-y-6">
                  {taskActivities.map((act, i) => (
                    <div key={act.id} className="flex gap-4 relative">
                      {i !== taskActivities.length - 1 && <div className="absolute left-[15px] top-8 bottom-[-24px] w-px bg-border/50" />}
                      <img src={act.userAvatar} alt={act.user} className="w-8 h-8 rounded-full border-2 border-bg z-10 shrink-0" />
                      <div>
                        <p className="text-sm text-text-primary">
                          <span className="font-bold">{act.user}</span> {act.description}
                        </p>
                        <p className="text-xs text-text-secondary mt-0.5">{dayjs(act.timestamp).format('MMM D, h:mm A')}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </Tabs.Content>

            </Tabs.Root>
          </div>

        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
