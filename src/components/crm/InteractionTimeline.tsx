import { MessageSquare, Phone, Users, StickyNote, Check, XCircle } from 'lucide-react';
import type { Interaction, InteractionKind } from '../../types/crm';
import { INTERACTION_LABEL } from '../../types/crm';
import { dateBR, dateRelative } from '../../lib/format';

const iconFor: Record<InteractionKind, React.ReactNode> = {
  mensagem: <MessageSquare size={13} />,
  ligacao: <Phone size={13} />,
  reuniao: <Users size={13} />,
  nota: <StickyNote size={13} />,
};

interface Props {
  items: Interaction[];
  onMarkRealizada?: (id: string) => void;
  onMarkNoShow?: (id: string) => void;
}

export default function InteractionTimeline({ items, onMarkRealizada, onMarkNoShow }: Props) {
  if (items.length === 0) {
    return (
      <p className="text-sm text-dark-text-mute italic">
        Nenhuma interação registrada ainda.
      </p>
    );
  }

  const now = Date.now();

  return (
    <ol className="relative border-l border-dark-border ml-2 space-y-5">
      {items.map((it) => {
        const isReuniao = it.kind === 'reuniao';
        const isFuture = new Date(it.at).getTime() > now;
        const status = it.realizada
          ? 'realizada'
          : it.noShow
            ? 'no-show'
            : isReuniao
              ? (isFuture ? 'agendada' : 'atrasada')
              : null;
        return (
          <li key={it.id} className="pl-5 relative">
            <span
              className={[
                'absolute -left-[7px] top-1 w-3 h-3 bg-dark-800 border rounded-full',
                status === 'realizada' ? 'border-emerald-400' :
                status === 'no-show' ? 'border-rose-400' :
                status === 'atrasada' ? 'border-amber-400' :
                'border-accent',
              ].join(' ')}
            />
            <div className="flex items-center gap-2 flex-wrap">
              {iconFor[it.kind]}
              <span className="label-caps text-accent">{INTERACTION_LABEL[it.kind]}</span>
              <span className="text-[11px] text-dark-text-mute">
                {dateBR(it.at)} · {dateRelative(it.at)}
              </span>
              {status && (
                <span
                  className={[
                    'text-[10px] tracking-widest uppercase px-1.5 py-0.5 rounded-sm',
                    status === 'realizada' ? 'text-emerald-400 bg-emerald-500/10' :
                    status === 'no-show' ? 'text-rose-400 bg-rose-500/10' :
                    status === 'atrasada' ? 'text-amber-400 bg-amber-500/10' :
                    'text-sky-400 bg-sky-500/10',
                  ].join(' ')}
                >
                  {status}
                </span>
              )}
            </div>
            {it.note && <p className="text-sm text-dark-text mt-1.5 leading-relaxed">{it.note}</p>}
            {isReuniao && !it.realizada && !it.noShow && (onMarkRealizada || onMarkNoShow) && (
              <div className="flex gap-2 mt-2">
                {onMarkRealizada && (
                  <button
                    onClick={() => onMarkRealizada(it.id)}
                    className="text-[10px] tracking-widest uppercase text-emerald-400 hover:bg-emerald-500/10 px-2 py-1 rounded-sm border border-emerald-400/40 transition-colors inline-flex items-center gap-1"
                  >
                    <Check size={11} /> Realizada
                  </button>
                )}
                {onMarkNoShow && (
                  <button
                    onClick={() => onMarkNoShow(it.id)}
                    className="text-[10px] tracking-widest uppercase text-rose-400 hover:bg-rose-500/10 px-2 py-1 rounded-sm border border-rose-400/40 transition-colors inline-flex items-center gap-1"
                  >
                    <XCircle size={11} /> No-show
                  </button>
                )}
              </div>
            )}
          </li>
        );
      })}
    </ol>
  );
}
