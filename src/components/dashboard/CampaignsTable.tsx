import type { Campaign } from '../../types/dashboard';
import { brl } from '../../lib/format';

interface Props {
  data: Campaign[];
}

const STATUS_TONE: Record<Campaign['status'], string> = {
  ativa: 'text-emerald-400 bg-emerald-500/10',
  pausada: 'text-dark-text-dim bg-dark-700',
  revisão: 'text-accent bg-accent/10',
};

export default function CampaignsTable({ data }: Props) {
  return (
    <div className="bg-dark-800 border border-dark-border rounded-sm p-6 h-full">
      <div className="flex items-start justify-between mb-5">
        <div>
          <p className="label-caps text-dark-text-dim">Google Ads</p>
          <p className="font-display text-2xl mt-2">Top campanhas</p>
          <p className="text-[11px] text-dark-text-mute mt-1">Ordenadas por cliques · últimos 30 dias</p>
        </div>
      </div>
      <div className="overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left label-caps text-dark-text-mute">
              <th className="pb-3 font-medium">Campanha</th>
              <th className="pb-3 font-medium text-right">Cliques</th>
              <th className="pb-3 font-medium text-right">CTR</th>
              <th className="pb-3 font-medium text-right">Custo</th>
              <th className="pb-3 font-medium text-right">Status</th>
            </tr>
          </thead>
          <tbody>
            {data.map((c, i) => (
              <tr
                key={c.id}
                className="border-t border-dark-border/60 hover:bg-dark-700/40 transition-colors"
              >
                <td className="py-3 pr-4 text-dark-text flex items-center gap-3">
                  <span className="text-[11px] text-dark-text-mute tabular-nums w-4">
                    {i + 1}
                  </span>
                  {c.nome}
                </td>
                <td className="py-3 text-right tabular-nums">{c.clicks.toLocaleString('pt-BR')}</td>
                <td className="py-3 text-right tabular-nums text-dark-text-dim">{c.ctr.toFixed(1)}%</td>
                <td className="py-3 text-right tabular-nums">{brl(c.cost)}</td>
                <td className="py-3 text-right">
                  <span
                    className={`inline-flex items-center px-2 py-0.5 rounded-pill text-[10px] tracking-widest uppercase font-medium ${STATUS_TONE[c.status]}`}
                  >
                    {c.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
