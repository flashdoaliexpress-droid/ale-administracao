import { useMemo, useState } from 'react';
import { useCRM } from '../hooks/useCRM';
import { useFunnelMetrics } from '../hooks/useFunnelMetrics';
import KanbanBoard from '../components/crm/KanbanBoard';
import FunnelMetricsView from '../components/crm/FunnelMetrics';
import FilterBar from '../components/crm/FilterBar';
import LeadDetailModal from '../components/crm/LeadDetailModal';
import LeadFormModal from '../components/crm/LeadFormModal';
import type { Lead, LeadOrigin, ProjectType, ColumnId } from '../types/crm';

export default function CRM() {
  const {
    leads,
    createLead,
    moveLead,
    addInteraction,
    interactionsFor,
    deleteLead,
    resetSeed,
  } = useCRM();

  const [search, setSearch] = useState('');
  const [origem, setOrigem] = useState<LeadOrigin | 'todas'>('todas');
  const [tipo, setTipo] = useState<ProjectType | 'todos'>('todos');
  const [openLead, setOpenLead] = useState<Lead | null>(null);
  const [newLeadOpen, setNewLeadOpen] = useState(false);

  const filteredLeads = useMemo(() => {
    const q = search.trim().toLowerCase();
    return leads.filter((l) => {
      if (origem !== 'todas' && l.origem !== origem) return false;
      if (tipo !== 'todos' && l.tipoProjeto !== tipo) return false;
      if (!q) return true;
      const hay = [
        l.nome,
        l.telefone,
        l.email ?? '',
        ...l.tags,
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }, [leads, search, origem, tipo]);

  const filteredByColumn = useMemo(() => {
    const map = new Map<ColumnId, Lead[]>();
    for (const l of filteredLeads) {
      if (!map.has(l.column)) map.set(l.column, []);
      map.get(l.column)!.push(l);
    }
    for (const arr of map.values()) arr.sort((a, b) => a.order - b.order);
    return map;
  }, [filteredLeads]);

  const metrics = useFunnelMetrics(filteredLeads);

  const currentLead = openLead
    ? leads.find((l) => l.id === openLead.id) ?? null
    : null;

  return (
    <div className="px-8 py-8 space-y-6">
      <header className="flex items-end justify-between gap-4 flex-wrap">
        <div>
          <p className="label-caps text-accent">CRM</p>
          <h1 className="font-display text-4xl mt-1">Funil de clientes</h1>
          <p className="text-sm text-dark-text-dim mt-2 max-w-xl">
            Arraste os cards entre as colunas conforme o cliente avança. Cada movimento é salvo automaticamente.
          </p>
        </div>
        <button
          onClick={() => {
            if (window.confirm('Restaurar dados de exemplo? Isso vai apagar seus leads atuais.')) {
              resetSeed();
            }
          }}
          className="text-[11px] text-dark-text-mute hover:text-dark-text-dim tracking-wide uppercase"
        >
          restaurar exemplos
        </button>
      </header>

      <FunnelMetricsView metrics={metrics} />

      <FilterBar
        search={search}
        origem={origem}
        tipo={tipo}
        onSearch={setSearch}
        onOrigem={setOrigem}
        onTipo={setTipo}
        onNewLead={() => setNewLeadOpen(true)}
      />

      <KanbanBoard
        leadsByColumn={filteredByColumn}
        onMove={moveLead}
        onOpenLead={setOpenLead}
      />

      <LeadDetailModal
        lead={currentLead}
        interactions={currentLead ? interactionsFor(currentLead.id) : []}
        onClose={() => setOpenLead(null)}
        onAddInteraction={addInteraction}
        onMove={(id, col) => moveLead(id, col)}
        onDelete={deleteLead}
      />

      <LeadFormModal
        open={newLeadOpen}
        onClose={() => setNewLeadOpen(false)}
        onCreate={(data) =>
          createLead({
            ...data,
            tags: data.tags,
          })
        }
      />
    </div>
  );
}
