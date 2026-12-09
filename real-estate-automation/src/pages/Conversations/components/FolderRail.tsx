import { Inbox, User, MessageCircle, Phone, Mail, Camera, MessageSquare, AlertCircle, Archive } from 'lucide-react';

interface FolderRailProps {
  activeFolder: string;
  onSelectFolder: (f: string) => void;
}

export function FolderRail({ activeFolder, onSelectFolder }: FolderRailProps) {
  const folders = [
    { name: 'Inbox', icon: <Inbox className="w-5 h-5" />, count: 12 },
    { name: 'Assigned', icon: <User className="w-5 h-5" />, count: 4 },
    { name: 'Unread', icon: <AlertCircle className="w-5 h-5" />, count: 3, alert: true },
    { divider: true },
    { name: 'WhatsApp', icon: <MessageCircle className="w-5 h-5" /> },
    { name: 'Email', icon: <Mail className="w-5 h-5" /> },
    { name: 'SMS', icon: <MessageSquare className="w-5 h-5" /> },
    { name: 'Instagram', icon: <Camera className="w-5 h-5" /> },
    { name: 'Facebook', icon: <MessageSquare className="w-5 h-5" /> },
    { name: 'Calls', icon: <Phone className="w-5 h-5" /> },
    { divider: true },
    { name: 'Archived', icon: <Archive className="w-5 h-5" /> },
  ];

  return (
    <div className="w-20 lg:w-64 border-r border-border/50 bg-bg/50 backdrop-blur-xl h-full flex flex-col py-4 overflow-y-auto shrink-0 transition-all">
      <div className="px-4 mb-4 hidden lg:block">
        <h2 className="text-lg font-display font-bold text-text-primary">Conversations</h2>
      </div>

      <div className="flex-1 space-y-1 px-3">
        {folders.map((f, i) => {
          if (f.divider) {
            return <div key={`div-${i}`} className="h-px bg-border/50 mx-2 my-3" />;
          }

          const isActive = activeFolder === f.name;
          return (
            <button
              key={f.name}
              onClick={() => onSelectFolder(f.name as string)}
              className={`w-full flex items-center justify-center lg:justify-start gap-3 px-3 py-2.5 rounded-xl transition-all group ${
                isActive 
                  ? 'bg-brand-purple/10 text-brand-purple font-semibold' 
                  : 'text-text-secondary hover:bg-surface hover:text-text-primary'
              }`}
              title={f.name}
            >
              <div className={`relative ${isActive ? 'text-brand-purple' : 'group-hover:text-text-primary'}`}>
                {f.icon}
                {f.alert && !isActive && (
                  <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-danger rounded-full border-2 border-bg" />
                )}
              </div>
              <span className="hidden lg:block flex-1 text-left text-sm">{f.name}</span>
              {f.count !== undefined && (
                <span className={`hidden lg:flex items-center justify-center min-w-[1.25rem] h-5 px-1.5 rounded-md text-[10px] font-bold ${
                  isActive ? 'bg-brand-purple text-white' : 'bg-surface-hover text-text-secondary'
                }`}>
                  {f.count}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
