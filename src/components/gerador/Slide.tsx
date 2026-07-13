import type { Slide as SlideType, SlideTheme } from '../../types/carousel';

// Espelha carrossel.html dos posts publicados (marketing/conteudo/carrossel-*).
// Canvas 1080×1350, padding 90/80. Logo só na capa e no CTA final.

interface ThemePalette {
  bg: string;
  text: string;
  counter: string;
  eyebrow: string;
  rule: string;
  numeral: string;
  dim: string;
  hairline: string;
}

const THEMES: Record<SlideTheme, ThemePalette> = {
  dark: {
    bg: '#0E1116',
    text: '#FAFAF7',
    counter: '#8A8E93',
    eyebrow: '#F8A71A',
    rule: '#F8A71A',
    numeral: '#F8A71A',
    dim: 'rgba(250,250,247,0.72)',
    hairline: '#2A303A',
  },
  cream: {
    bg: '#F5ECD7',
    text: '#1A1C1C',
    counter: '#44474A',
    eyebrow: '#835500',
    rule: '#835500',
    numeral: '#835500',
    dim: '#44474A',
    hairline: 'rgba(131,85,0,0.22)',
  },
  accent: {
    bg: '#F8A71A',
    text: '#FFFFFF',
    counter: 'rgba(255,255,255,0.75)',
    eyebrow: '#FFFFFF',
    rule: '#FFFFFF',
    numeral: '#FFFFFF',
    dim: 'rgba(255,255,255,0.95)',
    hairline: 'rgba(255,255,255,0.35)',
  },
};

const DISPLAY = { fontFamily: '"Playfair Display", serif', fontWeight: 500 } as const;
const BODY = { fontFamily: 'Manrope, sans-serif' } as const;

const H1 = { ...DISPLAY, fontSize: 96, lineHeight: 1.02, letterSpacing: '-0.02em' } as const;
const H2 = { ...DISPLAY, fontSize: 62, lineHeight: 1.05, letterSpacing: '-0.015em' } as const;
const P = { ...BODY, fontSize: 22, fontWeight: 400, lineHeight: 1.55, maxWidth: 780 } as const;

interface Props {
  slide: SlideType;
  index: number;
  total: number;
}

