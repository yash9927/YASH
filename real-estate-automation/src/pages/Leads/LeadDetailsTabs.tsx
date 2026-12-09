import { useState } from "react";
import * as Tabs from "@radix-ui/react-tabs";
import { type Lead } from "../../mock/leads/leads";

import { OverviewTab } from "./tabs/OverviewTab";
import { TimelineTab } from "./tabs/TimelineTab";
import { NotesTab } from "./tabs/NotesTab";
import { TasksTab } from "./tabs/TasksTab";
import { EmailsTab } from "./tabs/EmailsTab";
import { MeetingsTab } from "./tabs/MeetingsTab";
import { DocumentsTab } from "./tabs/DocumentsTab";

export function LeadDetailsTabs({ lead }: { lead: Lead }) {
  const [activeTab, setActiveTab] = useState("overview");

  const tabs = [
    { id: "overview", label: "Overview" },
    { id: "timeline", label: "Timeline" },
    { id: "notes", label: "Notes" },
    { id: "tasks", label: "Tasks" },
    { id: "emails", label: "Emails" },
    { id: "meetings", label: "Meetings" },
    { id: "documents", label: "Documents" },
  ];

  return (
    <Tabs.Root value={activeTab} onValueChange={setActiveTab} className="flex flex-col h-full">
      <div className="px-6 pt-4 border-b border-border/50 bg-bg shrink-0 overflow-x-auto hide-scrollbar">
        <Tabs.List className="flex gap-6 min-w-max overflow-x-auto hide-scrollbar whitespace-nowrap">
          {tabs.map((tab) => (
            <Tabs.Trigger
              key={tab.id}
              value={tab.id}
              className="pb-4 text-sm font-semibold transition-all relative outline-none text-text-secondary hover:text-text-primary data-[state=active]:text-brand-purple"
            >
              {tab.label}
              {activeTab === tab.id && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-purple rounded-t-full" />
              )}
            </Tabs.Trigger>
          ))}
        </Tabs.List>
      </div>

      <div className="flex-1 overflow-y-auto p-6 relative">
        <Tabs.Content value="overview" className="outline-none h-full"><OverviewTab lead={lead} /></Tabs.Content>
        <Tabs.Content value="timeline" className="outline-none h-full"><TimelineTab lead={lead} /></Tabs.Content>
        <Tabs.Content value="notes" className="outline-none h-full"><NotesTab lead={lead} /></Tabs.Content>
        <Tabs.Content value="tasks" className="outline-none h-full"><TasksTab lead={lead} /></Tabs.Content>
        <Tabs.Content value="emails" className="outline-none h-full"><EmailsTab lead={lead} /></Tabs.Content>
        <Tabs.Content value="meetings" className="outline-none h-full"><MeetingsTab lead={lead} /></Tabs.Content>
        <Tabs.Content value="documents" className="outline-none h-full"><DocumentsTab lead={lead} /></Tabs.Content>
      </div>
    </Tabs.Root>
  );
}
