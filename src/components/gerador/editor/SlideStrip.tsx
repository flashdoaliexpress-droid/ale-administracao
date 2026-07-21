import type { Slide as SlideType } from '../../../types/carousel';
import Slide from '../Slide';
import { Plus } from 'lucide-react';

interface Props {
  slides: SlideType[];
  activeIndex: number;
  onSelect: (index: number) => void;
  onAdd: () => void;
}

// Faixa horizontal de miniaturas de todos os slides do post.

export default function SlideStrip({ slides, activeIndex, onSelect, onAdd }: Props) {
  const scale = 0.09;
  const w = 1080 * scale;
  const h = 1350 * scale;

  return (
    <div className="flex gap-2 overflow-x-auto py-3 px-4 bg-dark-900 border-t border-dark-border">
      {slides.map((slide, i) => (
        <button
          key={i}
          onClick={() => onSelect(i)}
          className="shrink-0 flex flex-col items-start gap-1 group"
        >
          <div
            className={[
              'relative border-2 transition-colors overflow-hidden',
              i === activeIndex ? 'border-accent' : 'border-transparent group-hover:border-accent/50',
            ].join(' ')}
            style={{ width: w, height: h }}
          >
            <div style={{ width: 1080, height: 1350, transform: `scale(${scale})`, transformOrigin: 'top left' }}>
              <Slide slide={slide} index={i} total={slides.length} />
            </div>
          </div>
          <span className={[
            'text-[10px] tracking-widest uppercase',
            i === activeIndex ? 'text-accent' : 'text-dark-text-mute',
          ].join(' ')}>
            {String(i + 1).padStart(2, '0')}
          </span>
        </button>
      ))}
      <button
        onClick={onAdd}
        className="shrink-0 flex items-center justify-center border border-dashed border-dark-border hover:border-accent hover:text-accent text-dark-text-mute transition-colors"
        style={{ width: w, height: h }}
        title="Adicionar slide"
      >
        <Plus size={18} />
      </button>
    </div>
  );
}
