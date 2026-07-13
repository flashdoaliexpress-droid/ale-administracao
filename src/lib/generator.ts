import type { CarouselJSON, PostTipo } from '../types/carousel';
import { TEMPLATES } from '../data/carousel-templates';

const stripAccents = (s: string) =>
  s.normalize('NFD').replace(/[̀-ͯ]/g, '');
const normalize = (s: string) => stripAccents(s).toLowerCase().trim();

interface GenerateInput {
  tema: string;
  tipo: PostTipo;
}

export interface GenerationResult {
  data: CarouselJSON;
  templateId: string;
  tema: string;
  tipo: PostTipo;
}

// Escolhe o template do tipo por match de keyword. Sem match → rotação estável por hash.
function pickTemplate(input: GenerateInput) {
  const t = normalize(input.tema);
  const candidates = TEMPLATES.filter((c) => c.tipo === input.tipo);

  const scored = candidates.map((c) => ({
    t: c,
    hits: c.keywords.reduce((acc, kw) => acc + (t.includes(normalize(kw)) ? 1 : 0), 0),
  }));

  const maxHits = Math.max(...scored.map((s) => s.hits), 0);
  const top = scored.filter((s) => s.hits === maxHits).map((s) => s.t);

  // hash estável do tema pra rotacionar entre empatados
  const hash = t.split('').reduce((acc, c) => acc + c.charCodeAt(0), 0);
  return top[hash % top.length];
}

export async function generateCarousel(input: GenerateInput): Promise<GenerationResult> {
  // Sensação de "processando" — 1.6s a 2.4s.
  const delay = 1600 + Math.random() * 800;
  await new Promise((res) => setTimeout(res, delay));

  const template = pickTemplate(input);

  return {
    data: template.carousel,
    templateId: template.id,
    tema: input.tema.trim(),
    tipo: input.tipo,
  };
}
