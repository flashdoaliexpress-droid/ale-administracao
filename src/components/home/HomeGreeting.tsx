import { motion } from 'framer-motion';

function saudacao() {
  const h = new Date().getHours();
  if (h < 12) return 'Bom dia';
  if (h < 18) return 'Boa tarde';
  return 'Boa noite';
}

function hojeExtenso() {
  return new Date().toLocaleDateString('pt-BR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });
}

export default function HomeGreeting() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 0.61, 0.36, 1] }}
    >
      <p className="label-caps text-accent">{hojeExtenso()}</p>
      <h1 className="font-display text-5xl leading-[1.05] mt-3">
        {saudacao()}, Alessandra.
      </h1>
      <p className="text-dark-text-dim mt-4 max-w-lg text-[15px] leading-relaxed">
        Um panorama rápido do escritório, e o atalho pras ferramentas do dia.
      </p>
    </motion.div>
  );
}
