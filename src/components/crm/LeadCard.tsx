import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { MessageCircle, GripVertical, AlertCircle, CalendarClock } from 'lucide-react';
import type { Lead, Interaction } from '../../types/crm';
import { ORIGIN_LABEL, PROJECT_TYPE_LABEL } from '../../types/crm';
import Tag from '../ui/Tag';
import { brlCompact, phoneBR, dateRelative } from '../../lib/format';
import { buildWhatsappLink } from '../../lib/whatsapp';

interface Props {
  lead: Lead;
  interactions: Interaction[];
  onOpen: (lead: Lead) => void;
}

// Origem → cor da tag
const ORIGIN_TONE: Record<string, 'accent' | 'sky' | 'emerald' | 'amber' | 'violet'> = {
  indicacao: 'emerald',
  instagram: 'accent',
  gmn: 'sky',
  site: 'violet',
  ads: 'amber',
};

export default function LeadCard({ lead, interactions, onOpen }: Props) {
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

  const lastInteraction = interactions[0]; // já vem ordenado desc
  const lastActivity = lastInteraction?.at ?? lead.movedAt;
  const daysSince = Math.floor((Date.now() - new Date(lastActivity).getTime()) / (1000 * 60 * 60 * 24));
  const stale = daysSince > 7 && lead.column !== 'fechado' && lead.column !== 'perdido';

  const tone = ORIGIN_TONE[lead.origem] ?? 'accent';

  return (
    <div
      ref={setNodeRef}
      style={style}
      onClick={() => onOpen(lead)}
      className={[
        'bg-dark-800 border transition-colors duration-200 rounded-lg p-3.5 cursor-pointer group relative',
        stale ? 'border-rose-500/40 hover:border-rose-400' : 'border-dark-border hover:border-accent/50',
      ].join(' ')}
    >
      {lead.unread && (
        <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-rose-400 rounded-full ring-2 ring-dark-800" />
      )}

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
            <p className="font-body text-[14px] font-medium leading-tight truncate">{lead.nome}</p>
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
            <Tag tone={tone === 'accent' ? 'accent' : 'default'}>{ORIGIN_LABEL[lead.origem]}</Tag>
          </div>

          {lead.nextStepAt && (
            <div className="mt-2.5 flex items-center gap-1.5 text-[11px] text-sky-400">
              <CalendarClock size={11} />
              {lead.nextStepNote ?? 'Próximo passo'} · {new Date(lead.nextStepAt).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' })}
            </div>
          )}

          <div className="flex items-center justify-between mt-3 pt-2.5 border-t border-dark-border/60">
            <span className="text-[11px] text-dark-text-dim">
              {lead.ticketEstimado ? brlCompact(lead.ticketEstimado) : '—'}
            </span>
            <span className={[
              'text-[10px] flex items-center gap-1',
              stale ? 'text-rose-400' : 'text-dark-text-mute',
            ].join(' ')}>
              {stale && <AlertCircle size={10} />}
              {dateRelative(lastActivity)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
