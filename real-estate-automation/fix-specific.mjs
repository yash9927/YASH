import fs from 'fs';
import path from 'path';

const errors = `
src/components/layout/CommandPalette.tsx(4,1): error TS6133: 'cn' is declared but its value is never read.
src/components/layout/HeaderActions.tsx(1,1): error TS6133: 'type' is declared but its value is never read.
src/components/leads/LeadsDataTable.tsx(14,72): error TS2305: Module '"../../mock/leads/leads"' has no exported member 'type'.
src/components/leads/LeadsDataTable.tsx(14,72): error TS6133: 'type' is declared but its value is never read.
src/layouts/AppLayout.tsx(11,3): error TS2724: '"lucide-react"' has no exported member named '_Bell'. Did you mean 'Bell'?
src/layouts/AppLayout.tsx(38,9): error TS6133: '_location' is declared but its value is never read.
src/mock/tasks/tasks.ts(42,7): error TS6133: '_generateId' is declared but its value is never read.
src/pages/Analytics/components/charts/PropertyDistributionChart.tsx(25,11): error TS2322: Type '(value: number) => [string, string]' is not assignable to type 'Formatter<ValueType, NameType> & ((value: ValueType, name: NameType, item: TooltipPayloadEntry, index: number, payload: TooltipPayload) => ReactNode | [...])'.
src/pages/Assistant/components/ForecastCharts.tsx(31,13): error TS2322: Type '(value: number) => [string, string]' is not assignable to type 'Formatter<ValueType, NameType> & ((value: ValueType, name: NameType, item: TooltipPayloadEntry, index: number, payload: TooltipPayload) => ReactNode | [...])'.
src/pages/auth/Login.tsx(62,31): error TS2345: Argument of type 'number | null' is not assignable to parameter of type 'number | undefined'.
src/pages/Automations/AutomationBuilder.tsx(4,29): error TS6196: 'AutomationWorkflow' is declared but never used.
src/pages/Automations/AutomationRuns.tsx(12,9): error TS6133: '_navigate' is declared but its value is never read.
src/pages/Automations/components/RunDetailsDrawer.tsx(1,1): error TS6192: All imports in import declaration are unused.
src/pages/Billing/components/PlanComparison.tsx(1,1): error TS6192: All imports in import declaration are unused.
src/pages/Conversations/components/MessageBubble.tsx(33,39): error TS2339: Property 'avatar' does not exist on type 'Message'.
src/pages/Conversations/components/MessageBubble.tsx(34,27): error TS2339: Property 'avatar' does not exist on type 'Message'.
src/pages/Deals/components/DealsKanban.tsx(24,8): error TS1361: 'dealStages' cannot be used as a value because it was imported using 'import type'.
src/pages/Documents/components/DocumentDrawer.tsx(9,50): error TS2339: Property '_activities' does not exist on type '{ document: DocumentFile | null; loading: boolean; versions: DocumentVersion[]; comments: DocumentComment[]; activities: DocumentActivity[]; insights: DocumentAIInsight | null; }'.
src/pages/Documents/components/DocumentDrawer.tsx(9,50): error TS6133: '_activities' is declared but its value is never read.
src/pages/Documents/components/FolderSidebar.tsx(3,1): error TS6133: 'type' is declared but its value is never read.
src/pages/Documents/components/FolderSidebar.tsx(3,10): error TS2305: Module '"../../../mock/documents/documents"' has no exported member 'type'.
src/pages/Leads/tabs/DocumentsTab.tsx(5,30): error TS6133: '_lead' is declared but its value is never read.
src/pages/Leads/tabs/DocumentsTab.tsx(5,32): error TS2339: Property '_lead' does not exist on type '{ lead: Lead; }'.
src/pages/Leads/tabs/MeetingsTab.tsx(5,29): error TS6133: '_lead' is declared but its value is never read.
src/pages/Leads/tabs/MeetingsTab.tsx(5,31): error TS2339: Property '_lead' does not exist on type '{ lead: Lead; }'.
src/pages/Leads/tabs/TasksTab.tsx(6,26): error TS6133: '_lead' is declared but its value is never read.
src/pages/Leads/tabs/TasksTab.tsx(6,28): error TS2339: Property '_lead' does not exist on type '{ lead: Lead; }'.
src/pages/Leads/tabs/TimelineTab.tsx(4,29): error TS6133: '_lead' is declared but its value is never read.
src/pages/Leads/tabs/TimelineTab.tsx(4,31): error TS2339: Property '_lead' does not exist on type '{ lead: Lead; }'.
src/pages/Notifications/components/NotificationCard.tsx(5,57): error TS2724: '"lucide-react"' has no exported member named '_Clock'. Did you mean 'Clock'?
src/pages/Notifications/components/NotificationCard.tsx(5,82): error TS2724: '"lucide-react"' has no exported member named '_MoreHorizontal'. Did you mean 'MoreHorizontal'?
src/pages/Pipeline/components/PipelineColumn.tsx(2,26): error TS2724: '"../../../mock/leads/leads"' has no exported member named 'LeadPipelineStage'. Did you mean 'PipelineStage'?
src/pages/Pipeline/hooks/usePipeline.ts(3,41): error TS2724: '"../../../mock/leads/leads"' has no exported member named 'LeadPipelineStage'. Did you mean 'PipelineStage'?
src/pages/Tasks/components/TaskKPIs.tsx(10,9): error TS6133: '_upcoming' is declared but its value is never read.
`;

