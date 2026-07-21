import { motion } from 'framer-motion';
import { Info } from 'lucide-react';
import DashKpiCard from '../components/dashboard/DashKpiCard';
import TrafficLineChart from '../components/dashboard/TrafficLineChart';
import LeadSourceDonut from '../components/dashboard/LeadSourceDonut';
import CampaignsTable from '../components/dashboard/CampaignsTable';
import UpcomingEvents from '../components/dashboard/UpcomingEvents';
import {
  KPI_SEED,
  TRAFFIC_SEED,
  LEAD_SOURCES_SEED,
  CAMPAIGNS_SEED,
  EVENTS_SEED,
} from '../data/seed-dashboard';

export default function Dashboard() {
  const kpis = [
    { label: 'Visitas · site', value: KPI_SEED.visitas.value.toLocaleString('pt-BR'), delta: KPI_SEED.visitas.delta, hint: KPI_SEED.visitas.hint },
    { label: 'Conversões', value: KPI_SEED.conversoes.value.toString(), delta: KPI_SEED.conversoes.delta, hint: KPI_SEED.conversoes.hint, accent: true },
    { label: 'Impressões · Ads', value: KPI_SEED.impressoes.value.toLocaleString('pt-BR'), delta: KPI_SEED.impressoes.delta, hint: KPI_SEED.impressoes.hint },
    { label: 'Custo por lead', value: `R$ ${KPI_SEED.cpl.value}`, delta: KPI_SEED.cpl.delta, hint: KPI_SEED.cpl.hint },
  ];

  return (
    <div className="px-8 py-8 space-y-6">
      <header className="flex items-end justify-between gap-4 flex-wrap">
        <div>
          <p className="label-caps text-accent">Dashboard</p>
          <h1 className="font-display text-4xl mt-1">Ecossistema digital</h1>
          <p className="text-sm text-dark-text-dim mt-2 max-w-xl">
            Site, Google Meu Negócio e Google Ads em um único painel. Comparativo mensal em cada card.
          </p>
        </div>
        <div className="flex items-center gap-2 text-[11px] tracking-widest uppercase text-dark-text-dim border border-dark-border rounded-sm px-3 py-2">
          <span className="w-1.5 h-1.5 bg-accent rounded-full animate-pulse" />
          Últimos 30 dias
        </div>
      </header>

      {/* KPIs */}
      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4"
        initial="hidden"
        animate="visible"
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: 0.06 } },
        }}
      >
        {kpis.map((k, i) => (
          <motion.div
            key={i}
            variants={{
              hidden: { opacity: 0, y: 12 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.35 } },
            }}
          >
            <DashKpiCard {...k} />
          </motion.div>
        ))}
      </motion.div>

      {/* Row 1 — traffic + donut */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <div className="xl:col-span-2">
          <TrafficLineChart data={TRAFFIC_SEED} />
        </div>
        <div>
          <LeadSourceDonut data={LEAD_SOURCES_SEED} />
        </div>
      </div>

      {/* Row 2 — table + events */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <div className="xl:col-span-2 space-y-2">
          <p className="flex items-center gap-2 text-[11px] text-dark-text-mute">
            <Info size={11} />
            Dados demo — conecte Google Ads pra números reais.
          </p>
          <CampaignsTable data={CAMPAIGNS_SEED} />
        </div>
        <div>
          <UpcomingEvents events={EVENTS_SEED} />
        </div>
      </div>
    </div>
  );
}
