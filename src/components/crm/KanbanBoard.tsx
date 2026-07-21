import { useMemo, useState } from 'react';
import {
  DndContext,
  DragEndEvent,
  DragOverlay,
  DragStartEvent,
  PointerSensor,
  useSensor,
  useSensors,
  closestCorners,
} from '@dnd-kit/core';
import type { ColumnId, Lead, Interaction } from '../../types/crm';
import { COLUMNS } from '../../types/crm';
import KanbanColumn from './KanbanColumn';
import LeadCard from './LeadCard';

interface Props {
  leadsByColumn: Map<ColumnId, Lead[]>;
  interactions: Interaction[];
  onMove: (leadId: string, toColumn: ColumnId, toIndex?: number) => void;
  onOpenLead: (lead: Lead) => void;
}

export default function KanbanBoard({ leadsByColumn, interactions, onMove, onOpenLead }: Props) {
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 6 },
    })
  );

  const [dragging, setDragging] = useState<Lead | null>(null);

  // Agrupa interações por lead (ordenadas desc por data)
  const interactionsByLead = useMemo(() => {
    const map = new Map<string, Interaction[]>();
    const sorted = [...interactions].sort((a, b) => new Date(b.at).getTime() - new Date(a.at).getTime());
    for (const i of sorted) {
      if (!map.has(i.leadId)) map.set(i.leadId, []);
      map.get(i.leadId)!.push(i);
    }
    return map;
  }, [interactions]);

  const onDragStart = (e: DragStartEvent) => {
    const lead = e.active.data.current?.lead as Lead | undefined;
    if (lead) setDragging(lead);
  };

  const onDragEnd = (e: DragEndEvent) => {
    setDragging(null);
    const { active, over } = e;
    if (!over) return;

    const lead = active.data.current?.lead as Lead | undefined;
    if (!lead) return;

    const overIsColumn = COLUMNS.some((c) => c.id === over.id);
    if (overIsColumn) {
      const toColumn = over.id as ColumnId;
      onMove(lead.id, toColumn);
      return;
    }

    const overLead = over.data.current?.lead as Lead | undefined;
    if (!overLead) return;

    const toColumn = overLead.column;
    const columnLeads = leadsByColumn.get(toColumn) ?? [];
    const overIndex = columnLeads.findIndex((l) => l.id === overLead.id);

    if (lead.column === toColumn && lead.id === overLead.id) return;

    onMove(lead.id, toColumn, overIndex);
  };

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragStart={onDragStart}
      onDragEnd={onDragEnd}
      onDragCancel={() => setDragging(null)}
    >
      <div className="flex gap-4 overflow-x-auto pb-4 -mx-8 px-8">
        {COLUMNS.map((c) => (
          <KanbanColumn
            key={c.id}
            columnId={c.id}
            label={c.label}
            hint={c.hint}
            leads={leadsByColumn.get(c.id) ?? []}
            interactionsByLead={interactionsByLead}
            onOpenLead={onOpenLead}
          />
        ))}
      </div>
      <DragOverlay dropAnimation={null}>
        {dragging ? (
          <div className="rotate-1">
            <LeadCard lead={dragging} interactions={interactionsByLead.get(dragging.id) ?? []} onOpen={() => {}} />
          </div>
        ) : null}
      </DragOverlay>
    </DndContext>
  );
}
