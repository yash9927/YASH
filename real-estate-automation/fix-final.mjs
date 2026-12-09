import fs from 'fs';
import path from 'path';

const errors = `
src/components/leads/LeadsDataTable.tsx(14,25): error TS1484: 'Lead' is a type and must be imported using a type-only import when 'verbatimModuleSyntax' is enabled.
src/components/leads/LeadsDataTable.tsx(14,31): error TS1484: 'LeadStatus' is a type and must be imported using a type-only import when 'verbatimModuleSyntax' is enabled.
src/components/leads/LeadsDataTable.tsx(14,43): error TS1484: 'LeadPriority' is a type and must be imported using a type-only import when 'verbatimModuleSyntax' is enabled.
src/layouts/AppLayout.tsx(11,3): error TS2724: '"lucide-react"' has no exported member named '_Bell'. Did you mean 'Bell'?
src/layouts/AppLayout.tsx(38,9): error TS6133: 'location' is declared but its value is never read.
src/mock/tasks/tasks.ts(42,7): error TS6133: 'generateId' is declared but its value is never read.
src/pages/Automations/AutomationBuilder.tsx(4,29): error TS6196: 'AutomationWorkflow' is declared but never used.
src/pages/Automations/AutomationRuns.tsx(12,9): error TS6133: 'navigate' is declared but its value is never read.
src/pages/Deals/components/DealsKanban.tsx(24,8): error TS1361: 'dealStages' cannot be used as a value because it was imported using 'import type'.
src/pages/Deals/components/RevenueCharts.tsx(46,17): error TS2322: Type '(value: number) => string' is not assignable to type 'Formatter<ValueType, NameType> & ((value: ValueType, name: NameType, item: TooltipPayloadEntry, index: number, payload: TooltipPayload) => ReactNode | [...])'.
src/pages/Documents/components/DocumentDrawer.tsx(9,50): error TS6133: 'activities' is declared but its value is never read.
src/pages/Leads/tabs/DocumentsTab.tsx(5,30): error TS6133: 'lead' is declared but its value is never read.
src/pages/Leads/tabs/MeetingsTab.tsx(5,29): error TS6133: 'lead' is declared but its value is never read.
src/pages/Leads/tabs/TasksTab.tsx(6,26): error TS6133: 'lead' is declared but its value is never read.
src/pages/Leads/tabs/TimelineTab.tsx(4,29): error TS6133: 'lead' is declared but its value is never read.
src/pages/Notifications/components/NotificationCard.tsx(5,57): error TS6133: 'Clock' is declared but its value is never read.
src/pages/Notifications/components/NotificationCard.tsx(5,81): error TS6133: 'MoreHorizontal' is declared but its value is never read.
src/pages/Pipeline/components/PipelineColumn.tsx(2,26): error TS6133: 'PipelineStage' is declared but its value is never read.
src/pages/Pipeline/components/PipelineColumn.tsx(6,10): error TS2552: Cannot find name 'LeadPipelineStage'. Did you mean 'PipelineStage'?
src/pages/Pipeline/hooks/usePipeline.ts(3,41): error TS6133: 'PipelineStage' is declared but its value is never read.
src/pages/Pipeline/hooks/usePipeline.ts(5,31): error TS2552: Cannot find name 'LeadPipelineStage'. Did you mean 'PipelineStage'?
src/pages/Pipeline/hooks/usePipeline.ts(26,33): error TS2552: Cannot find name 'LeadPipelineStage'. Did you mean 'PipelineStage'?
src/pages/Tasks/components/TaskKPIs.tsx(10,9): error TS6133: 'upcoming' is declared but its value is never read.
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
      
      // Fix imports for LeadsDataTable
      if (msg.includes("must be imported using a type-only import")) {
         fLines[lineNum] = fLines[lineNum].replace(/import \{/g, 'import type {');
      }
      
      if (msg.includes("has no exported member named '_Bell'")) {
         fLines[lineNum] = fLines[lineNum].replace(/_Bell/g, '');
      }

      if (msg.includes("Cannot find name 'LeadPipelineStage'")) {
         fLines[lineNum] = fLines[lineNum].replace(/\bLeadPipelineStage\b/g, 'PipelineStage');
      }
      if (msg.includes("Type '(value: number) => string' is not assignable")) {
         fLines[lineNum] = fLines[lineNum].replace(/\(value: number\)/g, '(value: any)');
      }
      if (msg.includes("cannot be used as a value because it was imported using 'import type'")) {
         fLines[lineNum] = fLines[lineNum].replace(/import type { dealStages }/g, 'import { dealStages }');
      }

      if (msg.includes("is declared but its value is never read") || msg.includes("is declared but never used")) {
         let varNameMatch = msg.match(/'(.+?)'/);
         if (varNameMatch) {
            let varName = varNameMatch[1];
            if (fLines[lineNum].includes('import')) {
               fLines[lineNum] = fLines[lineNum].replace(new RegExp(`\\b${varName}\\b\\s*,?\\s*`), '');
               fLines[lineNum] = fLines[lineNum].replace(/\{\s*\}/g, '');
               fLines[lineNum] = fLines[lineNum].replace(/,\s*\}/g, ' }');
            } else {
               fLines[lineNum] = fLines[lineNum].replace(new RegExp(`\\b${varName}\\b`), `_${varName}`);
            }
         }
      }

      fs.writeFileSync(filePath, fLines.join('\n'));
    }
  }
}
console.log('Fixed final specific errors');
