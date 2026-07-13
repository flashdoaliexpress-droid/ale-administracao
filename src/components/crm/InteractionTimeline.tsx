import { MessageSquare, Phone, Users, StickyNote } from 'lucide-react';
import type { Interaction, InteractionKind } from '../../types/crm';
import { INTERACTION_LABEL } from '../../types/crm';
import { dateBR, dateRelative } from '../../lib/format';

const iconFor: Record<InteractionKind, React.ReactNode> = {
  mensagem: <MessageSquare size={13} />,
  ligacao: <Phone size={13} />,
  reuniao: <Users size={13} />,
  nota: <StickyNote size={13} />,
};

export default function InteractionTimeline({ items }: { items: Interaction[] }) {
  if (items.length === 0) {
    return (
      <p className="text-sm text-dark-text-mute italic">
        Nenhuma interação registrada ainda.
      </p>
    );
  }

  return (
    <ol className="relative border-l border-dark-border ml-2 space-y-5">
      {items.map((it) => (
        <li key={it.id} className="pl-5 relative">
          <span className="absolute -left-[7px] top-1 w-3 h-3 bg-dark-800 border border-accent rounded-full" />
          <div className="flex items-center gap-2 text-dark-text-dim">
            {iconFor[it.kind]}
            <span className="label-caps text-accent">{INTERACTION_LABEL[it.kind]}</span>
            <span className="text-[11px] text-dark-text-mute">
              {dateBR(it.at)} · {dateRelative(it.at)}
            </span>
          </div>
          <p className="text-sm text-dark-text mt-1.5 leading-relaxed">{it.note}</p>
        </li>
      ))}
    </ol>
  );
}
