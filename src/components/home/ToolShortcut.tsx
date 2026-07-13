import { Link } from 'react-router-dom';
import { ArrowUpRight, LucideIcon } from 'lucide-react';
import { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface Props {
  to: string;
  icon: LucideIcon;
  title: string;
  description: string;
  hint: ReactNode;
}

export default function ToolShortcut({ to, icon: Icon, title, description, hint }: Props) {
  return (
    <motion.div
      whileHover={{ y: -3 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
    >
      <Link
        to={to}
        className="relative block bg-dark-800 border border-dark-border p-6 rounded-sm overflow-hidden group hover:border-accent transition-colors duration-200"
      >
        {/* Accent flare */}
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-accent/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        <div className="relative flex items-start justify-between">
          <div className="w-11 h-11 border border-dark-border group-hover:border-accent group-hover:text-accent transition-colors flex items-center justify-center rounded-sm">
            <Icon size={18} strokeWidth={1.75} />
          </div>
          <ArrowUpRight
            size={16}
            className="text-dark-text-mute group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200"
          />
        </div>

        <div className="relative mt-8">
          <p className="label-caps text-dark-text-mute">Ferramenta</p>
          <h3 className="font-display text-2xl mt-2 leading-tight">{title}</h3>
          <p className="text-sm text-dark-text-dim mt-3 leading-relaxed">{description}</p>
        </div>

        <div className="relative divider-h my-5" />

        <p className="relative text-[11px] text-dark-text-mute uppercase tracking-widest">{hint}</p>
      </Link>
    </motion.div>
  );
}