const lines = errors.split('\n').map(l => l.trim()).filter(Boolean);
for (const line of lines) {
  const match = line.match(/^src[\\\/](.+?)\((\d+),(\d+)\):\s*error TS[0-9]+:\s*(.+)/);
  if (match) {
    const filePath = path.join('c:/Mine/real-estate-automation/src', match[1]);
    const lineNum = parseInt(match[2]) - 1;
    const msg = match[4];
    
    if (fs.existsSync(filePath)) {
      let fLines = fs.readFileSync(filePath, 'utf8').split('\n');
      
      // Fix _ property destructuring errors (_lead, _activities)
      if (msg.includes("does not exist on type '{") || msg.includes("is declared but its value is never read")) {
        fLines[lineNum] = fLines[lineNum].replace(/\b_([a-zA-Z0-9_]+)\b/g, '$1');
        fLines[lineNum] = fLines[lineNum].replace(/\b(?:type|cn|_navigate|_generateId|_location|_upcoming)\b\s*,?\s*/g, '');
      }
      // Fix _Clock -> Clock
      if (msg.includes("has no exported member named '_Clock'")) {
        fLines[lineNum] = fLines[lineNum].replace(/\b_Clock\b/g, 'Clock');
      }
      if (msg.includes("has no exported member named '_MoreHorizontal'")) {
        fLines[lineNum] = fLines[lineNum].replace(/\b_MoreHorizontal\b/g, 'MoreHorizontal');
      }
      if (msg.includes("has no exported member named 'LeadPipelineStage'")) {
        fLines[lineNum] = fLines[lineNum].replace(/\bLeadPipelineStage\b/g, 'PipelineStage');
      }
      if (msg.includes("Property 'avatar' does not exist on type 'Message'")) {
        fLines[lineNum] = fLines[lineNum].replace(/\bavatar\b/g, 'senderAvatar');
      }
      if (msg.includes("Type '(value: number) => [string, string]' is not assignable to type 'Formatter")) {
         fLines[lineNum] = fLines[lineNum].replace(/\(value: number\)/g, '(value: any)');
      }
      if (msg.includes("Type '(value: number) => string' is not assignable to type 'Formatter")) {
         fLines[lineNum] = fLines[lineNum].replace(/\(value: number\)/g, '(value: any)');
      }
      if (msg.includes("Argument of type 'number | null' is not assignable to parameter of type 'number | undefined'")) {
         fLines[lineNum] = fLines[lineNum].replace(/timerRef\.current/g, 'timerRef.current || undefined');
      }
      if (msg.includes("cannot be used as a value because it was imported using 'import type'")) {
         fLines[lineNum] = fLines[lineNum].replace(/import type {/g, 'import {');
      }
      if (msg.includes("All imports in import declaration are unused.")) {
         fLines[lineNum] = '';
      }
      if (msg.includes("has no exported member 'type'")) {
         fLines[lineNum] = fLines[lineNum].replace(/,\s*type\s*,/, ',');
         fLines[lineNum] = fLines[lineNum].replace(/{\s*type\s*,/, '{ ');
         fLines[lineNum] = fLines[lineNum].replace(/,\s*type\s*}/, ' }');
      }
      
      fs.writeFileSync(filePath, fLines.join('\n'));
    }
  }
}
console.log('Fixed specific errors');
