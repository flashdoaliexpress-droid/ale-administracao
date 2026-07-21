import type { Period } from '../../hooks/useFunnelMetrics';

interface Props {
  period: Period;
  onChange: (p: Period) => void;
  count?: string;
}

const OPTIONS: { id: Period; label: string }[] = [
  { id: 'hoje', label: 'Hoje' },
  { id: '7d', label: '7d' },
  { id: '30d', label: '30d' },
  { id: 'tudo', label: 'Tudo' },
];

export default function PeriodFilter({ period, onChange, count }: Props) {
  return (
    <div className="flex items-center gap-2">
      {count && <span className="text-[11px] text-dark-text-mute mr-2">{count}</span>}
      <div className="inline-flex bg-dark-800 border border-dark-border rounded-sm p-0.5">
        {OPTIONS.map((opt) => (
          <button
            key={opt.id}
            onClick={() => onChange(opt.id)}
            className={[
              'text-[11px] tracking-widest uppercase px-3 py-1.5 rounded-sm transition-colors',
              period === opt.id
                ? 'bg-accent text-dark-950 font-medium'
                : 'text-dark-text-dim hover:text-dark-text',
            ].join(' ')}
          >
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  );
}
