import { Users, Target, TrendingUp, CalendarClock, MessageSquare, Phone, XCircle, AlertTriangle, Activity, Trophy, CheckCircle2, Inbox } from 'lucide-react';
import type { FunnelMetrics } from '../../hooks/useFunnelMetrics';
import { brlCompact } from '../../lib/format';

interface Props {
  metrics: FunnelMetrics;
}

// Dashboard interno do CRM (referência EVVO). Vive dentro da própria aba CRM,
// separado do Dashboard geral (que agrega site/ads/gmn).

export default function CRMDashboard({ metrics }: Props) {
  return (
    <div className="space-y-6">
      {/* Grid principal de KPIs */}
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3">
        <KpiCard
          icon={<Users size={14} />}
          label="Total de leads"
          value={String(metrics.totalLeads)}
          hint={`${metrics.novosNoPeriodo} novos no período`}
          accent="orange"
        />
        <KpiCard
          icon={<Target size={14} />}
          label="Meta de leads"
          value={`${metrics.novosNoPeriodo}/${metrics.metaLeadsPeriodo}`}
          hint={`${Math.round(metrics.metaProgresso * 100)}% da meta`}
          progress={metrics.metaProgresso}
          accent="green"
        />
        <KpiCard
          icon={<TrendingUp size={14} />}
          label="Leads em andamento"
          value={String(metrics.totalAtivos)}
          hint="Ainda não ganhos/perdidos"
          accent="orange"
        />
        <KpiCard
          icon={<CalendarClock size={14} />}
          label="Calls agendadas"
          value={String(metrics.callsAgendadas)}
          hint={`${metrics.callsHoje} hoje · ${metrics.callsAtrasadas} atrasadas`}
          accent="blue"
        />
        <KpiCard
          icon={<MessageSquare size={14} />}
          label="Conversas hoje"
          value={String(metrics.conversasHoje)}
          hint="Leads com atividade hoje"
          accent="orange"
        />
        <KpiCard
          icon={<Phone size={14} />}
          label="Calls realizadas"
          value={String(metrics.callsRealizadas)}
          hint={metrics.callsRealizadas === 0 ? '0% comparecimento' : `${Math.round((metrics.callsRealizadas / (metrics.callsRealizadas + metrics.noShow || 1)) * 100)}% comparecimento`}
          accent="green"
        />
        <KpiCard
          icon={<XCircle size={14} />}
          label="No-show"
          value={String(metrics.noShow)}
          hint="Calls marcadas como no-show"
          accent="red"
        />
        <KpiCard
          icon={<AlertTriangle size={14} />}
          label="Follow-ups pendentes"
          value={String(metrics.followUpsPendentes)}
          hint="Leads parados há mais de 7d"
          accent="amber"
        />
        <KpiCard
          icon={<Activity size={14} />}
          label="Taxa de atividade"
          value={`${Math.round(metrics.taxaAtividade * 100)}%`}
          hint="Leads com atividade registrada"
          accent="orange"
        />
        <KpiCard
          icon={<Trophy size={14} />}
          label="Conversão"
          value={`${Math.round(metrics.taxaFechamento * 100)}%`}
          hint={`${metrics.fechados} ganhos · ${metrics.perdidos} perdidos`}
          accent="green"
        />
        <KpiCard
          icon={<Inbox size={14} />}
          label="Não lidos"
          value={String(metrics.naoLidos)}
          hint="Precisam de resposta"
          accent="red"
        />
        {metrics.ticketFechadoMedio > 0 && (
          <KpiCard
            icon={<CheckCircle2 size={14} />}
            label="Ticket médio · fechados"
            value={brlCompact(metrics.ticketFechadoMedio)}
            hint={`${metrics.fechados} projetos fechados`}
            accent="orange"
          />
        )}
      </div>

      {/* Bloco Funil + Origem */}
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_320px] gap-4">
        {/* Funil */}
        <div className="bg-dark-800 border border-dark-border rounded-sm p-5">
          <div className="flex items-end justify-between mb-4">
            <div>
              <p className="label-caps">Funil</p>
              <p className="font-display text-lg mt-1">Quantidade de leads por etapa</p>
            </div>
            <p className="text-[11px] text-dark-text-mute">{metrics.totalLeads} leads</p>
          </div>
          <div className="space-y-2.5">
            {metrics.stages.map((s) => {
              const max = Math.max(...metrics.stages.map((x) => x.count), 1);
              const pct = (s.count / max) * 100;
              return (
                <div key={s.column} className="grid grid-cols-[140px_1fr_40px] items-center gap-3">
                  <span className="text-[12px] text-dark-text-dim flex items-center gap-2">
                    <span className={['w-2 h-2 rounded-full', stageColor(s.column)].join(' ')} />
                    {s.label}
                  </span>
                  <div className="h-2 bg-dark-700 rounded-sm overflow-hidden">
                    <div
                      className={['h-full rounded-sm transition-all duration-500', stageBg(s.column)].join(' ')}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <span className="text-[12px] text-right text-dark-text tabular-nums">{s.count}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Origem */}
        <div className="bg-dark-800 border border-dark-border rounded-sm p-5">
          <div className="mb-4">
            <p className="label-caps">Origem</p>
            <p className="font-display text-lg mt-1">Distribuição por canal</p>
          </div>
          {metrics.origins.length === 0 ? (
            <p className="text-xs text-dark-text-mute">Sem leads no período.</p>
          ) : (
            <div className="space-y-3">
              {metrics.origins.map((o) => (
                <div key={o.origin}>
                  <div className="flex items-center justify-between text-[12px]">
                    <span className="text-dark-text">{o.label}</span>
                    <span className="text-dark-text-mute tabular-nums">{o.count} · {Math.round(o.share * 100)}%</span>
                  </div>
                  <div className="mt-1.5 h-1.5 bg-dark-700 rounded-sm overflow-hidden">
                    <div className="h-full bg-accent" style={{ width: `${o.share * 100}%` }} />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Resumo operacional */}
      <div className="bg-dark-800 border border-dark-border rounded-sm p-5">
        <div className="mb-4">
          <p className="label-caps">Resumo operacional</p>
          <p className="font-display text-lg mt-1">Sinais pra atacar agora</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <SignalRow icon={<Inbox size={14} className="text-rose-400" />} label="Não lidos" value={metrics.naoLidos} />
          <SignalRow icon={<CalendarClock size={14} className="text-sky-400" />} label="Calls hoje" value={metrics.callsHoje} />
          <SignalRow icon={<AlertTriangle size={14} className="text-amber-400" />} label="Calls atrasadas" value={metrics.callsAtrasadas} />
          <SignalRow icon={<Trophy size={14} className="text-emerald-400" />} label="Ganhos no período" value={metrics.fechados} />
        </div>
      </div>
    </div>
  );
}

type Accent = 'orange' | 'green' | 'blue' | 'red' | 'amber';

function KpiCard({
  icon, label, value, hint, progress, accent = 'orange',
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  hint?: string;
  progress?: number;
  accent?: Accent;
}) {
  const iconBg = {
    orange: 'text-accent bg-accent/10',
    green: 'text-emerald-400 bg-emerald-500/10',
    blue: 'text-sky-400 bg-sky-500/10',
    red: 'text-rose-400 bg-rose-500/10',
    amber: 'text-amber-400 bg-amber-500/10',
  }[accent];

  return (
    <div className="bg-dark-800 border border-dark-border rounded-sm p-4 hover:border-accent/60 transition-colors duration-200">
      <div className="flex items-start justify-between">
        <p className="label-caps text-dark-text-mute">{label}</p>
        <span className={`inline-flex items-center justify-center w-7 h-7 rounded-sm ${iconBg}`}>
          {icon}
        </span>
      </div>
      <p className="font-display text-3xl leading-none mt-4 tabular-nums">{value}</p>
      {progress !== undefined && (
        <div className="mt-3 h-1 bg-dark-700 rounded-sm overflow-hidden">
          <div className="h-full bg-emerald-400 transition-all" style={{ width: `${progress * 100}%` }} />
        </div>
      )}
      {hint && <p className="text-[10px] text-dark-text-mute mt-3">{hint}</p>}
    </div>
  );
}

function SignalRow({ icon, label, value }: { icon: React.ReactNode; label: string; value: number }) {
  return (
    <div className="flex items-center gap-3 bg-dark-900 border border-dark-border rounded-sm px-3 py-3">
      {icon}
      <span className="text-[12px] text-dark-text-dim flex-1">{label}</span>
      <span className="font-display text-xl tabular-nums">{value}</span>
    </div>
  );
}

function stageColor(col: string): string {
  const map: Record<string, string> = {
    'novo-lead': 'bg-accent',
    'contato-feito': 'bg-sky-400',
    'reuniao-marcada': 'bg-violet-400',
    'proposta-enviada': 'bg-amber-400',
    'fechado': 'bg-emerald-400',
  };
  return map[col] ?? 'bg-dark-border';
}

function stageBg(col: string): string {
  const map: Record<string, string> = {
    'novo-lead': 'bg-accent',
    'contato-feito': 'bg-sky-400/70',
    'reuniao-marcada': 'bg-violet-400/70',
    'proposta-enviada': 'bg-amber-400/70',
    'fechado': 'bg-emerald-400/70',
  };
  return map[col] ?? 'bg-dark-border';
}
