import { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  MessageSquare, 
  Calendar, 
  Zap, 
  Bot, 
  BarChart3, 
  UsersRound, 
  CreditCard, 
  Settings,
  HelpCircle,
  BookOpen,
  MessageCircleQuestion,
  Menu,
  KanbanSquare,
  CheckSquare,
  Building2,
  FileText,
  UserCircle,
  Briefcase,
  Shield,
  Plug,
  LineChart as LineChartIcon
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Toaster } from 'sonner';
import { SidebarProvider, useSidebar } from '../components/layout/SidebarContext';
import { Sidebar, SidebarSection, SidebarItem, SidebarFooter } from '../components/layout/Sidebar';
import { Header, HeaderLeft, HeaderRight } from '../components/layout/Header';
import { SearchBar, CommandPalette } from '../components/layout/CommandPalette';
import { QuickActionButton, NotificationButton, ProfileDropdown } from '../components/layout/HeaderActions';
function Shell() {
  const [isCommandOpen, setIsCommandOpen] = useState(false);
  const { isExpanded, toggleSidebar } = useSidebar();
  const _location = useLocation();

  return (
    <div className="flex h-screen bg-bg overflow-hidden font-body text-text-primary">
      {/* Dynamic Background Glows for Premium Vibe */}
      <div 
        className="fixed top-0 left-1/4 w-[500px] h-[500px] rounded-full blur-[160px] opacity-10 pointer-events-none z-0"
        style={{ backgroundColor: 'var(--color-primary)' }}
      />

      <Sidebar>
        <div className={`flex items-center mb-8 mt-2 text-text-primary ${isExpanded ? 'gap-3 px-2' : 'justify-center'}`}>
          <button 
            onClick={toggleSidebar}
            className="p-1 text-text-secondary hover:text-text-primary transition-colors shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-md"
          >
            <Menu className="w-6 h-6" />
          </button>
          
          <AnimatePresence initial={false}>
            {isExpanded && (
              <motion.div
                initial={{ width: 0, opacity: 0 }}
                animate={{ width: "auto", opacity: 1 }}
                exit={{ width: 0, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="flex items-center gap-2 overflow-hidden whitespace-nowrap"
              >
                <div className="w-8 h-8 rounded-lg bg-primary text-bg flex items-center justify-center shrink-0 shadow-md">
                  <Zap className="w-5 h-5" />
                </div>
                <span className="font-display font-semibold text-lg tracking-tight truncate">
                  REA Platform
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <SidebarSection title="CRM">
          <SidebarItem to="/app/dashboard" icon={<LayoutDashboard className="w-5 h-5" />} label="Dashboard" />
        </SidebarSection>

        <SidebarSection title="SALES">
          <SidebarItem to="/app/leads" icon={<Users className="w-5 h-5" />} label="Leads" />
          <SidebarItem to="/app/pipeline" icon={<KanbanSquare className="w-5 h-5" />} label="Pipeline" />
          <SidebarItem to="/app/deals" icon={<Briefcase className="w-5 h-5" />} label="Deals" />
          <SidebarItem 
            to="/app/conversations" 
            icon={<MessageSquare className="w-5 h-5" />} 
            label="Conversations"
            badge={<span className="bg-primary text-bg text-[10px] px-1.5 py-0.5 rounded-full font-bold">5</span>}
          />
          <SidebarItem to="/app/calendar" icon={<Calendar className="w-5 h-5" />} label="Calendar" />
          <SidebarItem 
            to="/app/tasks" 
            icon={<CheckSquare className="w-5 h-5" />} 
            label="Tasks"
            badge={<span className="bg-danger text-white text-[10px] px-1.5 py-0.5 rounded-full font-bold">2</span>}
          />
        </SidebarSection>

        <SidebarSection title="PROPERTY">
          <SidebarItem to="/app/properties" icon={<Building2 className="w-5 h-5" />} label="Properties" />
        </SidebarSection>

        <SidebarSection title="TEAM">
          <SidebarItem to="/app/team" icon={<UsersRound className="w-5 h-5" />} label="Team Management" />
        </SidebarSection>

        <SidebarSection title="MARKETING & ANALYTICS">
          <SidebarItem to="/app/marketing" icon={<LineChartIcon className="w-5 h-5" />} label="Marketing Hub" />
          <SidebarItem to="/app/reports" icon={<BarChart3 className="w-5 h-5" />} label="Reports & Analytics" />
        </SidebarSection>

        <SidebarSection title="AI">
          <SidebarItem to="/app/ai" icon={<Bot className="w-5 h-5" />} label="AI Assistant" />
        </SidebarSection>

        <SidebarSection title="SYSTEM">
          <SidebarItem to="/app/automation" icon={<Zap className="w-5 h-5" />} label="Automation" />
        </SidebarSection>

        <SidebarSection title="DOCUMENTS">
          <SidebarItem 
            to="/app/documents" 
            icon={<FileText className="w-5 h-5" />} 
            label="Documents" 
          />
        </SidebarSection>

        <SidebarSection title="SETTINGS">
          <SidebarItem to="/app/integrations" icon={<Plug className="w-5 h-5" />} label="Integrations" />
          <SidebarItem to="/app/billing" icon={<CreditCard className="w-5 h-5" />} label="Billing" />
          <SidebarItem to="/app/roles" icon={<Shield className="w-5 h-5" />} label="Roles & Permissions" />
          <SidebarItem to="/app/settings" icon={<Settings className="w-5 h-5" />} label="Settings" />
        </SidebarSection>

        <SidebarSection title="USER">
          <SidebarItem to="/app/profile" icon={<UserCircle className="w-5 h-5" />} label="Profile" />
        </SidebarSection>

        <SidebarFooter>
          <div className="space-y-1 w-full mb-4">
            <SidebarItem to="/app/help" icon={<HelpCircle className="w-5 h-5" />} label="Help Center" />
            <SidebarItem to="/app/docs" icon={<BookOpen className="w-5 h-5" />} label="Documentation" />
            <SidebarItem to="/app/feedback" icon={<MessageCircleQuestion className="w-5 h-5" />} label="Feedback" />
          </div>
          
          <div className="w-full px-3 py-3 bg-surface border border-border/50 rounded-xl">
             <div className="flex justify-between items-center mb-2">
               <span className="text-xs font-medium text-text-secondary">Pro Plan</span>
               <span className="text-xs font-medium text-text-primary">80%</span>
             </div>
             <div className="w-full h-1.5 bg-bg rounded-full overflow-hidden">
               <div className="h-full bg-primary rounded-full w-[80%]" />
             </div>
          </div>
        </SidebarFooter>
      </Sidebar>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col h-screen min-w-0 z-10 relative">
        <Header>
          <HeaderLeft>
            <button 
              onClick={toggleSidebar}
              className="md:hidden p-2 -ml-2 text-text-secondary hover:text-text-primary transition-colors focus:outline-none rounded-md"
            >
              <Menu className="w-5 h-5" />
            </button>
            <SearchBar onClick={() => setIsCommandOpen(true)} />
          </HeaderLeft>
          <HeaderRight>
            <QuickActionButton />
            <div className="h-6 w-px bg-border/50 mx-2" />
            <NotificationButton />
            <ProfileDropdown />
          </HeaderRight>
        </Header>

        <div className="flex-1 overflow-y-auto overflow-x-hidden relative">
          <Outlet />
        </div>
      </div>

      <CommandPalette isOpen={isCommandOpen} onClose={() => setIsCommandOpen(false)} />
    </div>
  );
}

export function AppLayout() {
  return (
    <SidebarProvider>
      <Shell />
      <Toaster position="top-right" />
    </SidebarProvider>
  );
}
