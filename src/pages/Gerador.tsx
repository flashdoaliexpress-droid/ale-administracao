import { useState } from 'react';
import { Wand2, Loader2, RotateCcw, Save, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Input from '../components/ui/Input';
import Select from '../components/ui/Select';
import Button from '../components/ui/Button';
import CarouselPreview from '../components/gerador/CarouselPreview';
import CopyBlock from '../components/gerador/CopyBlock';
import HistoryPanel from '../components/gerador/HistoryPanel';
import { generateCarousel } from '../lib/generator';
import { useCarouselHistory, type HistoryEntry } from '../hooks/useCarouselHistory';
import { TIPO_LABEL, type PostTipo, type CarouselJSON } from '../types/carousel';

interface Current {
  tema: string;
  tipo: PostTipo;
  data: CarouselJSON;
  historyId?: string;
  saved: boolean;
}

export default function Gerador() {
  const [tema, setTema] = useState('');
  const [tipo, setTipo] = useState<PostTipo>('educativo');
  const [loading, setLoading] = useState(false);
  const [current, setCurrent] = useState<Current | null>(null);
  const [justSaved, setJustSaved] = useState(false);

  const { entries, push, remove, clear, restoreSeed } = useCarouselHistory();

  const gerar = async () => {
    if (!tema.trim() || loading) return;
    setLoading(true);
    setCurrent(null);
    setJustSaved(false);
    try {
      const result = await generateCarousel({ tema, tipo });
      setCurrent({
        tema: result.tema,
        tipo: result.tipo,
        data: result.data,
        saved: false,
      });
    } finally {
      setLoading(false);
    }
  };

  const salvar = () => {
    if (!current || current.saved) return;
    push({ tema: current.tema, tipo: current.tipo, data: current.data });
    setCurrent({ ...current, saved: true });
    setJustSaved(true);
    setTimeout(() => setJustSaved(false), 2200);
  };

  const abrirDoHistorico = (entry: HistoryEntry) => {
    setCurrent({
      tema: entry.tema,
      tipo: entry.tipo,
      data: entry.data,
      historyId: entry.id,
      saved: true,
    });
    setTema(entry.tema);
    setTipo(entry.tipo);
  };

  const recomecar = () => {
    setCurrent(null);
    setJustSaved(false);
  };

  return (
    <div className="px-8 py-8 space-y-6">
      <header className="flex items-end justify-between gap-4 flex-wrap">
        <div>
          <p className="label-caps text-accent">Instagram</p>
          <h1 className="font-display text-4xl mt-1">Carrossel & post</h1>
          <p className="text-sm text-dark-text-dim mt-2 max-w-xl">
            Descreva o tema. O painel entrega slides, legenda e hashtags calibrados com a sua marca.
          </p>
        </div>
        {current && (
          <button
            onClick={recomecar}
            className="flex items-center gap-1.5 text-[11px] tracking-widest uppercase text-dark-text-dim hover:text-dark-text px-3 py-2 border border-dark-border rounded-sm hover:border-accent transition-colors"
          >
            <RotateCcw size={12} /> Novo tema
          </button>
        )}
      </header>

      <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,1fr)_320px] gap-6">
        {/* MAIN COLUMN */}
        <div className="space-y-6 min-w-0">
          {/* Form */}
          <div className="bg-dark-800 border border-dark-border rounded-sm p-6">
            <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_200px_auto] gap-3 items-end">
              <Input
                label="Tema do carrossel"
                value={tema}
                onChange={(e) => setTema(e.target.value)}
                placeholder='Ex: "diferença entre projeto e design de interiores"'
                onKeyDown={(e) => {
                  if (e.key === 'Enter') gerar();
                }}
                disabled={loading}
              />
              <Select
                label="Tipo de post"
                value={tipo}
                onChange={(e) => setTipo(e.target.value as PostTipo)}
                disabled={loading}
              >
                {(Object.keys(TIPO_LABEL) as PostTipo[]).map((t) => (
                  <option key={t} value={t}>
                    {TIPO_LABEL[t]}
                  </option>
                ))}
              </Select>
              <Button
                variant="accent"
                onClick={gerar}
                disabled={!tema.trim() || loading}
                className="h-[42px]"
              >
                {loading ? (
                  <>
                    <Loader2 size={13} className="animate-spin" /> Gerando
                  </>
                ) : (
                  <>
                    <Wand2 size={13} /> Gerar
                  </>
                )}
              </Button>
            </div>
            <p className="text-[11px] text-dark-text-mute mt-3">
              Dica: quanto mais específico o tema, melhor a saída.
            </p>
          </div>

          {/* Content area */}
          <div className="relative">
            <AnimatePresence mode="wait">
              {loading && (
                <motion.div
                  key="loading"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="bg-dark-800 border border-dark-border rounded-sm p-16 flex flex-col items-center justify-center gap-4 min-h-[420px]"
                >
                  <div className="relative">
                    <Loader2 size={28} className="animate-spin text-accent" strokeWidth={1.5} />
                  </div>
                  <div className="text-center">
                    <p className="label-caps text-accent">Gerando</p>
                    <p className="font-display text-2xl mt-2">Escrevendo com a sua voz.</p>
                    <p className="text-xs text-dark-text-mute mt-3 max-w-sm">
                      Buscando o formato certo, montando slides, escrevendo legenda e hashtags.
                    </p>
                  </div>
                </motion.div>
              )}

              {!loading && current && (
                <motion.div
                  key={current.data.titulo}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-6"
                >
                  <div className="flex items-start justify-between gap-4 flex-wrap">
                    <div>
                      <p className="label-caps text-accent">Sobre</p>
                      <p className="text-sm text-dark-text-dim mt-1 italic">"{current.tema}"</p>
                    </div>
                    <Button
                      variant={current.saved ? 'outline' : 'accent'}
                      size="sm"
                      onClick={salvar}
                      disabled={current.saved}
                    >
                      {justSaved || current.saved ? (
                        <>
                          <Check size={12} /> {current.saved ? 'Salvo no histórico' : 'Salvo'}
                        </>
                      ) : (
                        <>
                          <Save size={12} /> Salvar no histórico
                        </>
                      )}
                    </Button>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_320px] gap-6">
                    <div className="min-w-0">
                      <CarouselPreview data={current.data} scale={0.4} />
                    </div>
                    <div className="space-y-3">
                      <CopyBlock label="Legenda" value={current.data.legenda} multiline />
                      <CopyBlock
                        label="Hashtags"
                        value={current.data.hashtags.map((h) => `#${h}`).join(' ')}
                      />
                    </div>
                  </div>
                </motion.div>
              )}

              {!loading && !current && (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="bg-dark-800/40 border border-dark-border border-dashed rounded-sm p-16 flex flex-col items-center justify-center min-h-[420px] text-center"
                >
                  <div className="w-14 h-14 rounded-full bg-accent/10 flex items-center justify-center text-accent mb-5">
                    <Wand2 size={22} strokeWidth={1.5} />
                  </div>
                  <p className="font-display text-2xl">Pronta pra criar?</p>
                  <p className="text-sm text-dark-text-mute mt-3 max-w-sm">
                    Digite um tema acima e escolha o formato. Em segundos, você vê o carrossel montado com sua identidade.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* SIDEBAR - HISTORY */}
        <HistoryPanel
          entries={entries}
          activeId={current?.historyId}
          onPick={abrirDoHistorico}
          onRemove={remove}
          onClear={clear}
          onRestoreSeed={restoreSeed}
        />
      </div>
    </div>
  );
}
