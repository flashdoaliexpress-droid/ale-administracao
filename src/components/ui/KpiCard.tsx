import { ReactNode } from 'react';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';

interface Props {
  label: string;
  value: ReactNode;
  hint?: string;
  delta?: number;
  variant?: 'sharp' | 'rounded';
  accent?: boolean;
}

export default function KpiCard({
  label,
  value,
  hint,
  delta,
  variant = 'sharp',
  accent = false,
}: Props) {
  const rounded = variant === 'rounded' ? 'rounded-card' : 'rounded-sm';
  const border = accent ? 'border-accent/40' : 'border-dark-border';
  const bg = variant === 'rounded' ? 'bg-dark-800' : 'bg-dark-800';

  const deltaUp = delta !== undefined && delta >= 0;

  return (
    <div
      className={`${bg} ${rounded} ${border} border p-5 flex flex-col justify-between gap-4 transition-colors duration-200 hover:border-accent/60 group`}
    >
      <div className="flex items-start justify-between">
        <p className="label-caps text-dark-text-dim">{label}</p>
        {delta !== undefined && (
          <span
            className={`inline-flex items-center gap-1 text-[11px] font-medium tracking-wide ${
              deltaUp ? 'text-emerald-400' : 'text-rose-400'
            }`}
          >
            {deltaUp ? (
              <ArrowUpRight size={13} strokeWidth={2} />
            ) : (
              <ArrowDownRight size={13} strokeWidth={2} />
            )}
            {deltaUp ? '+' : ''}
            {delta}%
          </span>
        )}
      </div>
      <div>
        <p className="font-display text-3xl leading-none tracking-tight">{value}</p>
        {hint && <p className="text-xs text-dark-text-mute mt-2">{hint}</p>}
      </div>
    </div>
  );
}
