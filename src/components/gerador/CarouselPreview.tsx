import { useState } from 'react';
import { ChevronLeft, ChevronRight, Grid3X3, Rows } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import type { CarouselJSON } from '../../types/carousel';
import Slide from './Slide';

interface Props {
  data: CarouselJSON;
  scale?: number;
}

type Mode = 'navigable' | 'stacked';

export default function CarouselPreview({ data, scale = 0.42 }: Props) {
  const [mode, setMode] = useState<Mode>('navigable');
  const [idx, setIdx] = useState(0);

  const total = data.slides.length;
  const clampedIdx = Math.min(idx, total - 1);

  const w = 1080 * scale;
  const h = 1350 * scale;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <p className="label-caps text-accent">Preview</p>
          <p className="font-display text-xl mt-1">{data.titulo}</p>
        </div>
        <div className="flex items-center gap-1 bg-dark-900 border border-dark-border rounded-sm p-1">
          <ModeBtn active={mode === 'navigable'} onClick={() => setMode('navigable')} icon={<Grid3X3 size={13} />} label="Slide" />
          <ModeBtn active={mode === 'stacked'} onClick={() => setMode('stacked')} icon={<Rows size={13} />} label="Todos" />
        </div>
      </div>

      {mode === 'navigable' ? (
        <div className="flex flex-col items-center gap-4">
          <div className="relative">
            <div
              className="relative border border-dark-border overflow-hidden shadow-card-dark"
              style={{ width: w, height: h }}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={clampedIdx}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.18 }}
                  style={{
                    transform: `scale(${scale})`,
                    transformOrigin: 'top left',
                    width: 1080,
                    height: 1350,
                  }}
                >
                  <Slide slide={data.slides[clampedIdx]} index={clampedIdx} total={total} />
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Setas sobre o canvas — visíveis mesmo em containers apertados */}
            <button
              onClick={() => setIdx((i) => Math.max(0, i - 1))}
              disabled={clampedIdx === 0}
              className="absolute left-3 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-dark-950/70 backdrop-blur border border-dark-border text-dark-text hover:text-accent hover:border-accent disabled:opacity-30 disabled:cursor-not-allowed transition-colors flex items-center justify-center focus-accent"
              aria-label="Anterior"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={() => setIdx((i) => Math.min(total - 1, i + 1))}
              disabled={clampedIdx === total - 1}
              className="absolute right-3 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-dark-950/70 backdrop-blur border border-dark-border text-dark-text hover:text-accent hover:border-accent disabled:opacity-30 disabled:cursor-not-allowed transition-colors flex items-center justify-center focus-accent"
              aria-label="Próximo"
            >
              <ChevronRight size={18} />
            </button>
          </div>

          <div className="flex items-center gap-1.5">
            {data.slides.map((_, i) => (
              <button
                key={i}
                onClick={() => setIdx(i)}
                className={`h-1.5 rounded-full transition-all ${
                  i === clampedIdx ? 'w-8 bg-accent' : 'w-2 bg-dark-border hover:bg-dark-text-mute'
                }`}
                aria-label={`Ir para slide ${i + 1}`}
              />
            ))}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4">
          {data.slides.map((s, i) => (
            <div
              key={i}
              className="relative border border-dark-border overflow-hidden"
              style={{ width: 1080 * 0.24, height: 1350 * 0.24 }}
            >
              <div
                style={{
                  transform: `scale(0.24)`,
                  transformOrigin: 'top left',
                  width: 1080,
                  height: 1350,
                }}
              >
                <Slide slide={s} index={i} total={total} />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function ModeBtn({ active, onClick, icon, label }: { active: boolean; onClick: () => void; icon: React.ReactNode; label: string }) {
  return (
    <button
      onClick={onClick}
      className={`px-3 py-1.5 text-[11px] tracking-wider uppercase flex items-center gap-1.5 rounded-sm transition-colors ${
        active
          ? 'bg-accent/15 text-accent'
          : 'text-dark-text-dim hover:text-dark-text'
      }`}
    >
      {icon}
      {label}
    </button>
  );
}
