import { useState } from 'react';
import type { LeadOrigin, ProjectType, ColumnId } from '../../types/crm';
import { ORIGIN_LABEL, PROJECT_TYPE_LABEL, COLUMNS } from '../../types/crm';
import Modal from '../ui/Modal';
import Input from '../ui/Input';
import Select from '../ui/Select';
import Button from '../ui/Button';

interface Props {
  open: boolean;
  onClose: () => void;
  onCreate: (data: {
    nome: string;
    telefone: string;
    email?: string;
    origem: LeadOrigin;
    tipoProjeto: ProjectType;
    ticketEstimado?: number;
    tags: string[];
    column: ColumnId;
  }) => void;
}

export default function LeadFormModal({ open, onClose, onCreate }: Props) {
  const [nome, setNome] = useState('');
  const [telefone, setTelefone] = useState('');
  const [email, setEmail] = useState('');
  const [origem, setOrigem] = useState<LeadOrigin>('instagram');
  const [tipoProjeto, setTipoProjeto] = useState<ProjectType>('residencial');
  const [ticket, setTicket] = useState('');
  const [tags, setTags] = useState('');
  const [column, setColumn] = useState<ColumnId>('novo-lead');
  const [error, setError] = useState<string | null>(null);

  const reset = () => {
    setNome('');
    setTelefone('');
    setEmail('');
    setOrigem('instagram');
    setTipoProjeto('residencial');
    setTicket('');
    setTags('');
    setColumn('novo-lead');
    setError(null);
  };

  const submit = () => {
    if (!nome.trim()) return setError('Nome é obrigatório.');
    const phoneDigits = telefone.replace(/\D/g, '');
    if (phoneDigits.length < 10) return setError('Telefone precisa ter ao menos 10 dígitos.');

    onCreate({
      nome: nome.trim(),
      telefone: phoneDigits.length === 11 || phoneDigits.length === 10 ? `55${phoneDigits}` : phoneDigits,
      email: email.trim() || undefined,
      origem,
      tipoProjeto,
      ticketEstimado: ticket ? Number(ticket.replace(/\D/g, '')) || undefined : undefined,
      tags: tags.split(',').map((t) => t.trim()).filter(Boolean),
      column,
    });

    reset();
    onClose();
  };

  return (
    <Modal
      open={open}
      onClose={() => {
        reset();
        onClose();
      }}
      eyebrow="Novo"
      title="Adicionar lead"
      width="md"
    >
      <div className="space-y-4">
        <Input label="Nome" value={nome} onChange={(e) => setNome(e.target.value)} placeholder="Ex: Marina Zanetti" />
        <div className="grid grid-cols-2 gap-3">
          <Input
            label="Telefone / WhatsApp"
            value={telefone}
            onChange={(e) => setTelefone(e.target.value)}
            placeholder="(22) 99999-9999"
          />
          <Input label="Email (opcional)" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="cliente@email.com" />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <Select label="Origem" value={origem} onChange={(e) => setOrigem(e.target.value as LeadOrigin)}>
            {(Object.keys(ORIGIN_LABEL) as LeadOrigin[]).map((o) => (
              <option key={o} value={o}>
                {ORIGIN_LABEL[o]}
              </option>
            ))}
          </Select>
          <Select
            label="Tipo de projeto"
            value={tipoProjeto}
            onChange={(e) => setTipoProjeto(e.target.value as ProjectType)}
          >
            {(Object.keys(PROJECT_TYPE_LABEL) as ProjectType[]).map((t) => (
              <option key={t} value={t}>
                {PROJECT_TYPE_LABEL[t]}
              </option>
            ))}
          </Select>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <Input label="Ticket estimado (R$)" value={ticket} onChange={(e) => setTicket(e.target.value)} placeholder="85000" />
          <Select label="Estágio inicial" value={column} onChange={(e) => setColumn(e.target.value as ColumnId)}>
            {COLUMNS.map((c) => (
              <option key={c.id} value={c.id}>
                {c.label}
              </option>
            ))}
          </Select>
        </div>

        <Input
          label="Tags (separadas por vírgula)"
          value={tags}
          onChange={(e) => setTags(e.target.value)}
          placeholder="alto padrão, apto, urgente"
        />

        {error && <p className="text-xs text-rose-400">{error}</p>}

        <div className="flex justify-end gap-2 pt-2">
          <Button
            variant="ghost"
            onClick={() => {
              reset();
              onClose();
            }}
          >
            Cancelar
          </Button>
          <Button variant="accent" onClick={submit}>
            Adicionar lead
          </Button>
        </div>
      </div>
    </Modal>
  );
}
