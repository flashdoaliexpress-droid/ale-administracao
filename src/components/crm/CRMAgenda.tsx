import { CalendarClock, AlertTriangle, Phone, Video, MessageSquare } from 'lucide-react';
import type { Lead, Interaction } from '../../types/crm';
import { dateBR, dateRelative } from '../../lib/format';

interface Props {
  leads: Lead[];
  interactions: Interaction[];
  onOpenLead: (lead: Lead) => void;
}

interface AgendaItem {
  id: string;
  kind: 'call' | 'followup';
  at: Date;
  overdue: boolean;
  lead: Lead;
  interaction?: Interaction;
  note?: string;
}

export default function CRMAgenda({ leads, interactions, onOpenLead }: Props) {
  const now = Date.now();

  // Calls agendadas (não realizadas, não no-show)
  const calls: AgendaItem[] = interactions
    .filter((i) => i.kind === 'reuniao' && !i.realizada && !i.noShow)
    .map((i) => {
      const lead = leads.find((l) => l.id === i.leadId);
      if (!lead) return null;
      const at = new Date(i.at);
      return {
        id: `int-${i.id}`,
        kind: 'call' as const,
        at,
        overdue: at.getTime() < now,
        lead,
        interaction: i,
        note: i.note,
      };
    })
    .filter(Boolean) as AgendaItem[];

  // Follow-ups pendentes: leads ativos sem interação há >7d
  const followUps: AgendaItem[] = leads
    .filter((l) => l.column !== 'fechado' && l.column !== 'perdido')
    .map((l) => {
      const lastInt = interactions
        .filter((i) => i.leadId === l.id)
        .sort((a, b) => new Date(b.at).getTime() - new Date(a.at).getTime())[0];
      const lastTime = lastInt ? new Date(lastInt.at).getTime() : new Date(l.createdAt).getTime();
      const days = (now - lastTime) / (1000 * 60 * 60 * 24);
      if (days <= 7) return null;
      return {
        id: `fu-${l.id}`,
        kind: 'followup' as const,
        at: new Date(lastTime),
        overdue: true,
        lead: l,
        note: lastInt?.note ?? 'Sem interação registrada',
      };
    })
    .filter(Boolean) as AgendaItem[];

  const items = [...calls, ...followUps].sort((a, b) => a.at.getTime() - b.at.getTime());

  // Agrupa por dia
  const groups = new Map<string, AgendaItem[]>();
  for (const item of items) {
    const key = groupKey(item.at, item.kind === 'followup');
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key)!.push(item);
  }

  if (items.length === 0) {
    return (
      <div className="bg-dark-800/40 border border-dark-border border-dashed rounded-sm p-16 flex flex-col items-center justify-center text-center min-h-[400px]">
        <div className="w-14 h-14 rounded-full bg-accent/10 flex items-center justify-center text-accent mb-5">
          <CalendarClock size={22} strokeWidth={1.5} />
        </div>
        <p className="font-display text-2xl">Agenda limpa</p>
        <p className="text-sm text-dark-text-mute mt-3 max-w-sm">
          Sem calls agendadas ou follow-ups pendentes. Registre uma reunião no card do lead pra ela aparecer aqui.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {Array.from(groups.entries()).map(([key, groupItems]) => (
        <section key={key}>
          <div className="flex items-baseline gap-3 mb-3">
            <p className="label-caps text-accent">{key}</p>
            <p className="text-[11px] text-dark-text-mute">{groupItems.length} item(ns)</p>
          </div>
          <div className="space-y-2">
            {groupItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onOpenLead(item.lead)}
                className="w-full text-left bg-dark-800 border border-dark-border hover:border-accent/60 rounded-sm p-4 transition-colors group"
              >
                <div className="flex items-start gap-3">
                  <span
                    className={[
                      'w-8 h-8 rounded-sm flex items-center justify-center shrink-0',
                      item.kind === 'call'
                        ? item.overdue ? 'text-amber-400 bg-amber-500/10' : 'text-sky-400 bg-sky-500/10'
                        : 'text-rose-400 bg-rose-500/10',
                    ].join(' ')}
                  >
                    {item.kind === 'call' ? <Video size={14} /> : <AlertTriangle size={14} />}
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-baseline justify-between gap-2 flex-wrap">
                      <p className="font-display text-lg leading-tight">{item.lead.nome}</p>
                      <p className={[
                        'text-[11px] tracking-widest uppercase',
                        item.overdue ? 'text-rose-400' : 'text-dark-text-mute',
                      ].join(' ')}>
                        {item.kind === 'call' ? (item.overdue ? 'Atrasada' : 'Agendada') : `Sem contato ${dateRelative(item.at.toISOString())}`}
                      </p>
                    </div>
                    <p className="text-[12px] text-dark-text-dim mt-1 line-clamp-2">
                      {item.note}
                    </p>
                    <div className="flex items-center gap-3 mt-2 text-[11px] text-dark-text-mute">
                      <span className="flex items-center gap-1"><CalendarClock size={11} /> {dateBR(item.at.toISOString())} · {item.at.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}</span>
                      {item.lead.telefone && (
                        <span className="flex items-center gap-1"><Phone size={11} /> {item.lead.telefone}</span>
                      )}
                      <span className="flex items-center gap-1"><MessageSquare size={11} /> {item.lead.column}</span>
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

function groupKey(date: Date, isFollowUp: boolean): string {
  if (isFollowUp) return 'Follow-ups pendentes';
  const now = new Date(); now.setHours(0, 0, 0, 0);
  const target = new Date(date); target.setHours(0, 0, 0, 0);
  const diff = (target.getTime() - now.getTime()) / (1000 * 60 * 60 * 24);
  if (diff < 0) return 'Atrasadas';
  if (diff === 0) return 'Hoje';
  if (diff === 1) return 'Amanhã';
  if (diff < 7) return 'Esta semana';
  if (diff < 30) return 'Próximas semanas';
  return 'Depois';
}
