import { motion } from 'framer-motion';
import { Instagram, KanbanSquare, LineChart, TrendingUp, Users, FileText, Coins } from 'lucide-react';
import HomeGreeting from '../components/home/HomeGreeting';
import ToolShortcut from '../components/home/ToolShortcut';
import { useCRM } from '../hooks/useCRM';
import { useFunnelMetrics } from '../hooks/useFunnelMetrics';
import { brlCompact } from '../lib/format';

export default function Home() {
  const { leads } = useCRM();
  const metrics = useFunnelMetrics(leads);

  const novosSemana = leads.filter((l) => {
    const days = (Date.now() - new Date(l.createdAt).getTime()) / (1000 * 60 * 60 * 24);
    return days <= 7;
  }).length;

  const propostasAbertas = metrics.stages.find((s) => s.column === 'proposta-enviada')?.count ?? 0;

  return (
    <div className="px-8 py-10 space-y-10">
      <HomeGreeting />

      {/* KPIs gerais */}
      <motion.div
        className="grid grid-cols-2 lg:grid-cols-4 gap-4"
        initial="hidden"
        animate="visible"
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: 0.05, delayChildren: 0.15 } },
        }}
      >
        {[
          {
            icon: <TrendingUp size={14} />,
            label: 'Novos leads · 7d',
            value: String(novosSemana),
            hint: `${leads.length} leads no funil`,
          },
          {
            icon: <FileText size={14} />,
            label: 'Propostas em aberto',
            value: String(propostasAbertas),
            hint: 'Aguardando resposta',
          },
          {
            icon: <Users size={14} />,
            label: 'Projetos ativos',
            value: String(metrics.fechados),
            hint: 'Fechados em execução',
          },
          {
            icon: <Coins size={14} />,
            label: 'Ticket médio · fechados',
            value: metrics.ticketFechadoMedio > 0 ? brlCompact(metrics.ticketFechadoMedio) : '—',
            hint: 'Últimos 6 meses',
          },
        ].map((k, i) => (
          <motion.div
            key={i}
            variants={{
              hidden: { opacity: 0, y: 12 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.35 } },
            }}
          >
            <SoftKpi {...k} />
          </motion.div>
        ))}
      </motion.div>

      {/* Ferramentas */}
      <div>
        <div className="flex items-baseline justify-between mb-5">
          <div>
            <p className="label-caps text-accent">Ferramentas</p>
            <h2 className="font-display text-2xl mt-1">Onde vamos hoje?</h2>
          </div>
        </div>
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-4"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.08, delayChildren: 0.3 } },
          }}
        >
          {[
            {
              to: '/gerador',
              icon: Instagram,
              title: 'Instagram',
              description: 'Novo carrossel ou post com sua identidade e tom.',
              hint: 'Descreva o tema → receba pronto',
            },
            {
              to: '/crm',
              icon: KanbanSquare,
              title: 'CRM',
              description: 'Cada cliente no lugar certo do funil. Arraste, converse, feche.',
              hint: `${metrics.totalAtivos} leads ativos agora`,
            },
            {
              to: '/dashboard',
              icon: LineChart,
              title: 'Dashboard',
              description: 'Site, Google Meu Negócio e Ads em um só painel.',
              hint: 'Últimos 30 dias em foco',
            },
          ].map((s, i) => (
            <motion.div
              key={i}
              variants={{
                hidden: { opacity: 0, y: 14 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
              }}
            >
              <ToolShortcut {...s} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}

// KPI card simples pra Home (cantos vivos, radius do guide)
function SoftKpi({
  icon,
  label,
  value,
  hint,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  hint: string;
}) {
  return (
    <div className="bg-dark-800 border border-dark-border rounded-sm p-5 hover:border-accent/60 transition-colors duration-200 h-full">
      <div className="flex items-center gap-2 text-dark-text-mute">
        {icon}
        <span className="label-caps">{label}</span>
      </div>
      <p className="font-display text-3xl leading-none mt-4">{value}</p>
      <p className="text-[11px] text-dark-text-mute mt-3">{hint}</p>
    </div>
  );
}

