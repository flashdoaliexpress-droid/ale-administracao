import type { CarouselJSON, PostTipo, Slide } from '../types/carousel';
import { TEMPLATES } from '../data/carousel-templates';
import { pickBackground, BACKGROUNDS } from './backgrounds';

const stripAccents = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '');
const normalize = (s: string) => stripAccents(s).toLowerCase().trim();

interface GenerateInput {
  tema: string;
}

export interface GenerationResult {
  data: CarouselJSON;
  templateId: string;
  tema: string;
  tipo: PostTipo;
  tipoInferido: boolean;
}

// Keywords que empurram o tema pra cada tipo. O primeiro tipo com match forte ganha;
// sem match nenhum, cai em "educativo" (default seguro pra Ale — voz de arquiteta que ensina).
const TYPE_HINTS: Record<PostTipo, string[]> = {
  provocacao: [
    'dor', 'problema', 'stress', 'estresse', 'sozinho', 'cansado', 'exaustao', 'exaustão',
    'chato', 'erro', 'nunca', 'jamais', 'pare', 'chega de', 'evite', 'cuidado', 'sinal',
    'sinais', 'gerente', 'refem', 'refém', 'perdi', 'perdeu', 'errado',
  ],
  portfolio: [
    'projeto', 'obra', 'entrega', 'antes e depois', 'transformacao', 'transformação',
    'reforma pronta', 'case', 'cliente', 'residencia', 'residência', 'apartamento', 'loft',
    'comercial', 'loja', 'restaurante', 'escritorio', 'escritório', 'predio', 'prédio',
    'edificio', 'edifício', 'fachada',
  ],
  educativo: [
    'como', 'guia', 'passo', 'processo', 'diferenca', 'diferença', 'entre', 'versus',
    'checklist', 'lista', 'jornada', 'etapa', 'preciso', 'quando', 'onde', 'porque',
    'por que', 'aprenda', 'entenda',
  ],
};

/** Infere o tipo do post pelo tema. Determinístico: mesmo tema → mesmo tipo. */
export function inferPostType(tema: string): { tipo: PostTipo; confident: boolean } {
  const t = normalize(tema);
  const scores: Record<PostTipo, number> = { educativo: 0, provocacao: 0, portfolio: 0 };

  for (const [tipo, hints] of Object.entries(TYPE_HINTS) as [PostTipo, string[]][]) {
    for (const h of hints) {
      if (t.includes(normalize(h))) scores[tipo] += 1;
    }
  }

  const entries = Object.entries(scores) as [PostTipo, number][];
  entries.sort((a, b) => b[1] - a[1]);
  const [best, bestScore] = entries[0];
  const [, secondScore] = entries[1];

  if (bestScore === 0) return { tipo: 'educativo', confident: false };
  return { tipo: best, confident: bestScore > secondScore };
}

// Escolhe o template do tipo por match de keyword. Sem match → rotação estável por hash.
function pickTemplate(tema: string, tipo: PostTipo) {
  const t = normalize(tema);
  const candidates = TEMPLATES.filter((c) => c.tipo === tipo);

  const scored = candidates.map((c) => ({
    t: c,
    hits: c.keywords.reduce((acc, kw) => acc + (t.includes(normalize(kw)) ? 1 : 0), 0),
  }));

  const maxHits = Math.max(...scored.map((s) => s.hits), 0);
  const top = scored.filter((s) => s.hits === maxHits).map((s) => s.t);

  const hash = t.split('').reduce((acc, c) => acc + c.charCodeAt(0), 0);
  return { template: top[hash % top.length], hash };
}

/**
 * Aplica fundo curado APENAS na capa. Miolo fica limpo — respeitando o padrão
 * editorial da marca (fotografia forte na capa, tipografia e ritmo no resto).
 */
function applyBackgrounds(slides: Slide[], tema: string, hashSeed: number): Slide[] {
  return slides.map((slide, i) => {
    if (slide.layout === 'capa') {
      if (slide.photo) return slide;
      if (BACKGROUNDS.length === 0) return slide;
      const bg = pickBackground(tema, i, [], hashSeed);
      if (!bg) return slide;
      return { ...slide, photo: bg.url, photoMode: 'fundo' };
    }
    // Miolo: remove qualquer foto que veio do template pra manter consistência
    if (slide.photo) {
      const { photo, photoMode, ...rest } = slide;
      return rest as Slide;
    }
    return slide;
  });
}

export async function generateCarousel(input: GenerateInput): Promise<GenerationResult> {
  // Sensação de "processando" — 1.6s a 2.4s.
  const delay = 1600 + Math.random() * 800;
  await new Promise((res) => setTimeout(res, delay));

  const { tipo, confident } = inferPostType(input.tema);
  const { template, hash } = pickTemplate(input.tema, tipo);

  const slidesComFundo = applyBackgrounds(template.carousel.slides, input.tema, hash);
  const data: CarouselJSON = {
    ...template.carousel,
    slides: slidesComFundo,
  };

  return {
    data,
    templateId: template.id,
    tema: input.tema.trim(),
    tipo,
    tipoInferido: !confident,
  };
}
