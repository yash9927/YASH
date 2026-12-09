import { DndContext, DragOverlay, closestCorners, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { usePipeline, PIPELINE_STAGES } from '../hooks/usePipeline';
import { PipelineColumn } from './PipelineColumn';
import { PipelineCard } from './PipelineCard';
import { useState } from 'react';
import { type Lead } from '../../../mock/leads/leads';

export function PipelineBoard({ hook }: { hook: ReturnType<typeof usePipeline> }) {
  const { columns, handleDragEnd } = hook;
  const [activeLead, setActiveLead] = useState<Lead | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 5,
      },
    })
  );

  return (
    <DndContext 
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragStart={(e) => {
        const lead = e.active.data.current?.lead as Lead;
        if (lead) setActiveLead(lead);
      }}
      onDragEnd={(e) => {
        setActiveLead(null);
        handleDragEnd(e);
      }}
      onDragCancel={() => setActiveLead(null)}
    >
      <div className="flex gap-6 h-full p-6 w-max">
        {PIPELINE_STAGES.map(stage => (
          <PipelineColumn 
            key={stage} 
            stage={stage} 
            leads={columns[stage] || []} 
          />
        ))}
      </div>
      
      <DragOverlay dropAnimation={{ duration: 300, easing: 'cubic-bezier(0.18, 0.67, 0.6, 1.22)' }}>
        {activeLead ? (
          <div className="rotate-2 scale-105 shadow-2xl opacity-90 w-80">
            <PipelineCard lead={activeLead} />
          </div>
        ) : null}
      </DragOverlay>
    </DndContext>
  );
}
