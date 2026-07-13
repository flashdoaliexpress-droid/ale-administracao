import { ArrowUpRight, ArrowDownRight } from 'lucide-react';

interface Props {
  label: string;
  value: string;
  delta: number;
  hint?: string;
  accent?: boolean;
}

export default function DashKpiCard({ label, value, delta, hint, accent }: Props) {
  const up = delta >= 0;
  return (
    <div
      className={[
        'bg-dark-800 border rounded-sm p-5 transition-all duration-200',
        accent ? 'border-accent/40 shadow-accent-glow' : 'border-dark-border',
        'hover:border-accent/60 hover:-translate-y-0.5',
      ].join(' ')}
    >
      <div className="flex items-center justify-between mb-4">
        <p className="label-caps text-dark-text-dim">{label}</p>
        <span
          className={`inline-flex items-center gap-0.5 text-[11px] font-semibold tracking-wide px-2 py-0.5 rounded-pill ${
            up ? 'text-emerald-400 bg-emerald-500/10' : 'text-rose-400 bg-rose-500/10'
          }`}
        >
          {up ? <ArrowUpRight size={12} strokeWidth={2.5} /> : <ArrowDownRight size={12} strokeWidth={2.5} />}
          {up ? '+' : ''}
          {delta}%
        </span>
      </div>
      <p className="font-display text-3xl leading-none tracking-tight">{value}</p>
      {hint && <p className="text-[11px] text-dark-text-mute mt-3">{hint}</p>}
    </div>
  );
}
