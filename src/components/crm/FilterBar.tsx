import { Search, Plus } from 'lucide-react';
import type { LeadOrigin, ProjectType } from '../../types/crm';
import { ORIGIN_LABEL, PROJECT_TYPE_LABEL } from '../../types/crm';
import Button from '../ui/Button';

interface Props {
  search: string;
  origem: LeadOrigin | 'todas';
  tipo: ProjectType | 'todos';
  onSearch: (v: string) => void;
  onOrigem: (v: LeadOrigin | 'todas') => void;
  onTipo: (v: ProjectType | 'todos') => void;
  onNewLead: () => void;
}

export default function FilterBar({
  search,
  origem,
  tipo,
  onSearch,
  onOrigem,
  onTipo,
  onNewLead,
}: Props) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <div className="relative flex-1 min-w-[240px]">
        <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-dark-text-mute" />
        <input
          type="text"
          placeholder="Buscar por nome, telefone ou tag..."
          value={search}
          onChange={(e) => onSearch(e.target.value)}
          className="w-full bg-dark-800 border border-dark-border pl-9 pr-3 py-2 text-sm text-dark-text placeholder:text-dark-text-mute rounded-sm outline-none transition-colors focus:border-accent"
        />
      </div>

      <select
        value={origem}
        onChange={(e) => onOrigem(e.target.value as LeadOrigin | 'todas')}
        className="bg-dark-800 border border-dark-border px-3 py-2 text-sm text-dark-text rounded-sm outline-none transition-colors focus:border-accent"
      >
        <option value="todas">Todas origens</option>
        {(Object.keys(ORIGIN_LABEL) as LeadOrigin[]).map((o) => (
          <option key={o} value={o}>
            {ORIGIN_LABEL[o]}
          </option>
        ))}
      </select>

      <select
        value={tipo}
        onChange={(e) => onTipo(e.target.value as ProjectType | 'todos')}
        className="bg-dark-800 border border-dark-border px-3 py-2 text-sm text-dark-text rounded-sm outline-none transition-colors focus:border-accent"
      >
        <option value="todos">Todos tipos</option>
        {(Object.keys(PROJECT_TYPE_LABEL) as ProjectType[]).map((t) => (
          <option key={t} value={t}>
            {PROJECT_TYPE_LABEL[t]}
          </option>
        ))}
      </select>

      <Button variant="accent" size="sm" onClick={onNewLead}>
        <Plus size={13} /> Novo lead
      </Button>
    </div>
  );
}
