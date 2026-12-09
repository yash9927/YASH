import { useState, useMemo } from 'react';
import type { DragEndEvent } from '@dnd-kit/core';
import { type Lead } from '../../../mock/leads/leads';
import { useAppStore } from '../../../store/useAppStore';

export const PIPELINE_STAGES: string[] = [
  "New Lead",
  "Contacted",
  "Qualified",
  "Proposal Sent",
  "Negotiation",
  "Won",
  "Lost"
];

export function usePipeline() {
  const leads = useAppStore(state => state.leads);
  const moveLeadStage = useAppStore(state => state.moveLeadStage);
  const [searchQuery, setSearchQuery] = useState('');

  // Move lead to new stage
  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (!over) return;

    const leadId = active.id as string;
    const newStage = over.id as any;

    moveLeadStage(leadId, newStage);
  };

  // Filter leads
  const filteredLeads = useMemo(() => {
    let result = leads;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(l => 
        l.fullName.toLowerCase().includes(q) ||
        l.company.toLowerCase().includes(q) ||
        l.email.toLowerCase().includes(q)
      );
    }
    return result;
  }, [leads, searchQuery]);

  // Group by stage
  const columns = useMemo(() => {
    const grouped: Record<string, Lead[]> = {};
    PIPELINE_STAGES.forEach(stage => {
      grouped[stage] = [];
    });
    
    filteredLeads.forEach(lead => {
      if (grouped[lead.pipelineStage]) {
        grouped[lead.pipelineStage].push(lead);
      } else {
        // Fallback for leads with unmapped stages
        grouped["New Lead"].push(lead);
      }
    });

    return grouped;
  }, [filteredLeads]);

  return {
    columns,
    searchQuery,
    setSearchQuery,
    handleDragEnd,
    totalLeads: filteredLeads.length
  };
}
