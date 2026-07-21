import type { Slide, PhotoMode, SlideTheme } from '../../../types/carousel';
import { BACKGROUNDS } from '../../../lib/backgrounds';
import { Trash2, Copy, ImageIcon } from 'lucide-react';
import { useState } from 'react';

interface Props {
  slide: Slide;
  slideIndex: number;
  totalSlides: number;
  onChange: (patch: Partial<Slide>) => void;
  onDuplicate: () => void;
  onRemove: () => void;
}

export default function SlideFieldsPanel({
  slide, slideIndex, totalSlides, onChange, onDuplicate, onRemove,
}: Props) {
  const [showBgPicker, setShowBgPicker] = useState(false);

  return (
    <div className="p-4 space-y-5 overflow-y-auto">
      <div className="flex items-center justify-between">
        <div>
          <p className="label-caps text-accent">Slide {String(slideIndex + 1).padStart(2, '0')} · {totalSlides}</p>
          <p className="text-[11px] text-dark-text-mute mt-1 uppercase tracking-widest">Layout: {slide.layout}</p>
        </div>
        <div className="flex gap-1">
          <button
            onClick={onDuplicate}
            title="Duplicar slide"
            className="p-1.5 text-dark-text-mute hover:text-accent transition-colors"
          >
            <Copy size={14} />
          </button>
          {totalSlides > 1 && (
            <button
              onClick={() => {
                if (confirm('Remover esse slide?')) onRemove();
              }}
              title="Remover slide"
              className="p-1.5 text-dark-text-mute hover:text-rose-400 transition-colors"
            >
              <Trash2 size={14} />
            </button>
          )}
        </div>
      </div>

      <Divider />

      {/* Tema visual */}
      <Section title="Tema visual">
        <ThemeChoice value={slide.theme} onChange={(t) => onChange({ theme: t })} />
      </Section>

      <Divider />

      {/* Foto de fundo */}
      <Section title="Foto de fundo">
        <div className="space-y-2">
          <label className="flex flex-col gap-1">
            <span className="text-[10px] uppercase tracking-widest text-dark-text-mute">URL da imagem</span>
            <input
              value={slide.photo ?? ''}
              onChange={(e) => onChange({ photo: e.target.value || undefined })}
              placeholder="URL ou clique em Escolher"
              className="bg-dark-800 border border-dark-border text-dark-text text-xs px-3 py-2 rounded-sm focus-accent"
            />
          </label>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowBgPicker((v) => !v)}
              className="text-[11px] tracking-widest uppercase text-accent border border-accent/40 hover:bg-accent/10 px-3 py-1.5 rounded-sm inline-flex items-center gap-1.5"
            >
              <ImageIcon size={12} /> {showBgPicker ? 'Fechar' : 'Escolher da pasta'}
            </button>
            {slide.photo && (
              <button
                onClick={() => onChange({ photo: undefined })}
                className="text-[11px] tracking-widest uppercase text-dark-text-mute hover:text-rose-400"
              >
                Remover
              </button>
            )}
          </div>
          {showBgPicker && (
            <div className="grid grid-cols-3 gap-2 max-h-56 overflow-y-auto p-1">
              {BACKGROUNDS.map((bg) => (
                <button
                  key={bg.url}
                  onClick={() => { onChange({ photo: bg.url }); setShowBgPicker(false); }}
                  title={bg.name}
                  className={[
                    'aspect-square overflow-hidden border-2 transition-colors',
                    slide.photo === bg.url ? 'border-accent' : 'border-dark-border hover:border-accent/60',
                  ].join(' ')}
                >
                  <img src={bg.url} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {slide.photo && (
          <div className="mt-3">
            <label className="text-[10px] uppercase tracking-widest text-dark-text-mute">Modo</label>
            <div className="grid grid-cols-3 gap-1 mt-1.5">
              {(['fundo', 'bloco', 'coluna'] as PhotoMode[]).map((m) => (
                <button
                  key={m}
                  onClick={() => onChange({ photoMode: m })}
                  className={[
                    'text-[10px] tracking-widest uppercase py-1.5 rounded-sm border transition-colors',
                    (slide.photoMode ?? 'bloco') === m
                      ? 'border-accent bg-accent/10 text-accent'
                      : 'border-dark-border text-dark-text-dim hover:text-dark-text',
                  ].join(' ')}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>
        )}
      </Section>

      <Divider />

      {/* Textos comuns */}
      <Section title="Textos">
        <TextField label="Eyebrow" value={slide.eyebrow ?? ''} onChange={(v) => onChange({ eyebrow: v || undefined })} />
        <TextArea label="Headline" value={slide.headline} onChange={(v) => onChange({ headline: v })} rows={2} />
        {slide.body !== undefined && (
          <TextArea label="Body" value={slide.body ?? ''} onChange={(v) => onChange({ body: v || undefined })} rows={4} />
        )}
        {slide.numeral !== undefined && (
          <TextField label="Numeral (ex: 01)" value={slide.numeral} onChange={(v) => onChange({ numeral: v })} />
        )}
      </Section>

      {/* Campos específicos por layout */}
      {slide.stat && (
        <>
          <Divider />
          <Section title="Estatística">
            <TextField label="Valor" value={slide.stat.value} onChange={(v) => onChange({ stat: { ...slide.stat!, value: v } })} />
            <TextField label="Label" value={slide.stat.label} onChange={(v) => onChange({ stat: { ...slide.stat!, label: v } })} />
          </Section>
        </>
      )}

      {(slide.quote !== undefined || slide.attribution !== undefined) && (
        <>
          <Divider />
          <Section title="Citação">
            <TextArea label="Frase" value={slide.quote ?? ''} onChange={(v) => onChange({ quote: v })} rows={3} />
            <TextField label="Autoria" value={slide.attribution ?? ''} onChange={(v) => onChange({ attribution: v })} />
          </Section>
        </>
      )}

      {slide.items && (
        <>
          <Divider />
          <Section title="Lista">
            {slide.items.map((item, i) => (
              <div key={i} className="flex gap-2">
                <input
                  value={item}
                  onChange={(e) => {
                    const items = [...(slide.items ?? [])];
                    items[i] = e.target.value;
                    onChange({ items });
                  }}
                  className="flex-1 bg-dark-800 border border-dark-border text-dark-text text-xs px-2 py-1.5 rounded-sm focus-accent"
                />
                <button
                  onClick={() => onChange({ items: (slide.items ?? []).filter((_, j) => j !== i) })}
                  className="text-dark-text-mute hover:text-rose-400 px-2"
                >
                  <Trash2 size={12} />
                </button>
              </div>
            ))}
            <button
              onClick={() => onChange({ items: [...(slide.items ?? []), 'Novo item'] })}
              className="text-[11px] tracking-widest uppercase text-accent hover:text-accent-soft"
            >
              + Adicionar item
            </button>
          </Section>
        </>
      )}

      {slide.rows && (
        <>
          <Divider />
          <Section title="Tabela">
            <div className="grid grid-cols-2 gap-2">
              <TextField label="Coluna A" value={slide.columnA ?? ''} onChange={(v) => onChange({ columnA: v })} />
              <TextField label="Coluna B" value={slide.columnB ?? ''} onChange={(v) => onChange({ columnB: v })} />
            </div>
            {slide.rows.map((row, i) => (
              <div key={i} className="grid grid-cols-[1fr_1fr_1fr_auto] gap-1">
                <input
                  value={row.label}
                  onChange={(e) => {
                    const rows = [...(slide.rows ?? [])];
                    rows[i] = { ...rows[i], label: e.target.value };
                    onChange({ rows });
                  }}
                  placeholder="Label"
                  className="bg-dark-800 border border-dark-border text-dark-text text-xs px-2 py-1.5 rounded-sm focus-accent"
                />
                <input
                  value={row.a}
                  onChange={(e) => {
                    const rows = [...(slide.rows ?? [])];
                    rows[i] = { ...rows[i], a: e.target.value };
                    onChange({ rows });
                  }}
                  placeholder="A"
                  className="bg-dark-800 border border-dark-border text-dark-text text-xs px-2 py-1.5 rounded-sm focus-accent"
                />
                <input
                  value={row.b}
                  onChange={(e) => {
                    const rows = [...(slide.rows ?? [])];
                    rows[i] = { ...rows[i], b: e.target.value };
                    onChange({ rows });
                  }}
                  placeholder="B"
                  className="bg-dark-800 border border-dark-border text-dark-text text-xs px-2 py-1.5 rounded-sm focus-accent"
                />
                <button
                  onClick={() => onChange({ rows: (slide.rows ?? []).filter((_, j) => j !== i) })}
                  className="text-dark-text-mute hover:text-rose-400 px-1"
                >
                  <Trash2 size={12} />
                </button>
              </div>
            ))}
            <button
              onClick={() => onChange({ rows: [...(slide.rows ?? []), { label: '', a: '', b: '' }] })}
              className="text-[11px] tracking-widest uppercase text-accent hover:text-accent-soft"
            >
              + Adicionar linha
            </button>
          </Section>
        </>
      )}

      {slide.steps && (
        <>
          <Divider />
          <Section title="Timeline">
            {slide.steps.map((step, i) => (
              <div key={i} className="bg-dark-900 border border-dark-border rounded-sm p-2 space-y-1.5">
                <TextField label="Marco" value={step.marco} onChange={(v) => {
                  const steps = [...(slide.steps ?? [])];
                  steps[i] = { ...steps[i], marco: v };
                  onChange({ steps });
                }} />
                <TextField label="Título" value={step.headline} onChange={(v) => {
                  const steps = [...(slide.steps ?? [])];
                  steps[i] = { ...steps[i], headline: v };
                  onChange({ steps });
                }} />
                <TextArea label="Corpo" value={step.body ?? ''} onChange={(v) => {
                  const steps = [...(slide.steps ?? [])];
                  steps[i] = { ...steps[i], body: v };
                  onChange({ steps });
                }} rows={2} />
                <button
                  onClick={() => onChange({ steps: (slide.steps ?? []).filter((_, j) => j !== i) })}
                  className="text-[11px] text-dark-text-mute hover:text-rose-400 inline-flex items-center gap-1"
                >
                  <Trash2 size={11} /> remover
                </button>
              </div>
            ))}
          </Section>
        </>
      )}

      {slide.columns && (
        <>
          <Divider />
          <Section title="Colunas">
            {slide.columns.map((col, i) => (
              <div key={i} className="bg-dark-900 border border-dark-border rounded-sm p-2 space-y-1.5">
                <TextField label="Eyebrow" value={col.eyebrow} onChange={(v) => {
                  const columns = [...(slide.columns ?? [])];
                  columns[i] = { ...columns[i], eyebrow: v };
                  onChange({ columns });
                }} />
                <TextField label="Headline" value={col.headline} onChange={(v) => {
                  const columns = [...(slide.columns ?? [])];
                  columns[i] = { ...columns[i], headline: v };
                  onChange({ columns });
                }} />
                <TextArea label="Body" value={col.body ?? ''} onChange={(v) => {
                  const columns = [...(slide.columns ?? [])];
                  columns[i] = { ...columns[i], body: v };
                  onChange({ columns });
                }} rows={2} />
              </div>
            ))}
          </Section>
        </>
      )}
    </div>
  );
}

// ============================================================
// Sub-components
// ============================================================

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="space-y-2">
      <p className="label-caps">{title}</p>
      <div className="space-y-2">{children}</div>
    </section>
  );
}

function Divider() {
  return <div className="divider-h" />;
}

function TextField({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <label className="flex flex-col gap-1">
      <span className="text-[10px] uppercase tracking-widest text-dark-text-mute">{label}</span>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="bg-dark-800 border border-dark-border text-dark-text text-sm px-3 py-2 rounded-sm focus-accent"
      />
    </label>
  );
}

function TextArea({ label, value, onChange, rows = 3 }: { label: string; value: string; onChange: (v: string) => void; rows?: number }) {
  return (
    <label className="flex flex-col gap-1">
      <span className="text-[10px] uppercase tracking-widest text-dark-text-mute">{label}</span>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={rows}
        className="bg-dark-800 border border-dark-border text-dark-text text-sm px-3 py-2 rounded-sm resize-y focus-accent"
      />
    </label>
  );
}

function ThemeChoice({ value, onChange }: { value: SlideTheme; onChange: (t: SlideTheme) => void }) {
  const themes: { id: SlideTheme; label: string; bg: string; text: string }[] = [
    { id: 'dark', label: 'Dark', bg: '#0E1116', text: '#FAFAF7' },
    { id: 'cream', label: 'Cream', bg: '#F5ECD7', text: '#1A1C1C' },
    { id: 'accent', label: 'Accent', bg: '#F8A71A', text: '#FFFFFF' },
  ];
  return (
    <div className="grid grid-cols-3 gap-2">
      {themes.map((t) => (
        <button
          key={t.id}
          onClick={() => onChange(t.id)}
          className={[
            'flex flex-col items-center gap-1 p-2 border-2 rounded-sm transition-colors',
            value === t.id ? 'border-accent' : 'border-dark-border hover:border-accent/50',
          ].join(' ')}
        >
          <div
            className="w-full h-10 rounded-sm"
            style={{ background: t.bg, color: t.text, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Playfair Display', fontSize: 14 }}
          >
            Aa
          </div>
          <span className="text-[10px] tracking-widest uppercase text-dark-text-dim">{t.label}</span>
        </button>
      ))}
    </div>
  );
}
