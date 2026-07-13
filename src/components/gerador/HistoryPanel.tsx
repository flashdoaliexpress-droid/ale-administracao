import { Trash2, Clock } from 'lucide-react';
import { motion } from 'framer-motion';
import type { HistoryEntry } from '../../hooks/useCarouselHistory';
import type { PostTipo } from '../../types/carousel';
import { TIPO_LABEL } from '../../types/carousel';
import { dateRelative } from '../../lib/format';
import Slide from './Slide';

interface Props {
  entries: HistoryEntry[];
  activeId?: string | null;
  onPick: (entry: HistoryEntry) => void;
  onRemove: (id: string) => void;
  onClear: () => void;
  onRestoreSeed: () => void;
}

const TIPO_TONE: Record<PostTipo, string> = {
  educativo: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/25',
  provocacao: 'text-accent bg-accent/10 border-accent/25',
  portfolio: 'text-sky-400 bg-sky-500/10 border-sky-500/25',
};

export default function HistoryPanel({ entries, activeId, onPick, onRemove, onClear, onRestoreSeed }: Props) {
  return (
    <aside className="bg-dark-800 border border-dark-border rounded-sm p-5 h-full flex flex-col min-h-[420px]">
      <header className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2 text-dark-text-dim">
          <Clock size={13} />
          <span className="label-caps">Histórico</span>
        </div>
        {entries.length > 0 && (
          <button
            onClick={() => {
              if (window.confirm('Limpar todo o histórico?')) onClear();
            }}
            className="text-[10px] tracking-widest uppercase text-dark-text-mute hover:text-rose-400 transition-colors"
          >
            limpar
          </button>
        )}
      </header>

      {entries.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center text-center px-4 gap-4">
          <p className="text-xs text-dark-text-mute leading-relaxed">
            Nenhum carrossel no histórico.
            <br />
            Comece descrevendo um tema à esquerda.
          </p>
          <button
            onClick={onRestoreSeed}
            className="text-[10px] tracking-widest uppercase text-dark-text-dim hover:text-accent transition-colors border border-dark-border px-3 py-1.5 rounded-sm hover:border-accent"
          >
            trazer exemplos de volta
          </button>
        </div>
      ) : (
        <div className="flex-1 overflow-y-auto space-y-2 pr-1 -mr-1">
          {entries.map((e, idx) => {
            const isActive = e.id === activeId;
            return (
              <motion.button
                key={e.id}
                onClick={() => onPick(e)}
                initial={{ opacity: 0, x: 8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.2, delay: idx * 0.02 }}
                className={[
                  'group w-full text-left flex gap-3 p-2 border rounded-sm transition-all duration-200',
                  isActive
                    ? 'border-accent bg-accent/5'
                    : 'border-dark-border hover:border-accent/60 hover:bg-dark-700/50',
                ].join(' ')}
              >
                <div className="relative w-14 h-[70px] border border-dark-border overflow-hidden shrink-0 bg-dark-900">
                  <div
                    style={{
                      transform: 'scale(0.052)',
                      transformOrigin: 'top left',
                      width: 1080,
                      height: 1350,
                    }}
                  >
                    <Slide slide={e.data.slides[0]} index={0} total={e.data.slides.length} />
                  </div>
                </div>
                <div className="flex-1 min-w-0 py-0.5">
                  <p className="text-[13px] text-dark-text leading-tight truncate font-medium">
                    {e.data.titulo}
                  </p>
                  <div className="flex items-center gap-2 mt-1.5">
                    <span
                      className={`inline-block text-[9px] tracking-widest uppercase px-1.5 py-0.5 border rounded-sm ${TIPO_TONE[e.tipo]}`}
                    >
                      {TIPO_LABEL[e.tipo]}
                    </span>
                    <span className="text-[10px] text-dark-text-mute">
                      {e.data.slides.length} slides · {dateRelative(e.createdAt)}
                    </span>
                  </div>
                </div>
                <button
                  onClick={(ev) => {
                    ev.stopPropagation();
                    onRemove(e.id);
                  }}
                  className="opacity-0 group-hover:opacity-100 self-start text-dark-text-mute hover:text-rose-400 transition-all p-1"
                  aria-label="Remover"
                >
                  <Trash2 size={12} />
                </button>
              </motion.button>
            );
          })}
        </div>
      )}

      {entries.length > 0 && (
        <p className="text-[10px] text-dark-text-mute mt-4 text-center">
          {entries.length} {entries.length === 1 ? 'carrossel' : 'carrosseis'} · salvo localmente
        </p>
      )}
    </aside>
  );
}
