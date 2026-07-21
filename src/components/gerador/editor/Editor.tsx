import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Undo2, Redo2, Save, Download, Loader2, ArrowLeft } from 'lucide-react';
import type { PostDoc } from '../../../types/editor';
import { useEditorState } from '../../../hooks/useEditorState';
import { exportPostAsZip } from '../../../lib/editor/export';
import Slide from '../Slide';
import SlideFieldsPanel from './SlideFieldsPanel';
import SlideStrip from './SlideStrip';

interface Props {
  initialDoc: PostDoc;
  onSave: (doc: PostDoc) => void;
  onExit: () => void;
}

const CANVAS_W = 1080;
const CANVAS_H = 1350;

export default function Editor({ initialDoc, onSave, onExit }: Props) {
  const state = useEditorState(initialDoc);
  const [scale, setScale] = useState(0.42);
  const [isSaving, setIsSaving] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const slideRefs = useRef<Map<number, HTMLDivElement>>(new Map());

  const handleSave = async () => {
    setIsSaving(true);
    try { onSave(state.doc); await new Promise((r) => setTimeout(r, 250)); }
    finally { setIsSaving(false); }
  };

  const handleExport = async () => {
    setIsExporting(true);
    try {
      const nodes = state.doc.data.slides
        .map((_, i) => slideRefs.current.get(i))
        .filter(Boolean) as HTMLDivElement[];
      if (nodes.length === 0) return;
      const safeName = state.doc.tema
        .toLowerCase()
        .normalize('NFD')
        .replace(/[̀-ͯ]/g, '')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '')
        .slice(0, 40) || 'carrossel';
      await exportPostAsZip(nodes, safeName);
    } finally { setIsExporting(false); }
  };

  const gotoPrev = () => state.setActiveSlide(Math.max(0, state.activeSlideIndex - 1));
  const gotoNext = () => state.setActiveSlide(Math.min(state.doc.data.slides.length - 1, state.activeSlideIndex + 1));

  return (
    <div className="flex flex-col h-[calc(100vh-160px)] min-h-[600px] border border-dark-border rounded-sm overflow-hidden bg-dark-950">
      {/* Toolbar */}
      <div className="flex items-center gap-1 px-3 py-2 border-b border-dark-border bg-dark-900">
        <button
          onClick={onExit}
          className="text-[11px] tracking-widest uppercase text-dark-text-mute hover:text-dark-text px-2 py-1.5 inline-flex items-center gap-1.5"
        >
          <ArrowLeft size={13} /> Voltar
        </button>
        <div className="w-px h-6 bg-dark-border mx-2" />
        <ToolBtn onClick={state.undo} disabled={!state.canUndo} label="Desfazer"><Undo2 size={14} /></ToolBtn>
        <ToolBtn onClick={state.redo} disabled={!state.canRedo} label="Refazer"><Redo2 size={14} /></ToolBtn>
        <div className="w-px h-6 bg-dark-border mx-2" />
        <ToolBtn onClick={() => setScale((s) => Math.max(0.15, +(s - 0.05).toFixed(2)))} label="Menos zoom">
          <span className="text-xs">−</span>
        </ToolBtn>
        <span className="text-[11px] text-dark-text-dim min-w-[36px] text-center">{Math.round(scale * 100)}%</span>
        <ToolBtn onClick={() => setScale((s) => Math.min(1.2, +(s + 0.05).toFixed(2)))} label="Mais zoom">
          <span className="text-xs">+</span>
        </ToolBtn>

        <div className="flex-1" />

        <ToolBtn onClick={handleSave} label={isSaving ? 'Salvando' : 'Salvar'}>
          {isSaving ? <Loader2 size={13} className="animate-spin" /> : <Save size={13} />}
          <span className="ml-1.5 text-[11px] tracking-widest uppercase">{isSaving ? 'Salvando' : 'Salvar'}</span>
        </ToolBtn>
        <ToolBtn onClick={handleExport} label={isExporting ? 'Exportando' : 'Exportar'}>
          {isExporting ? <Loader2 size={13} className="animate-spin" /> : <Download size={13} />}
          <span className="ml-1.5 text-[11px] tracking-widest uppercase">{isExporting ? 'Exportando' : 'Exportar PNG'}</span>
        </ToolBtn>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Canvas central com setas */}
        <div className="relative flex-1 overflow-auto bg-dark-950 flex items-center justify-center py-8">
          <button
            onClick={gotoPrev}
            disabled={state.activeSlideIndex === 0}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-dark-800 border border-dark-border text-dark-text-dim hover:text-accent hover:border-accent disabled:opacity-30 disabled:cursor-not-allowed transition-colors flex items-center justify-center"
            aria-label="Slide anterior"
          >
            <ChevronLeft size={18} />
          </button>

          <div style={{ width: CANVAS_W * scale, height: CANVAS_H * scale, position: 'relative' }}>
            <div
              ref={(el) => {
                if (el) slideRefs.current.set(state.activeSlideIndex, el);
                else slideRefs.current.delete(state.activeSlideIndex);
              }}
              style={{
                width: CANVAS_W,
                height: CANVAS_H,
                transform: `scale(${scale})`,
                transformOrigin: 'top left',
                boxShadow: '0 20px 60px -20px rgba(0,0,0,0.6)',
              }}
            >
              <Slide slide={state.activeSlide} index={state.activeSlideIndex} total={state.doc.data.slides.length} />
            </div>
          </div>

          <button
            onClick={gotoNext}
            disabled={state.activeSlideIndex >= state.doc.data.slides.length - 1}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-dark-800 border border-dark-border text-dark-text-dim hover:text-accent hover:border-accent disabled:opacity-30 disabled:cursor-not-allowed transition-colors flex items-center justify-center"
            aria-label="Próximo slide"
          >
            <ChevronRight size={18} />
          </button>

          {/* Slides ocultos pra export */}
          <div style={{ position: 'absolute', left: -99999, top: -99999, pointerEvents: 'none' }}>
            {state.doc.data.slides.map((s, i) => {
              if (i === state.activeSlideIndex) return null;
              return (
                <div
                  key={i}
                  ref={(el) => {
                    if (el) slideRefs.current.set(i, el);
                    else slideRefs.current.delete(i);
                  }}
                  style={{ width: CANVAS_W, height: CANVAS_H }}
                >
                  <Slide slide={s} index={i} total={state.doc.data.slides.length} />
                </div>
              );
            })}
          </div>
        </div>

        {/* Painel de campos */}
        <div className="w-80 shrink-0 border-l border-dark-border bg-dark-900 flex flex-col">
          <SlideFieldsPanel
            slide={state.activeSlide}
            slideIndex={state.activeSlideIndex}
            totalSlides={state.doc.data.slides.length}
            onChange={(patch) => state.updateSlide(state.activeSlideIndex, patch)}
            onDuplicate={() => state.addSlideAfter(state.activeSlideIndex)}
            onRemove={() => state.removeSlide(state.activeSlideIndex)}
          />
        </div>
      </div>

      {/* Slide strip */}
      <SlideStrip
        slides={state.doc.data.slides}
        activeIndex={state.activeSlideIndex}
        onSelect={state.setActiveSlide}
        onAdd={() => state.addSlideAfter(state.doc.data.slides.length - 1)}
      />
    </div>
  );
}

function ToolBtn({
  children, onClick, disabled, label,
}: { children: React.ReactNode; onClick: () => void; disabled?: boolean; label: string }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      title={label}
      className="flex items-center gap-1 px-2 py-1.5 text-dark-text-dim hover:text-accent hover:bg-dark-800 rounded-sm transition-colors disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:text-dark-text-dim disabled:hover:bg-transparent"
    >
      {children}
    </button>
  );
}