export default function Slide({ slide, index, total }: Props) {
  const s = THEMES[slide.theme];
  const isCapa = slide.layout === 'capa';
  const isCta = slide.layout === 'cta';
  const capaComFoto = isCapa && !!slide.photo;

  // Capa com foto vira sempre escura por cima do gradiente, independente do tema.
  const p: ThemePalette = capaComFoto
    ? { ...s, text: '#FAFAF7', counter: 'rgba(250,250,247,0.7)', eyebrow: '#F8A71A', dim: 'rgba(250,250,247,0.85)' }
    : s;

  const background = capaComFoto
    ? `linear-gradient(rgba(12,10,9,0.30), rgba(12,10,9,0.80)), url('${slide.photo}')`
    : undefined;

  if (isCta) return <CtaSlide slide={slide} palette={p} />;

  return (
    <div
      style={{
        width: 1080,
        height: 1350,
        position: 'relative',
        overflow: 'hidden',
        background: background ?? p.bg,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        color: p.text,
        padding: '90px 80px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: capaComFoto ? 'flex-end' : 'center',
        paddingBottom: capaComFoto ? 180 : 90,
        ...BODY,
      }}
    >
      {/* Foto lateral — bloco no canto ou coluna full-height */}
      {slide.photo && slide.photoMode === 'bloco' && (
        <div
          style={{
            position: 'absolute',
            right: 0,
            bottom: 0,
            width: 480,
            height: 640,
            backgroundImage: `url('${slide.photo}')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            zIndex: 1,
          }}
        />
      )}
      {slide.photo && slide.photoMode === 'coluna' && (
        <div
          style={{
            position: 'absolute',
            right: 0,
            top: 0,
            width: 440,
            height: '100%',
            backgroundImage: `linear-gradient(rgba(14,17,22,0), rgba(14,17,22,0.35)), url('${slide.photo}')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            opacity: 0.9,
            zIndex: 1,
          }}
        />
      )}

      {/* Top bar — logo só na capa */}
      <div
        style={{
          position: 'absolute',
          top: 90,
          left: 80,
          right: 80,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          zIndex: 3,
        }}
      >
        {isCapa ? (
          <img
            src={slide.theme === 'dark' || capaComFoto ? '/logo-branco.png' : '/logo.png'}
            alt="Alessandra Aguiar"
            style={{ height: 110, opacity: 0.95 }}
          />
        ) : (
          <span />
        )}
        <span
          style={{
            ...BODY,
            fontSize: 15,
            fontWeight: 500,
            letterSpacing: '0.22em',
            textTransform: 'uppercase',
            color: p.counter,
          }}
        >
          {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </span>
      </div>

      <div style={{ position: 'relative', zIndex: 3, maxWidth: slide.photo && slide.photoMode ? 560 : undefined }}>
        {renderBody(slide, p)}
      </div>

      {/* Bottom bar */}
      <div
        style={{
          position: 'absolute',
          bottom: 90,
          left: 80,
          right: 80,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          zIndex: 3,
        }}
      >
        <span style={{ ...BODY, fontSize: 16, fontWeight: 500, letterSpacing: '0.12em', color: p.text }}>
          @aleaguiararquitetura
        </span>
      </div>
    </div>
  );
}

function CtaSlide({ slide, palette }: { slide: SlideType; palette: ThemePalette }) {
  const p = palette;
  return (
    <div
      style={{
        width: 1080,
        height: 1350,
        background: p.bg,
        color: p.text,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: '90px 100px',
        ...BODY,
      }}
    >
      <img
        src="/logo.png"
        alt="Alessandra Aguiar"
        style={{ height: 160, marginBottom: 60, filter: 'brightness(0) invert(1)' }}
      />
      <h1 style={{ ...DISPLAY, fontSize: 84, lineHeight: 1.05, letterSpacing: '-0.02em', maxWidth: 820, color: p.text }}>
        {slide.headline}
      </h1>
      <Rule palette={p} centered />
      {slide.body && (
        <p style={{ ...BODY, fontSize: 20, fontWeight: 400, lineHeight: 1.5, maxWidth: 640, marginTop: 20, color: p.dim }}>
          {slide.body}
        </p>
      )}
      <p
        style={{
          ...BODY,
          fontSize: 16,
          fontWeight: 600,
          letterSpacing: '0.28em',
          textTransform: 'uppercase',
          marginTop: 68,
          color: p.text,
        }}
      >
        @aleaguiararquitetura · direct aberto
      </p>
    </div>
  );
}

function Eyebrow({ text, palette }: { text: string; palette: ThemePalette }) {
  return (
    <p
      style={{
        ...BODY,
        fontSize: 13,
        fontWeight: 700,
        letterSpacing: '0.28em',
        textTransform: 'uppercase',
        marginBottom: 28,
        color: palette.eyebrow,
      }}
    >
      {text}
    </p>
  );
}

function Rule({ palette, centered }: { palette: ThemePalette; centered?: boolean }) {
  return (
    <div
      style={{
        width: 64,
        height: 3,
        background: palette.rule,
        margin: centered ? '32px auto' : '26px 0',
        opacity: centered ? 0.75 : 1,
      }}
    />
  );
}

function renderBody(slide: SlideType, p: ThemePalette): React.ReactNode {
  const { eyebrow, headline, body } = slide;

  switch (slide.layout) {
    case 'capa':
      return (
        <>
          {eyebrow && <Eyebrow text={eyebrow} palette={p} />}
          <h1 style={{ ...H1, fontSize: 104, maxWidth: 920, color: p.text }}>{headline}</h1>
          {body && (
            <p style={{ ...P, marginTop: 30, maxWidth: 700, color: p.dim }}>{body}</p>
          )}
        </>
      );

    case 'conteudo':
      return (
        <>
          {eyebrow && <Eyebrow text={eyebrow} palette={p} />}
          <h2 style={{ ...H2, color: p.text }}>{headline}</h2>
          <Rule palette={p} />
          {body && <p style={{ ...P, color: p.dim }}>{body}</p>}
        </>
      );

    case 'numeral':
      return (
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 44 }}>
          <div
            style={{
              ...DISPLAY,
              fontSize: 260,
              lineHeight: 0.85,
              letterSpacing: '-0.04em',
              color: p.numeral,
              minWidth: 260,
            }}
          >
            {slide.numeral}
          </div>
          <div style={{ paddingTop: 28 }}>
            {eyebrow && <Eyebrow text={eyebrow} palette={p} />}
            <h2 style={{ ...H2, color: p.text }}>{headline}</h2>
            <Rule palette={p} />
            {body && <p style={{ ...P, maxWidth: 560, color: p.dim }}>{body}</p>}
          </div>
        </div>
      );

    case 'stat':
      return (
        <>
          {eyebrow && <Eyebrow text={eyebrow} palette={p} />}
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 32 }}>
            <span style={{ ...DISPLAY, fontSize: 300, lineHeight: 0.85, letterSpacing: '-0.05em', color: p.numeral }}>
              {slide.stat?.value}
            </span>
            <span
              style={{
                ...BODY,
                fontSize: 20,
                fontWeight: 600,
                letterSpacing: '0.24em',
                textTransform: 'uppercase',
                color: p.dim,
                maxWidth: 260,
                lineHeight: 1.5,
              }}
            >
              {slide.stat?.label}
            </span>
          </div>
          <Rule palette={p} />
          <h2 style={{ ...H2, fontSize: 54, color: p.text }}>{headline}</h2>
          {body && <p style={{ ...P, color: p.dim }}>{body}</p>}
        </>
      );

    case 'tabela':
      return (
        <>
          {eyebrow && <Eyebrow text={eyebrow} palette={p} />}
          <h2 style={{ ...H2, fontSize: 56, color: p.text }}>{headline}</h2>
          <div style={{ marginTop: 56 }}>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '0.8fr 1fr 1fr',
                gap: 28,
                paddingBottom: 18,
                borderBottom: `2px solid ${p.rule}`,
              }}
            >
              <span />
              {[slide.columnA, slide.columnB].map((c, i) => (
                <span
                  key={i}
                  style={{
                    ...BODY,
                    fontSize: 15,
                    fontWeight: 700,
                    letterSpacing: '0.24em',
                    textTransform: 'uppercase',
                    color: p.eyebrow,
                  }}
                >
                  {c}
                </span>
              ))}
            </div>
            {slide.rows?.map((row, i) => (
              <div
                key={i}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '0.8fr 1fr 1fr',
                  gap: 28,
                  padding: '26px 0',
                  borderBottom: i < (slide.rows?.length ?? 0) - 1 ? `1px solid ${p.hairline}` : 'none',
                  alignItems: 'baseline',
                }}
              >
                <span
                  style={{
                    ...BODY,
                    fontSize: 13,
                    fontWeight: 600,
                    letterSpacing: '0.18em',
                    textTransform: 'uppercase',
                    color: p.counter,
                  }}
                >
                  {row.label}
                </span>
                <span style={{ ...BODY, fontSize: 24, fontWeight: 400, lineHeight: 1.35, color: p.text }}>{row.a}</span>
                <span style={{ ...BODY, fontSize: 24, fontWeight: 400, lineHeight: 1.35, color: p.text }}>{row.b}</span>
              </div>
            ))}
          </div>
        </>
      );

    case 'placar':
      return (
        <>
          {eyebrow && <Eyebrow text={eyebrow} palette={p} />}
          <h2 style={{ ...H2, fontSize: 56, color: p.text }}>{headline}</h2>
          <div style={{ marginTop: 48 }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, marginBottom: 20 }}>
              {[slide.columnA, slide.columnB].map((c, i) => (
                <span
                  key={i}
                  style={{
                    ...BODY,
                    fontSize: 15,
                    fontWeight: 700,
                    letterSpacing: '0.24em',
                    textTransform: 'uppercase',
                    color: p.eyebrow,
                  }}
                >
                  {c}
                </span>
              ))}
            </div>
            {slide.scores?.map((row, i) => (
              <div key={i} style={{ marginBottom: 28 }}>
                <p
                  style={{
                    ...BODY,
                    fontSize: 13,
                    fontWeight: 600,
                    letterSpacing: '0.18em',
                    textTransform: 'uppercase',
                    color: p.counter,
                    marginBottom: 12,
                  }}
                >
                  {row.label}
                </p>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
                  {(['a', 'b'] as const).map((side) => {
                    const vence = row.melhor === side;
                    return (
                      <div
                        key={side}
                        style={{
                          padding: '18px 22px',
                          background: vence ? p.rule : 'transparent',
                          border: `1px solid ${vence ? p.rule : p.hairline}`,
                          color: vence ? p.bg : p.dim,
                        }}
                      >
                        <span style={{ ...BODY, fontSize: 22, fontWeight: vence ? 600 : 400, lineHeight: 1.35 }}>
                          {row[side]}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </>
      );

    case 'citacao':
      return (
        <>
          {eyebrow && <Eyebrow text={eyebrow} palette={p} />}
          <div
            style={{
              ...DISPLAY,
              fontSize: 220,
              lineHeight: 0.6,
              color: p.numeral,
              opacity: 0.25,
              marginBottom: 8,
            }}
          >
            “
          </div>
          <p style={{ ...DISPLAY, fontSize: 66, lineHeight: 1.15, letterSpacing: '-0.015em', color: p.text, maxWidth: 860 }}>
            {slide.quote ?? headline}
          </p>
          {slide.attribution && (
            <p
              style={{
                ...BODY,
                fontSize: 16,
                fontWeight: 600,
                letterSpacing: '0.28em',
                textTransform: 'uppercase',
                marginTop: 48,
                color: p.eyebrow,
              }}
            >
              — {slide.attribution}
            </p>
          )}
        </>
      );

    case 'lista':
      return (
        <>
          {eyebrow && <Eyebrow text={eyebrow} palette={p} />}
          <h2 style={{ ...H2, fontSize: 58, color: p.text }}>{headline}</h2>
          <div style={{ marginTop: 48 }}>
            {slide.items?.map((item, i) => (
              <div
                key={i}
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 28,
                  padding: '22px 0',
                  borderTop: `1px solid ${p.hairline}`,
                  maxWidth: 860,
                }}
              >
                <span style={{ ...DISPLAY, fontSize: 36, lineHeight: 1.1, color: p.numeral, minWidth: 52 }}>
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span style={{ ...BODY, fontSize: 24, fontWeight: 400, lineHeight: 1.45, color: p.text }}>{item}</span>
              </div>
            ))}
          </div>
        </>
      );

    case 'dividido':
      return (
        <>
          {eyebrow && <Eyebrow text={eyebrow} palette={p} />}
          <h2 style={{ ...H2, fontSize: 56, color: p.text }}>{headline}</h2>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 44, marginTop: 56 }}>
            {slide.columns?.map((col, i) => (
              <div key={i} style={{ paddingLeft: 28, borderLeft: `3px solid ${p.rule}` }}>
                <p
                  style={{
                    ...BODY,
                    fontSize: 13,
                    fontWeight: 700,
                    letterSpacing: '0.28em',
                    textTransform: 'uppercase',
                    color: p.eyebrow,
                  }}
                >
                  {col.eyebrow}
                </p>
                <p style={{ ...DISPLAY, fontSize: 40, lineHeight: 1.1, letterSpacing: '-0.015em', marginTop: 16, color: p.text }}>
                  {col.headline}
                </p>
                {col.body && (
                  <p style={{ ...BODY, fontSize: 20, fontWeight: 400, lineHeight: 1.5, marginTop: 16, color: p.dim }}>
                    {col.body}
                  </p>
                )}
              </div>
            ))}
          </div>
        </>
      );

    case 'timeline':
      return (
        <>
          {eyebrow && <Eyebrow text={eyebrow} palette={p} />}
          <h2 style={{ ...H2, fontSize: 56, color: p.text }}>{headline}</h2>
          <div style={{ marginTop: 52, borderLeft: `1px solid ${p.hairline}`, paddingLeft: 40, maxWidth: 840 }}>
            {slide.steps?.map((step, i) => (
              <div key={i} style={{ position: 'relative', paddingBottom: i < (slide.steps?.length ?? 0) - 1 ? 44 : 0 }}>
                <span
                  style={{
                    position: 'absolute',
                    left: -46,
                    top: 8,
                    width: 12,
                    height: 12,
                    background: p.rule,
                    borderRadius: 999,
                  }}
                />
                <p
                  style={{
                    ...BODY,
                    fontSize: 13,
                    fontWeight: 700,
                    letterSpacing: '0.24em',
                    textTransform: 'uppercase',
                    color: p.eyebrow,
                  }}
                >
                  {step.marco}
                </p>
                <p style={{ ...DISPLAY, fontSize: 38, lineHeight: 1.15, marginTop: 10, color: p.text }}>{step.headline}</p>
                {step.body && (
                  <p style={{ ...BODY, fontSize: 20, fontWeight: 400, lineHeight: 1.5, marginTop: 10, color: p.dim }}>
                    {step.body}
                  </p>
                )}
              </div>
            ))}
          </div>
        </>
      );

    default:
      return null;
  }
}
