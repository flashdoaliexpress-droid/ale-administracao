import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { MessageCircle, GripVertical } from 'lucide-react';
import type { Lead } from '../../types/crm';
import { ORIGIN_LABEL, PROJECT_TYPE_LABEL } from '../../types/crm';
import Tag from '../ui/Tag';
import { brlCompact, phoneBR, dateRelative } from '../../lib/format';
import { buildWhatsappLink } from '../../lib/whatsapp';

interface Props {
  lead: Lead;
  onOpen: (lead: Lead) => void;
}

export default function LeadCard({ lead, onOpen }: Props) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: lead.id,
    data: { lead },
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.35 : 1,
  };

  const openWa = (e: React.MouseEvent) => {
    e.stopPropagation();
    window.open(buildWhatsappLink(lead), '_blank', 'noopener');
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      onClick={() => onOpen(lead)}
      className="bg-dark-800 border border-dark-border hover:border-accent/50 transition-colors duration-200 rounded-sm p-3 cursor-pointer group"
    >
      <div className="flex items-start gap-2">
        <button
          {...attributes}
          {...listeners}
          onClick={(e) => e.stopPropagation()}
          className="text-dark-text-mute hover:text-dark-text-dim mt-0.5 cursor-grab active:cursor-grabbing focus-accent"
          aria-label="Arrastar"
        >
          <GripVertical size={14} />
        </button>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <p className="font-display text-[15px] leading-tight truncate">{lead.nome}</p>
            <button
              onClick={openWa}
              className="shrink-0 text-emerald-400 hover:text-emerald-300 hover:bg-emerald-500/10 rounded-sm p-1 -mt-1 -mr-1 transition-colors focus-accent"
              aria-label="Abrir WhatsApp"
              title="Abrir WhatsApp"
            >
              <MessageCircle size={14} strokeWidth={2} />
            </button>
          </div>
          <p className="text-[11px] text-dark-text-mute mt-0.5">{phoneBR(lead.telefone)}</p>

          <div className="flex flex-wrap gap-1 mt-2.5">
            <Tag tone="muted">{PROJECT_TYPE_LABEL[lead.tipoProjeto]}</Tag>
            <Tag tone="default">{ORIGIN_LABEL[lead.origem]}</Tag>
          </div>

          <div className="flex items-center justify-between mt-3 pt-2.5 border-t border-dark-border/60">
            <span className="text-[11px] text-dark-text-dim">
              {lead.ticketEstimado ? brlCompact(lead.ticketEstimado) : '—'}
            </span>
            <span className="text-[10px] text-dark-text-mute">{dateRelative(lead.movedAt)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
