import { useDroppable } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import type { ColumnId, Lead, Interaction } from '../../types/crm';
import LeadCard from './LeadCard';

interface Props {
  columnId: ColumnId;
  label: string;
  hint?: string;
  leads: Lead[];
  interactionsByLead: Map<string, Interaction[]>;
  onOpenLead: (lead: Lead) => void;
}

export default function KanbanColumn({ columnId, label, hint, leads, interactionsByLead, onOpenLead }: Props) {
  const { setNodeRef, isOver } = useDroppable({ id: columnId });

  return (
    <div className="flex flex-col w-[280px] shrink-0">
      <div className="px-1 pb-3 flex items-baseline justify-between">
        <div>
          <p className="text-sm font-medium tracking-wide">{label}</p>
          {hint && <p className="text-[10px] text-dark-text-mute mt-0.5">{hint}</p>}
        </div>
        <span className="text-[11px] text-dark-text-dim tabular-nums">{leads.length}</span>
      </div>

      <div
        ref={setNodeRef}
        className={[
          'flex-1 min-h-[200px] bg-dark-900/60 border rounded-sm p-2 transition-colors duration-150',
          isOver ? 'border-accent/60 bg-accent/5' : 'border-dark-border',
        ].join(' ')}
      >
        <SortableContext items={leads.map((l) => l.id)} strategy={verticalListSortingStrategy}>
          <div className="flex flex-col gap-2">
            {leads.map((lead) => (
              <LeadCard
                key={lead.id}
                lead={lead}
                interactions={interactionsByLead.get(lead.id) ?? []}
                onOpen={onOpenLead}
              />
            ))}
            {leads.length === 0 && (
              <div className="text-[11px] text-dark-text-mute px-2 py-8 text-center border border-dashed border-dark-border/70 rounded-sm">
                arraste um card pra cá
              </div>
            )}
          </div>
        </SortableContext>
      </div>
    </div>
  );
}
