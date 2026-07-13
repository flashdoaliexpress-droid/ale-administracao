import { useState } from 'react';
import { MessageCircle, Mail, Trash2 } from 'lucide-react';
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
  onAddInteraction: (leadId: string, kind: InteractionKind, note: string) => void;
  onMove: (leadId: string, toColumn: ColumnId) => void;
  onDelete: (leadId: string) => void;
}

export default function LeadDetailModal({
  lead,
  interactions,
  onClose,
  onAddInteraction,
  onMove,
  onDelete,
}: Props) {
  const [kind, setKind] = useState<InteractionKind>('mensagem');
  const [note, setNote] = useState('');

  if (!lead) return null;

  const submitInteraction = () => {
    if (!note.trim()) return;
    onAddInteraction(lead.id, kind, note.trim());
    setNote('');
  };

  const confirmDelete = () => {
    if (window.confirm(`Remover o lead ${lead.nome}? Esta ação não pode ser desfeita.`)) {
      onDelete(lead.id);
      onClose();
    }
  };

  return (
    <Modal
      open={!!lead}
      onClose={onClose}
      width="lg"
      eyebrow="Lead"
      title={lead.nome}
    >
      <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
        {/* Coluna esquerda — dados */}
        <div className="md:col-span-2 space-y-5">
          <section>
            <p className="label-caps mb-2">Contato</p>
            <div className="space-y-1.5 text-sm">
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
              {lead.ticketEstimado && (
                <Row label="Ticket estimado" value={brl(lead.ticketEstimado)} />
              )}
              <Row label="Entrou em" value={dateBR(lead.createdAt)} />
              <Row label="Última movimentação" value={dateBR(lead.movedAt)} />
            </dl>
            {lead.tags.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mt-3">
                {lead.tags.map((t) => (
                  <Tag key={t} tone="accent">
                    {t}
                  </Tag>
                ))}
              </div>
            )}
          </section>

          <div className="divider-h" />

          <section>
            <p className="label-caps mb-2">Estágio</p>
            <Select
              value={lead.column}
              onChange={(e) => onMove(lead.id, e.target.value as ColumnId)}
            >
              {COLUMNS.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.label}
                </option>
              ))}
            </Select>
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
            <div className="grid grid-cols-3 gap-2 mb-3">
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
            <Textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              rows={3}
              placeholder="O que aconteceu? Qual o próximo passo?"
              className="font-body"
            />
            <div className="mt-3 flex justify-end">
              <Button variant="primary" size="sm" onClick={submitInteraction} disabled={!note.trim()}>
                Adicionar
              </Button>
            </div>
          </section>

          <div className="divider-h" />

          <section>
            <p className="label-caps mb-4">Histórico</p>
            <InteractionTimeline items={interactions} />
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
