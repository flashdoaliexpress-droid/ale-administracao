export type ColumnId =
  | 'novo-lead'
  | 'contato-feito'
  | 'reuniao-marcada'
  | 'proposta-enviada'
  | 'fechado'
  | 'perdido';

export interface ColumnDef {
  id: ColumnId;
  label: string;
  hint?: string;
}

export const COLUMNS: ColumnDef[] = [
  { id: 'novo-lead', label: 'Novo Lead', hint: 'Entrou agora' },
  { id: 'contato-feito', label: 'Contato Feito', hint: 'Primeira conversa' },
  { id: 'reuniao-marcada', label: 'Reunião Marcada', hint: 'Agenda confirmada' },
  { id: 'proposta-enviada', label: 'Proposta Enviada', hint: 'Aguardando resposta' },
  { id: 'fechado', label: 'Fechado', hint: 'Projeto ganho' },
  { id: 'perdido', label: 'Perdido', hint: 'Não avançou' },
];

export type LeadOrigin = 'indicacao' | 'instagram' | 'gmn' | 'site' | 'ads';

export const ORIGIN_LABEL: Record<LeadOrigin, string> = {
  indicacao: 'Indicação',
  instagram: 'Instagram',
  gmn: 'Google Meu Negócio',
  site: 'Site',
  ads: 'Google Ads',
};

export type ProjectType = 'residencial' | 'comercial' | 'reforma' | 'consultoria';

export const PROJECT_TYPE_LABEL: Record<ProjectType, string> = {
  residencial: 'Residencial',
  comercial: 'Comercial',
  reforma: 'Reforma',
  consultoria: 'Consultoria',
};

export type InteractionKind = 'mensagem' | 'reuniao' | 'ligacao' | 'nota';

export const INTERACTION_LABEL: Record<InteractionKind, string> = {
  mensagem: 'Mensagem',
  reuniao: 'Reunião',
  ligacao: 'Ligação',
  nota: 'Nota',
};

export interface Interaction {
  id: string;
  leadId: string;
  kind: InteractionKind;
  note: string;
  at: string; // ISO
  /** true = realizada (reunião aconteceu); undefined = agendada/pendente */
  realizada?: boolean;
  /** marcada como no-show pelo usuário */
  noShow?: boolean;
}

export interface Lead {
  id: string;
  nome: string;
  telefone: string;
  email?: string;
  origem: LeadOrigin;
  tipoProjeto: ProjectType;
  ticketEstimado?: number;
  tags: string[];
  column: ColumnId;
  order: number;
  createdAt: string; // ISO
  movedAt: string; // ISO — última troca de coluna
  /** Próximo passo: data agendada + descrição curta */
  nextStepAt?: string; // ISO
  nextStepNote?: string;
  /** Sinal de "há mensagem/interação não lida" no card */
  unread?: boolean;
  /** Notas gerais (rich text simples) */
  notas?: string;
}

export interface CRMState {
  version: 1;
  leads: Lead[];
  interactions: Interaction[];
}
