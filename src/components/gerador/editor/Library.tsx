import { motion } from 'framer-motion';
import { Trash2, Pencil, Layers } from 'lucide-react';
import type { PostDoc } from '../../../types/editor';
import Slide from '../Slide';
import { dateRelative } from '../../../lib/format';

interface Props {
  posts: PostDoc[];
  onOpen: (post: PostDoc) => void;
  onRemove: (id: string) => void;
}

export default function Library({ posts, onOpen, onRemove }: Props) {
  if (posts.length === 0) {
    return (
      <div className="bg-dark-800/40 border border-dark-border border-dashed rounded-sm p-16 flex flex-col items-center justify-center min-h-[420px] text-center">
        <div className="w-14 h-14 rounded-full bg-accent/10 flex items-center justify-center text-accent mb-5">
          <Layers size={22} strokeWidth={1.5} />
        </div>
        <p className="font-display text-2xl">Biblioteca vazia</p>
        <p className="text-sm text-dark-text-mute mt-3 max-w-sm">
          Gere um carrossel na aba <strong className="text-dark-text-dim">Gerador</strong>, salve e ele aparece aqui pra ser editado.
        </p>
      </div>
    );
  }

  const scale = 0.16;
  const w = 1080 * scale;
  const h = 1350 * scale;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
      {posts.map((p, i) => (
        <motion.div
          key={p.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.03 }}
          className="bg-dark-800 border border-dark-border rounded-sm overflow-hidden group hover:border-accent/60 transition-colors"
        >
          <div
            className="relative bg-dark-950 cursor-pointer flex items-center justify-center py-3"
            onClick={() => onOpen(p)}
          >
            <div className="relative overflow-hidden" style={{ width: w, height: h }}>
              <div style={{ width: 1080, height: 1350, transform: `scale(${scale})`, transformOrigin: 'top left' }}>
                {p.data.slides[0] && <Slide slide={p.data.slides[0]} index={0} total={p.data.slides.length} />}
              </div>
            </div>
          </div>
          <div className="p-4">
            <p className="label-caps text-dark-text-mute">{p.data.slides.length} slides · {dateRelative(p.updatedAt)}</p>
            <h3 className="font-display text-lg mt-2 leading-snug line-clamp-2">{p.data.titulo}</h3>
            <p className="text-xs text-dark-text-dim mt-1 italic line-clamp-1">"{p.tema}"</p>
            <div className="flex items-center gap-2 mt-4">
              <button
                onClick={() => onOpen(p)}
                className="flex items-center gap-1.5 text-[11px] tracking-widest uppercase text-accent border border-accent/40 hover:border-accent hover:bg-accent/10 px-3 py-1.5 rounded-sm transition-colors"
              >
                <Pencil size={12} /> Editar
              </button>
              <button
                onClick={() => {
                  if (confirm('Remover esse post da biblioteca?')) onRemove(p.id);
                }}
                className="ml-auto text-dark-text-mute hover:text-rose-400 p-1.5 transition-colors"
              >
                <Trash2 size={14} />
              </button>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
