import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import type { TrafficPoint } from '../../types/dashboard';

interface Props {
  data: TrafficPoint[];
}

export default function TrafficLineChart({ data }: Props) {
  return (
    <div className="bg-dark-800 border border-dark-border rounded-sm p-6 h-full flex flex-col">
      <div className="flex items-start justify-between mb-6">
        <div>
          <p className="label-caps text-dark-text-dim">Tráfego do site</p>
          <p className="font-display text-2xl mt-2">Dinâmica de visitas</p>
          <p className="text-[11px] text-dark-text-mute mt-1">Últimos 30 dias · visitas e conversões</p>
        </div>
        <div className="flex items-center gap-4 text-[11px] text-dark-text-dim">
          <span className="inline-flex items-center gap-1.5"><span className="w-2 h-2 bg-accent rounded-full" /> Visitas</span>
          <span className="inline-flex items-center gap-1.5"><span className="w-2 h-2 bg-emerald-400 rounded-full" /> Conversões</span>
        </div>
      </div>
      <div className="flex-1 min-h-[280px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 12, left: -18, bottom: 0 }}>
            <defs>
              <linearGradient id="gradAccent" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#F8A71A" stopOpacity={0.35} />
                <stop offset="100%" stopColor="#F8A71A" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="gradEmerald" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#34d399" stopOpacity={0.25} />
                <stop offset="100%" stopColor="#34d399" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="#2A303A" strokeDasharray="3 6" vertical={false} />
            <XAxis
              dataKey="date"
              stroke="#5E6268"
              tick={{ fill: '#5E6268', fontSize: 10 }}
              axisLine={false}
              tickLine={false}
              interval={4}
            />
            <YAxis
              stroke="#5E6268"
              tick={{ fill: '#5E6268', fontSize: 10 }}
              axisLine={false}
              tickLine={false}
              width={40}
            />
            <Tooltip
              contentStyle={{
                background: '#0E1116',
                border: '1px solid #2A303A',
                borderRadius: 4,
                fontSize: 12,
              }}
              labelStyle={{ color: '#8A8E93', fontSize: 11, letterSpacing: '0.05em', textTransform: 'uppercase' }}
              itemStyle={{ color: '#FAFAF7' }}
            />
            <Area
              type="monotone"
              dataKey="visits"
              stroke="#F8A71A"
              strokeWidth={2}
              fill="url(#gradAccent)"
              activeDot={{ r: 4, fill: '#F8A71A', stroke: '#0E1116', strokeWidth: 2 }}
              name="Visitas"
            />
            <Area
              type="monotone"
              dataKey="conversions"
              stroke="#34d399"
              strokeWidth={2}
              fill="url(#gradEmerald)"
              activeDot={{ r: 3, fill: '#34d399', stroke: '#0E1116', strokeWidth: 2 }}
              name="Conversões"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
