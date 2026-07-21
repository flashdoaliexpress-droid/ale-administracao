import { useEffect, useState } from 'react';
import { MessageCircle, Mail, Trash2, CalendarClock, Bell, BellOff } from 'lucide-react';
import type { Lead, ColumnId, InteractionKind, Interaction } from '../../types/crm';
import { COLUMNS, ORIGIN_LABEL, PROJECT_TYPE_LABEL, INTERACTION_LABEL } from '../../types/crm';
import Modal from '../ui/Modal';
import Button from '../ui/Button';
import Textarea from '../ui/Textarea';
import Select from '../ui/Select';
import Tag from '../ui/Tag';
import InteractionTimeline from './InteractionTimeline';
import { brl, phoneBR, dateBR } from '../../lib/format';
import { buildWhatsappLink } from '../../lib/whatsapp';

interface Props {
  lead: Lead | null;
  interactions: Interaction[];
  onClose: () => void;
  onAddInteraction: (leadId: string, kind: InteractionKind, note: string, at?: string) => void;
  onUpdateInteraction: (id: string, patch: Partial<Interaction>) => void;
  onMove: (leadId: string, toColumn: ColumnId) => void;
  onUpdateLead: (id: string, patch: Partial<Lead>) => void;
  onDelete: (leadId: string) => void;
}

