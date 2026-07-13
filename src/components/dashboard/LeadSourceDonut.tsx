import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from 'recharts';
import type { LeadSourceSlice } from '../../types/dashboard';

interface Props {
  data: LeadSourceSlice[];
}

export default function LeadSourceDonut({ data }: Props) {
  const total = data.reduce((s, x) => s + x.value, 0);

  return (
    <div className="bg-dark-800 border border-dark-border rounded-sm p-6 h-full flex flex-col">
      <div className="mb-4">
        <p className="label-caps text-dark-text-dim">Origem dos leads</p>
        <p className="font-display text-2xl mt-2">De onde vêm</p>
        <p className="text-[11px] text-dark-text-mute mt-1">Últimos 30 dias</p>
      </div>

      <div className="relative flex-1 min-h-[180px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={90}
              stroke="#0E1116"
              strokeWidth={3}
            >
              {data.map((s) => (
                <Cell key={s.name} fill={s.color} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                background: '#0E1116',
                border: '1px solid #2A303A',
                borderRadius: 4,
                fontSize: 12,
              }}
              itemStyle={{ color: '#FAFAF7' }}
              formatter={(v: number, n: string) => [`${v} leads`, n]}
            />
          </PieChart>
        </ResponsiveContainer>
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="text-center">
            <p className="font-display text-3xl">{total}</p>
            <p className="label-caps text-[10px] text-dark-text-mute mt-1">Total</p>
          </div>
        </div>
      </div>

      <div className="mt-4 space-y-1.5">
        {data.map((s) => (
          <div key={s.name} className="flex items-center justify-between text-xs">
            <span className="inline-flex items-center gap-2 text-dark-text-dim">
              <span className="w-2 h-2 rounded-full" style={{ background: s.color }} />
              {s.name}
            </span>
            <span className="text-dark-text tabular-nums">
              {s.value} <span className="text-dark-text-mute">·  {Math.round((s.value / total) * 100)}%</span>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
