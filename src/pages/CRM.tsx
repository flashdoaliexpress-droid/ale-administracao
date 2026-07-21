import { useMemo, useState } from 'react';
import { KanbanSquare, PieChart, CalendarClock } from 'lucide-react';
import { useCRM } from '../hooks/useCRM';
import { useFunnelMetrics, type Period } from '../hooks/useFunnelMetrics';
import KanbanBoard from '../components/crm/KanbanBoard';
import FilterBar from '../components/crm/FilterBar';
import PeriodFilter from '../components/crm/PeriodFilter';
import CRMDashboard from '../components/crm/CRMDashboard';
import CRMAgenda from '../components/crm/CRMAgenda';
import LeadDetailModal from '../components/crm/LeadDetailModal';
import LeadFormModal from '../components/crm/LeadFormModal';
import type { Lead, LeadOrigin, ProjectType, ColumnId } from '../types/crm';

type Tab = 'pipeline' | 'dashboard' | 'agenda';

export default function CRM() {
  const {
    leads,
    interactions,
    createLead,
    updateLead,
    moveLead,
    addInteraction,
    updateInteraction,
    interactionsFor,
    deleteLead,
  } = useCRM();

  const [tab, setTab] = useState<Tab>('pipeline');
  const [period, setPeriod] = useState<Period>('30d');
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
      const hay = [l.nome, l.telefone, l.email ?? '', ...l.tags].join(' ').toLowerCase();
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

  const metrics = useFunnelMetrics(leads, interactions, { period });

  const currentLead = openLead ? leads.find((l) => l.id === openLead.id) ?? null : null;

  return (
    <div className="px-8 py-8 space-y-6">
      <header className="flex items-end justify-between gap-4 flex-wrap">
        <div>
          <p className="label-caps text-accent">CRM</p>
          <h1 className="font-display text-4xl mt-1">Funil de clientes</h1>
          <p className="text-sm text-dark-text-dim mt-2 max-w-xl">
            Pipeline, indicadores e agenda — tudo em uma aba.
          </p>
        </div>
        <PeriodFilter
          period={period}
          onChange={setPeriod}
          count={`${leads.length} leads · ${period === 'tudo' ? 'todos' : period}`}
        />
      </header>

      {/* Tabs internas */}
      <div className="flex items-center gap-1 border-b border-dark-border">
        <TabButton active={tab === 'pipeline'} onClick={() => setTab('pipeline')} icon={<KanbanSquare size={13} />}>
          Pipeline
        </TabButton>
        <TabButton active={tab === 'dashboard'} onClick={() => setTab('dashboard')} icon={<PieChart size={13} />}>
          Dashboard
        </TabButton>
        <TabButton active={tab === 'agenda'} onClick={() => setTab('agenda')} icon={<CalendarClock size={13} />}>
          Agenda
          {(metrics.callsAgendadas + metrics.followUpsPendentes + metrics.callsAtrasadas) > 0 && (
            <span className="ml-1.5 text-[10px] bg-accent text-dark-950 px-1.5 py-0.5 rounded-full">
              {metrics.callsAgendadas + metrics.followUpsPendentes + metrics.callsAtrasadas}
            </span>
          )}
        </TabButton>
      </div>

      {tab === 'pipeline' && (
        <>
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
            interactions={interactions}
            onMove={moveLead}
            onOpenLead={setOpenLead}
          />
        </>
      )}

      {tab === 'dashboard' && <CRMDashboard metrics={metrics} />}

      {tab === 'agenda' && (
        <CRMAgenda leads={leads} interactions={interactions} onOpenLead={setOpenLead} />
      )}

      <LeadDetailModal
        lead={currentLead}
        interactions={currentLead ? interactionsFor(currentLead.id) : []}
        onClose={() => setOpenLead(null)}
        onAddInteraction={addInteraction}
        onUpdateInteraction={updateInteraction}
        onMove={(id, col) => moveLead(id, col)}
        onUpdateLead={updateLead}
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

function TabButton({
  active, onClick, icon, children,
}: {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={[
        'flex items-center gap-2 px-4 py-2.5 text-sm transition-colors relative -mb-px border-b-2',
        active
          ? 'text-accent border-accent'
          : 'text-dark-text-dim border-transparent hover:text-dark-text',
      ].join(' ')}
    >
      {icon}
      <span className="text-[13px]">{children}</span>
    </button>
  );
}