export default function LeadDetailModal({
  lead,
  interactions,
  onClose,
  onAddInteraction,
  onUpdateInteraction,
  onMove,
  onUpdateLead,
  onDelete,
}: Props) {
  const [kind, setKind] = useState<InteractionKind>('mensagem');
  const [note, setNote] = useState('');
  const [scheduleAt, setScheduleAt] = useState<string>('');
  const [nextStepAt, setNextStepAt] = useState<string>(lead?.nextStepAt?.slice(0, 16) ?? '');
  const [nextStepNote, setNextStepNote] = useState<string>(lead?.nextStepNote ?? '');
  const [notas, setNotas] = useState<string>(lead?.notas ?? '');

  useEffect(() => {
    setNextStepAt(lead?.nextStepAt?.slice(0, 16) ?? '');
    setNextStepNote(lead?.nextStepNote ?? '');
    setNotas(lead?.notas ?? '');
  }, [lead?.id, lead?.nextStepAt, lead?.nextStepNote, lead?.notas]);

  if (!lead) return null;

  const submitInteraction = () => {
    if (!note.trim() && kind !== 'reuniao') return;
    const at = scheduleAt ? new Date(scheduleAt).toISOString() : undefined;
    onAddInteraction(lead.id, kind, note.trim() || (kind === 'reuniao' ? 'Reunião marcada' : ''), at);
    setNote('');
    setScheduleAt('');
  };

  const salvarProximoPasso = () => {
    onUpdateLead(lead.id, {
      nextStepAt: nextStepAt ? new Date(nextStepAt).toISOString() : undefined,
      nextStepNote: nextStepNote.trim() || undefined,
    });
  };

  const salvarNotas = () => {
    onUpdateLead(lead.id, { notas: notas.trim() || undefined });
  };

  const toggleUnread = () => {
    onUpdateLead(lead.id, { unread: !lead.unread });
  };

  const confirmDelete = () => {
    if (window.confirm(`Remover o lead ${lead.nome}? Esta ação não pode ser desfeita.`)) {
      onDelete(lead.id);
      onClose();
    }
  };

  return (
    <Modal open={!!lead} onClose={onClose} width="lg" eyebrow="Lead" title={lead.nome}>
      <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
        {/* Coluna esquerda — dados */}
        <div className="md:col-span-2 space-y-5">
          <section>
            <div className="flex items-center justify-between">
              <p className="label-caps">Contato</p>
              <button
                onClick={toggleUnread}
                title={lead.unread ? 'Marcar como lido' : 'Marcar como não lido'}
                className={[
                  'flex items-center gap-1.5 text-[10px] tracking-widest uppercase px-2 py-1 rounded-sm border transition-colors',
                  lead.unread
                    ? 'text-rose-400 border-rose-400/40 hover:bg-rose-500/10'
                    : 'text-dark-text-mute border-dark-border hover:text-dark-text',
                ].join(' ')}
              >
                {lead.unread ? <><Bell size={11} /> Não lido</> : <><BellOff size={11} /> Lido</>}
              </button>
            </div>
            <div className="space-y-1.5 text-sm mt-2">
              <p className="text-dark-text">{phoneBR(lead.telefone)}</p>
              {lead.email && (
                <p className="text-dark-text-dim flex items-center gap-2">
                  <Mail size={13} /> {lead.email}
                </p>
              )}
            </div>
            <div className="mt-3 flex gap-2">
              <Button
                variant="accent"
                size="sm"
                onClick={() => window.open(buildWhatsappLink(lead), '_blank', 'noopener')}
              >
                <MessageCircle size={13} /> WhatsApp
              </Button>
            </div>
          </section>

          <div className="divider-h" />

          <section>
            <p className="label-caps mb-2">Perfil</p>
            <dl className="space-y-2 text-sm">
              <Row label="Origem" value={ORIGIN_LABEL[lead.origem]} />
              <Row label="Tipo de projeto" value={PROJECT_TYPE_LABEL[lead.tipoProjeto]} />
              {lead.ticketEstimado && <Row label="Ticket estimado" value={brl(lead.ticketEstimado)} />}
              <Row label="Entrou em" value={dateBR(lead.createdAt)} />
              <Row label="Última movimentação" value={dateBR(lead.movedAt)} />
            </dl>
            {lead.tags.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mt-3">
                {lead.tags.map((t) => <Tag key={t} tone="accent">{t}</Tag>)}
              </div>
            )}
          </section>

          <div className="divider-h" />

          <section>
            <p className="label-caps mb-2">Estágio</p>
            <Select value={lead.column} onChange={(e) => onMove(lead.id, e.target.value as ColumnId)}>
              {COLUMNS.map((c) => (
                <option key={c.id} value={c.id}>{c.label}</option>
              ))}
            </Select>
          </section>

          <div className="divider-h" />

          <section>
            <p className="label-caps mb-2 flex items-center gap-2">
              <CalendarClock size={12} /> Próximo passo
            </p>
            <div className="space-y-2">
              <input
                type="datetime-local"
                value={nextStepAt}
                onChange={(e) => setNextStepAt(e.target.value)}
                className="w-full bg-dark-800 border border-dark-border text-dark-text text-sm px-3 py-2 rounded-sm focus-accent"
              />
              <input
                value={nextStepNote}
                onChange={(e) => setNextStepNote(e.target.value)}
                placeholder="Ex: enviar proposta, follow-up..."
                className="w-full bg-dark-800 border border-dark-border text-dark-text text-sm px-3 py-2 rounded-sm focus-accent"
              />
              <Button variant="outline" size="sm" onClick={salvarProximoPasso}>
                Salvar próximo passo
              </Button>
            </div>
          </section>

          <div className="divider-h" />

          <section>
            <p className="label-caps mb-2">Notas</p>
            <Textarea
              value={notas}
              onChange={(e) => setNotas(e.target.value)}
              onBlur={salvarNotas}
              rows={4}
              placeholder="Contexto do lead, decisões, referências..."
              className="font-body"
            />
          </section>

          <button
            type="button"
            onClick={confirmDelete}
            className="text-[11px] text-dark-text-mute hover:text-rose-400 transition-colors inline-flex items-center gap-1.5 mt-4"
          >
            <Trash2 size={12} /> remover lead
          </button>
        </div>

        {/* Coluna direita — timeline + adicionar */}
        <div className="md:col-span-3 space-y-5">
          <section>
            <p className="label-caps mb-3">Registrar interação</p>
            <div className="grid grid-cols-4 gap-2 mb-3">
              {(Object.keys(INTERACTION_LABEL) as InteractionKind[]).map((k) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setKind(k)}
                  className={[
                    'text-[11px] tracking-wide uppercase py-2 rounded-sm border transition-colors',
                    kind === k
                      ? 'border-accent bg-accent/10 text-accent'
                      : 'border-dark-border text-dark-text-dim hover:text-dark-text',
                  ].join(' ')}
                >
                  {INTERACTION_LABEL[k]}
                </button>
              ))}
            </div>

            {kind === 'reuniao' && (
              <div className="mb-3">
                <label className="text-[10px] uppercase tracking-widest text-dark-text-mute">Quando</label>
                <input
                  type="datetime-local"
                  value={scheduleAt}
                  onChange={(e) => setScheduleAt(e.target.value)}
                  className="mt-1 w-full bg-dark-800 border border-dark-border text-dark-text text-sm px-3 py-2 rounded-sm focus-accent"
                />
              </div>
            )}

            <Textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              rows={3}
              placeholder={kind === 'reuniao' ? 'Pauta / link da call (opcional)' : 'O que aconteceu? Qual o próximo passo?'}
              className="font-body"
            />
            <div className="mt-3 flex justify-end">
              <Button
                variant="primary"
                size="sm"
                onClick={submitInteraction}
                disabled={kind !== 'reuniao' && !note.trim()}
              >
                Adicionar
              </Button>
            </div>
          </section>

          <div className="divider-h" />

          <section>
            <div className="flex items-center justify-between mb-4">
              <p className="label-caps">Histórico</p>
              <p className="text-[11px] text-dark-text-mute">{interactions.length} interação(ões)</p>
            </div>
            <InteractionTimeline
              items={interactions}
              onMarkRealizada={(id) => onUpdateInteraction(id, { realizada: true, noShow: false })}
              onMarkNoShow={(id) => onUpdateInteraction(id, { noShow: true, realizada: false })}
            />
          </section>
        </div>
      </div>
    </Modal>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-4">
      <dt className="text-dark-text-dim">{label}</dt>
      <dd className="text-dark-text text-right">{value}</dd>
    </div>
  );
}

