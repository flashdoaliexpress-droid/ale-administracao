import { useState } from 'react';
import { Wand2, Loader2, RotateCcw, Save, Check, Sparkles, Pencil, Layers, Plus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import CarouselPreview from '../components/gerador/CarouselPreview';
import CopyBlock from '../components/gerador/CopyBlock';
import HistoryPanel from '../components/gerador/HistoryPanel';
import Editor from '../components/gerador/editor/Editor';
import Library from '../components/gerador/editor/Library';
import { generateCarousel } from '../lib/generator';
import { useCarouselHistory, type HistoryEntry } from '../hooks/useCarouselHistory';
import { usePostLibrary } from '../hooks/usePostLibrary';
import { TIPO_LABEL, type PostTipo, type CarouselJSON } from '../types/carousel';
import type { PostDoc } from '../types/editor';

type Tab = 'gerador' | 'editor' | 'biblioteca';

interface Current {
  id?: string; // id no post_library — se já salvo
  tema: string;
  tipo: PostTipo;
  tipoInferido: boolean;
  data: CarouselJSON;
  historyId?: string;
  saved: boolean;
}

const uid = () => Math.random().toString(36).slice(2, 10);

export default function Gerador() {
  const [tab, setTab] = useState<Tab>('gerador');
  const [editingPost, setEditingPost] = useState<PostDoc | null>(null);
  const [tema, setTema] = useState('');
  const [loading, setLoading] = useState(false);
  const [current, setCurrent] = useState<Current | null>(null);
  const [justSaved, setJustSaved] = useState(false);
  const { entries, push, remove, clear, restoreSeed } = useCarouselHistory();
  const library = usePostLibrary();

  const gerar = async () => {
    if (!tema.trim() || loading) return;
    setLoading(true);
    setCurrent(null);
    setJustSaved(false);
    try {
      const result = await generateCarousel({ tema });
      setCurrent({
        tema: result.tema,
        tipo: result.tipo,
        tipoInferido: result.tipoInferido,
        data: result.data,
        saved: false,
      });
    } finally { setLoading(false); }
  };

  const salvar = async () => {
    if (!current || current.saved) return;
    push({ tema: current.tema, tipo: current.tipo, data: current.data });
    const doc: PostDoc = {
      id: current.id ?? uid(),
      tema: current.tema,
      tipo: current.tipo,
      data: current.data,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    const saved = await library.save(doc);
    setCurrent({ ...current, id: saved.id, saved: true });
    setJustSaved(true);
    setTimeout(() => setJustSaved(false), 2200);
  };

  const abrirDoHistorico = (entry: HistoryEntry) => {
    setCurrent({
      tema: entry.tema,
      tipo: entry.tipo,
      tipoInferido: false,
      data: entry.data,
      historyId: entry.id,
      saved: true,
    });
    setTema(entry.tema);
  };

  const editarAtual = async () => {
    if (!current) return;
    // Garantir que existe no post_library antes de abrir o editor
    let post: PostDoc;
    if (current.id) {
      post = library.get(current.id) ?? {
        id: current.id, tema: current.tema, tipo: current.tipo, data: current.data,
        createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(),
      };
    } else {
      const doc: PostDoc = {
        id: uid(), tema: current.tema, tipo: current.tipo, data: current.data,
        createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(),
      };
      post = await library.save(doc);
      // Atualiza current pra o id ser referenciado — evita duplicar
      setCurrent({ ...current, id: post.id, saved: true });
    }
    setEditingPost(post);
    setTab('editor');
  };

  const abrirDaBiblioteca = (post: PostDoc) => {
    setEditingPost(post);
    setTab('editor');
  };

  const salvarEdicao = async (doc: PostDoc) => {
    const saved = await library.save(doc);
    setEditingPost(saved);
    // Se o current atual é esse post, reflete a versão editada
    if (current?.id === saved.id) {
      setCurrent({ ...current, data: saved.data, saved: true });
    }
  };

  const recomecar = () => {
    setCurrent(null);
    setJustSaved(false);
  };

  return (
    <div className="px-8 py-8 space-y-6">
      <header>
        <p className="label-caps text-accent">Instagram</p>
        <h1 className="font-display text-4xl mt-1">Carrossel & post</h1>
        <p className="text-sm text-dark-text-dim mt-2 max-w-xl">
          Gere no automático, edite com fidelidade visual, publique com sua identidade.
        </p>
      </header>

      {/* Tabs */}
      <div className="flex items-center gap-1 border-b border-dark-border">
        <TabButton active={tab === 'gerador'} onClick={() => setTab('gerador')} icon={<Plus size={13} />}>
          Gerador
        </TabButton>
        <TabButton
          active={tab === 'editor'}
          disabled={!editingPost}
          onClick={() => editingPost && setTab('editor')}
          icon={<Pencil size={13} />}
        >
          Editor {editingPost && <span className="ml-1 text-dark-text-mute">· {editingPost.tema.slice(0, 24)}</span>}
        </TabButton>
        <TabButton active={tab === 'biblioteca'} onClick={() => setTab('biblioteca')} icon={<Layers size={13} />}>
          Biblioteca <span className="ml-1 text-dark-text-mute">· {library.posts.length}</span>
        </TabButton>
      </div>

      {/* Tab content */}
      {tab === 'gerador' && (
        <div className="space-y-6">
          {/* Form + Novo tema */}
          <div className="bg-dark-800 border border-dark-border rounded-sm p-5">
            <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_auto_auto] gap-3 items-end">
              <Input
                label="Tema do carrossel"
                value={tema}
                onChange={(e) => setTema(e.target.value)}
                placeholder='Ex: "diferença entre projeto e design de interiores"'
                onKeyDown={(e) => { if (e.key === 'Enter') gerar(); }}
                disabled={loading}
              />
              <Button variant="accent" onClick={gerar} disabled={!tema.trim() || loading} className="h-[42px]">
                {loading ? (<><Loader2 size={13} className="animate-spin" /> Gerando</>) : (<><Wand2 size={13} /> Gerar</>)}
              </Button>
              {current && (
                <button
                  onClick={recomecar}
                  className="flex items-center gap-1.5 text-[11px] tracking-widest uppercase text-dark-text-dim hover:text-dark-text h-[42px] px-3 border border-dark-border rounded-sm hover:border-accent transition-colors"
                >
                  <RotateCcw size={12} /> Novo tema
                </button>
              )}
            </div>
            <p className="text-[11px] text-dark-text-mute mt-3">
              Dica: quanto mais específico o tema, melhor a saída. Tipo e fundos escolhidos automaticamente.
            </p>
          </div>

          {/* Content + Histórico */}
          <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,1fr)_300px] gap-6">
            <div className="space-y-5 min-w-0">
              <AnimatePresence mode="wait">
                {loading && (
                  <motion.div
                    key="loading"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="bg-dark-800 border border-dark-border rounded-sm p-16 flex flex-col items-center justify-center gap-4 min-h-[420px]"
                  >
                    <Loader2 size={28} className="animate-spin text-accent" strokeWidth={1.5} />
                    <div className="text-center">
                      <p className="label-caps text-accent">Gerando</p>
                      <p className="font-display text-2xl mt-2">Escrevendo com a sua voz.</p>
                      <p className="text-xs text-dark-text-mute mt-3 max-w-sm">
                        Escolhendo formato, montando slides e curando fundos.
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
                    className="space-y-5"
                  >
                    {/* Meta + ações */}
                    <div className="flex items-start justify-between gap-4 flex-wrap">
                      <div className="flex flex-col gap-2 min-w-0">
                        <p className="label-caps text-accent">Sobre</p>
                        <p className="text-sm text-dark-text-dim italic truncate max-w-md">"{current.tema}"</p>
                        <span className="inline-flex items-center gap-1.5 text-[10px] tracking-widest uppercase text-accent border border-accent/40 bg-accent/5 px-2 py-1 rounded-sm w-fit">
                          <Sparkles size={10} />
                          {current.tipoInferido ? 'Tipo sugerido' : 'Tipo'}: {TIPO_LABEL[current.tipo]}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <Button variant="outline" size="sm" onClick={editarAtual}>
                          <Pencil size={12} /> Editar
                        </Button>
                        <Button
                          variant={current.saved ? 'outline' : 'accent'}
                          size="sm"
                          onClick={salvar}
                          disabled={current.saved}
                        >
                          {justSaved || current.saved ? (
                            <><Check size={12} /> Salvo</>
                          ) : (
                            <><Save size={12} /> Salvar</>
                          )}
                        </Button>
                      </div>
                    </div>

                    {/* Preview central */}
                    <div className="min-w-0">
                      <CarouselPreview data={current.data} scale={0.4} />
                    </div>

                    {/* Legenda + Hashtags abaixo */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
                      <CopyBlock label="Legenda" value={current.data.legenda} multiline />
                      <CopyBlock
                        label="Hashtags"
                        value={current.data.hashtags.map((h) => `#${h}`).join(' ')}
                      />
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
                      Digite um tema acima. O painel entrega slides, legenda e hashtags com a sua identidade.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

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
      )}

      {tab === 'editor' && editingPost && (
        <Editor
          key={editingPost.id}
          initialDoc={editingPost}
          onSave={salvarEdicao}
          onExit={() => setTab('biblioteca')}
        />
      )}

      {tab === 'biblioteca' && (
        <Library posts={library.posts} onOpen={abrirDaBiblioteca} onRemove={library.remove} />
      )}
    </div>
  );
}

function TabButton({
  active, disabled, onClick, icon, children,
}: {
  active: boolean;
  disabled?: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={[
        'flex items-center gap-2 px-4 py-2.5 text-sm transition-colors relative -mb-px border-b-2',
        active
          ? 'text-accent border-accent'
          : disabled
            ? 'text-dark-text-mute/50 border-transparent cursor-not-allowed'
            : 'text-dark-text-dim border-transparent hover:text-dark-text',
      ].join(' ')}
    >
      {icon}
      <span className="text-[13px]">{children}</span>
    </button>
  );
}
