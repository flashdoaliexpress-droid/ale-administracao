import { ArrowRight, Users, Flame, CheckCircle2, XCircle } from 'lucide-react';
import type { FunnelMetrics } from '../../hooks/useFunnelMetrics';
import { brlCompact } from '../../lib/format';

interface Props {
  metrics: FunnelMetrics;
}

export default function FunnelMetricsView({ metrics }: Props) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-3">
      <StatCard
        icon={<Users size={14} />}
        label="Total de leads"
        value={String(metrics.totalLeads)}
        hint={`${metrics.totalAtivos} ativos no funil`}
      />
      <StatCard
        icon={<Flame size={14} />}
        label="Em negociação"
        value={String(metrics.stages.filter((s) => s.column !== 'novo-lead' && s.column !== 'fechado').reduce((s, x) => s + x.count, 0))}
        hint="Contato → Proposta"
      />
      <StatCard
        icon={<CheckCircle2 size={14} />}
        label="Fechados"
        value={String(metrics.fechados)}
        hint={metrics.ticketFechadoMedio > 0 ? `Ticket médio ${brlCompact(metrics.ticketFechadoMedio)}` : ''}
        tone="accent"
      />
      <StatCard
        icon={<XCircle size={14} />}
        label="Perdidos"
        value={String(metrics.perdidos)}
        hint=""
        tone="dim"
      />
      <StatCard
        icon={<ArrowRight size={14} />}
        label="Taxa de fechamento"
        value={`${Math.round(metrics.taxaFechamento * 100)}%`}
        hint="Fechados / (Fechados + Perdidos)"
        tone="accent"
      />
    </div>
  );
}

function StatCard({
  icon,
  label,
  value,
  hint,
  tone = 'default',
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  hint: string;
  tone?: 'default' | 'accent' | 'dim';
}) {
  const border = tone === 'accent' ? 'border-accent/40' : 'border-dark-border';
  const valueClr = tone === 'accent' ? 'text-accent' : tone === 'dim' ? 'text-dark-text-dim' : 'text-dark-text';
  return (
    <div className={`bg-dark-800 border ${border} rounded-sm p-4 transition-colors duration-200 hover:border-accent/60`}>
      <div className="flex items-center gap-2 text-dark-text-mute">
        {icon}
        <span className="label-caps">{label}</span>
      </div>
      <p className={`font-display text-3xl leading-none mt-3 ${valueClr}`}>{value}</p>
      {hint && <p className="text-[11px] text-dark-text-mute mt-2">{hint}</p>}
    </div>
  );
}
