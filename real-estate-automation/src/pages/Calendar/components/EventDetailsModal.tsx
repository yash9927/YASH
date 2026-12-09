import * as Dialog from '@radix-ui/react-dialog';
import { X, Calendar as CalIcon, MapPin, Building, User, FileText, Share2, Copy, Trash2, Edit2 } from 'lucide-react';
import { type CalendarEvent } from '../../../mock/calendar/events';
import dayjs from 'dayjs';
import { Button } from '../../../components/ui/button';

export function EventDetailsModal({ event, onClose }: { event: CalendarEvent | null, onClose: () => void }) {
  if (!event) return null;

  return (
    <Dialog.Root open={!!event} onOpenChange={(open) => !open && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
        <Dialog.Content className="fixed left-[50%] top-[50%] z-50 grid w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 bg-bg border border-border/50 p-6 shadow-xl rounded-2xl data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-[48%] data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%] sm:rounded-2xl">
          
          <div className="flex items-start justify-between border-b border-border/50 pb-4">
            <div>
              <Dialog.Title className="text-xl font-display font-semibold text-text-primary tracking-tight">
                {event.title}
              </Dialog.Title>
              <Dialog.Description className="text-sm font-medium text-text-secondary mt-1 flex items-center gap-2">
                <span className="px-2 py-0.5 bg-brand-purple/10 text-brand-purple rounded-md text-[10px] font-bold uppercase tracking-wider">
                  {event.type}
                </span>
                <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider ${
                  event.status === 'Confirmed' ? 'bg-success/10 text-success' : 'bg-warning/10 text-warning'
                }`}>
                  {event.status}
                </span>
              </Dialog.Description>
            </div>
            
            <Dialog.Close asChild>
              <button className="rounded-full w-8 h-8 flex items-center justify-center bg-surface hover:bg-surface-hover text-text-secondary transition-colors border border-border/50">
                <X className="w-4 h-4" />
                <span className="sr-only">Close</span>
              </button>
            </Dialog.Close>
          </div>

          <div className="space-y-5 py-2">
            <div className="flex items-start gap-3">
              <CalIcon className="w-5 h-5 text-text-secondary mt-0.5 shrink-0" />
              <div>
                <p className="text-sm font-semibold text-text-primary">{dayjs(event.start).format('dddd, MMMM D, YYYY')}</p>
                <p className="text-sm text-text-secondary">
                  {dayjs(event.start).format('h:mm A')} - {dayjs(event.end).format('h:mm A')}
                </p>
              </div>
            </div>

            {event.customer && (
              <div className="flex items-center gap-3">
                <User className="w-5 h-5 text-text-secondary shrink-0" />
                <p className="text-sm font-medium text-text-primary">{event.customer}</p>
              </div>
            )}

            {event.property && (
              <div className="flex items-center gap-3">
                <Building className="w-5 h-5 text-text-secondary shrink-0" />
                <p className="text-sm font-medium text-text-primary">{event.property}</p>
              </div>
            )}

            {event.location && (
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-text-secondary shrink-0" />
                <p className="text-sm font-medium text-text-primary">{event.location}</p>
              </div>
            )}

            {event.description && (
              <div className="flex items-start gap-3">
                <FileText className="w-5 h-5 text-text-secondary mt-0.5 shrink-0" />
                <p className="text-sm text-text-secondary leading-relaxed bg-surface border border-border/50 p-3 rounded-xl flex-1">
                  {event.description}
                </p>
              </div>
            )}
          </div>

          <div className="flex flex-wrap gap-2 pt-4 border-t border-border/50">
            <Button variant="outline" className="flex-1 rounded-xl text-xs font-semibold gap-1.5 h-10 border-border/50">
              <Edit2 className="w-4 h-4" /> Edit
            </Button>
            <Button variant="outline" className="flex-1 rounded-xl text-xs font-semibold gap-1.5 h-10 border-border/50">
              <Share2 className="w-4 h-4" /> Share
            </Button>
            <Button variant="outline" className="flex-1 rounded-xl text-xs font-semibold gap-1.5 h-10 border-border/50">
              <Copy className="w-4 h-4" /> Duplicate
            </Button>
            <Button variant="outline" className="flex-1 rounded-xl text-xs font-semibold gap-1.5 h-10 border-danger/20 text-danger hover:bg-danger/5 hover:text-danger">
              <Trash2 className="w-4 h-4" /> Delete
            </Button>
          </div>
          
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
