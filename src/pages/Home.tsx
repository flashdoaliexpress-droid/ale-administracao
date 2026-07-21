import { motion } from 'framer-motion';
import { Instagram, KanbanSquare, LineChart } from 'lucide-react';
import HomeGreeting from '../components/home/HomeGreeting';
import ToolShortcut from '../components/home/ToolShortcut';

export default function Home() {
  return (
    <div className="px-8 py-10 space-y-12">
      <HomeGreeting />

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
            visible: { transition: { staggerChildren: 0.08, delayChildren: 0.35 } },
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
              hint: 'Pipeline · Dashboard · Agenda',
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
